import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import { SYSTEM_PROMPT, LEAD_CAPTURE_TOOL } from "@/lib/agent/prompt";
import { createClient } from "@supabase/supabase-js";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return createClient(url, anonKey);
}

export const runtime = "nodejs";

type ApiMsg = { role: "user" | "assistant"; content: string | Anthropic.ContentBlock[] };

// A chave Anthropic vem somente da variável de ambiente da Vercel.
// O Supabase é usado apenas para gravar leads, nunca para obter credenciais.
function getAnthropicApiKey(): string {
  const envKey = process.env.ANTHROPIC_API_KEY;
  if (!envKey) {
    throw new Error("ANTHROPIC_API_KEY não configurada nas variáveis de ambiente");
  }
  return envKey;
}

function sse(payload: object): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

export async function POST(request: NextRequest) {
  const { messages }: { messages: ApiMsg[] } = await request.json();

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const enqueue = (payload: object) =>
        controller.enqueue(encoder.encode(sse(payload)));

      try {
        // Chave Anthropic somente da variável de ambiente da Vercel
        const apiKey = getAnthropicApiKey();
        const anthropic = new Anthropic({ apiKey });

        const firstStream = anthropic.messages.stream({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 1024,
          system: SYSTEM_PROMPT,
          tools: [LEAD_CAPTURE_TOOL],
          messages: messages as Anthropic.MessageParam[],
        });

        for await (const event of firstStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            enqueue({ type: "delta", text: event.delta.text });
          }
        }

        const finalMsg = await firstStream.finalMessage();
        const toolUse = finalMsg.content.find(
          (b): b is Anthropic.ToolUseBlock => b.type === "tool_use"
        );

        if (toolUse && toolUse.name === "capturar_lead") {
          const leadInput = toolUse.input as Record<string, unknown>;
          const leadId = crypto.randomUUID();
          let leadSaved = false;
          try {
            const supabase = getSupabase();
            if (!supabase) {
              console.error("[agent] Supabase não configurado; lead não gravado.");
            } else {
              const { error: leadError } = await supabase
                .from("site_leads")
                .insert({
                  id: leadId,
                  nome: leadInput.nome ?? null,
                  empresa: leadInput.empresa ?? null,
                  whatsapp: leadInput.whatsapp ?? null,
                  setor: leadInput.segmento ?? null,
                  source: "agente_comercial",
                  temperatura: leadInput.temperatura ?? null,
                  criado_em: new Date().toISOString(),
                });
              if (leadError) {
                console.error("[agent] Falha ao salvar o lead no Supabase.");
              } else {
                leadSaved = true;
              }
            }
          } catch {
            console.error("[agent] Falha ao salvar o lead no Supabase.");
          }

          if (leadSaved) {
            enqueue({
              type: "lead_captured",
              temperatura: leadInput.temperatura,
              nome: leadInput.nome,
              empresa: leadInput.empresa,
              whatsapp: leadInput.whatsapp,
              segmento: leadInput.segmento,
              id: leadId,
            });
          } else {
            enqueue({
              type: "lead_capture_failed",
              message: "Não foi possível registrar seus dados agora. Tente novamente em instantes.",
            });
          }

          const followUpStream = anthropic.messages.stream({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            tools: [LEAD_CAPTURE_TOOL],
            messages: [
              ...(messages as Anthropic.MessageParam[]),
              { role: "assistant", content: finalMsg.content },
              {
                role: "user",
                content: [
                  {
                    type: "tool_result",
                    tool_use_id: toolUse.id,
                    content: JSON.stringify({
                      success: leadSaved,
                      id: leadSaved ? leadId : null,
                    }),
                  },
                ],
              },
            ],
          });

          for await (const event of followUpStream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              enqueue({ type: "delta", text: event.delta.text });
            }
          }

          await followUpStream.finalMessage();
        }

        enqueue({ type: "done" });
      } catch (e) {
          console.error("[agent] Erro ao processar a requisição:", e instanceof Error ? e.name : "UnknownError");
          enqueue({ type: "error", message: "Não foi possível responder agora. Tente novamente em instantes." });
        } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
