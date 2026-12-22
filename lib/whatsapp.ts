const PHONE = "556496123145"; // Sofia IA — porta de entrada WhatsApp do site
export const PHONE_IARA = "5564992966118"; // TRÍADE (64) 99296-6118 — atendimento Iara (DiagnosticoForm/QuizMaturidade)

interface WhatsAppContext {
  nome?: string;
  empresa?: string;
  setor?: string;
  nivel?: number;
  origem?: string;
}

const MATURITY_LABELS: Record<number, string> = {
  1: "Empresa Manual",
  2: "Empresa Digital",
  3: "Empresa Integrada",
  4: "Empresa Inteligente",
  5: "Empresa AI-First",
};

export function buildWhatsAppUrl(ctx?: WhatsAppContext, phone: string = PHONE): string {
  let text: string;

  if (!ctx || Object.keys(ctx).length === 0) {
    text = "Olá! Quero solicitar o Diagnóstico AI-First da TRÍADE IA.";
  } else {
    const parts: string[] = ["Olá!"];

    if (ctx.nome && ctx.empresa) {
      parts.push(`Sou ${ctx.nome}, da ${ctx.empresa}.`);
    } else if (ctx.nome) {
      parts.push(`Me chamo ${ctx.nome}.`);
    }

    if (ctx.setor) parts.push(`Atuo no setor: ${ctx.setor}.`);

    if (ctx.nivel) {
      const label = MATURITY_LABELS[ctx.nivel] ?? `Nível ${ctx.nivel}`;
      parts.push(`Fiz o Quiz de Maturidade e estou no ${label} (Nível ${ctx.nivel}/5).`);
    }

    parts.push("Gostaria de solicitar o Diagnóstico AI-First da TRÍADE IA.");
    text = parts.join(" ");
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

// Pre-built constants — import these instead of hardcoding WA_LINK everywhere
export const WA_DEFAULT = buildWhatsAppUrl();
// Link direto pro WhatsApp comercial da TRÍADE (64) 99296-6118 — atendimento
// da Iara. Usado nos CTAs genéricos de "Diagnóstico" (Navbar, Footer) e no
// atendimento. Substituiu o encurtador bit.ly/FalarComaSofia em 2026-12-22.
// Os formulários (DiagnosticoForm/QuizMaturidade) chamam buildWhatsAppUrl()
// passando PHONE_IARA como destino, mantendo a mensagem pré-preenchida
// com nome/empresa/nível (troca aprovada em 2026-12-22).
export const WA_DIAGNOSTICO = "https://wa.me/5564992966118";
export const WA_QUIZ = buildWhatsAppUrl({ origem: "quiz" });
