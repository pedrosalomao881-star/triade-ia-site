import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Mail, MessageCircle, Users, Video } from "lucide-react";
import UpsellKiwify from "./UpsellKiwify";

export const metadata: Metadata = {
  title: "Compra confirmada — Operador de IA pelo Celular",
  description:
    "Bem-vindo ao Operador de IA pelo Celular. Seu acesso chega no seu e-mail. Conheça a Comunidade do Operador.",
  robots: { index: false, follow: false },
};

export default function ObrigadoOperador() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#060d1f",
        color: "#e2e8f0",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "680px",
          margin: "0 auto",
          padding: "48px 20px 64px",
          textAlign: "center",
        }}
      >
        <Image
          src="/operador/mascote-thunderia.webp"
          alt="ThunderIA, mascote do Operador de IA pelo Celular"
          width={180}
          height={180}
          style={{ margin: "0 auto" }}
        />
        <h1
          style={{
            fontSize: "34px",
            fontWeight: 800,
            marginTop: "24px",
            color: "#ffffff",
          }}
        >
          Compra confirmada! 🎉
        </h1>
        <p style={{ fontSize: "18px", marginTop: "12px", lineHeight: 1.6 }}>
          Bem-vindo ao <strong>Operador de IA pelo Celular</strong>.
        </p>
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "flex-start",
            textAlign: "left",
            background: "#0b1a36",
            border: "1px solid #1e3a5f",
            borderRadius: "12px",
            padding: "16px 18px",
            marginTop: "24px",
          }}
        >
          <Mail size={22} color="#38bdf8" style={{ flexShrink: 0, marginTop: "2px" }} />
          <p style={{ fontSize: "16px", lineHeight: 1.6, margin: 0 }}>
            Seu acesso às 31 aulas chega no seu <strong>e-mail</strong> (o mesmo
            da compra), enviado pela Kiwify. É só abrir e entrar na área de
            membros. Qualquer dúvida, chama no WhatsApp da página do curso.
          </p>
        </div>

        <div
          style={{
            background: "#0b1a36",
            border: "2px solid #2563eb",
            borderRadius: "16px",
            padding: "28px 22px",
            marginTop: "36px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              color: "#38bdf8",
              fontWeight: 700,
              letterSpacing: "1px",
              fontSize: "13px",
            }}
          >
            <Users size={18} /> OFERTA ESPECIAL — SÓ NESTA PÁGINA
          </div>
          <h2
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#ffffff",
              marginTop: "12px",
              lineHeight: 1.3,
            }}
          >
            Entre para a Comunidade do Operador
          </h2>
          <p style={{ fontSize: "16px", lineHeight: 1.6, marginTop: "10px" }}>
            O curso te ensina a operar. A comunidade te mantém operando:
          </p>
          <div style={{ textAlign: "left", maxWidth: "440px", margin: "16px auto 0" }}>
            <p style={{ display: "flex", gap: "8px", fontSize: "16px", lineHeight: 1.6 }}>
              <Video size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: "2px" }} />
              Operação ao vivo 1x por semana, com a tela aberta
            </p>
            <p style={{ display: "flex", gap: "8px", fontSize: "16px", lineHeight: 1.6 }}>
              <MessageCircle size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: "2px" }} />
              Grupo no WhatsApp pra tirar dúvidas com quem também opera pelo celular
            </p>
            <p style={{ display: "flex", gap: "8px", fontSize: "16px", lineHeight: 1.6 }}>
              <CheckCircle2 size={20} color="#38bdf8" style={{ flexShrink: 0, marginTop: "2px" }} />
              Sem fidelidade: cancele quando quiser. 7 dias de garantia
            </p>
          </div>
          <p
            style={{
              fontSize: "30px",
              fontWeight: 800,
              color: "#ffffff",
              marginTop: "20px",
            }}
          >
            R$ 29,90<span style={{ fontSize: "16px", fontWeight: 600 }}>/mês</span>
          </p>
          <p style={{ fontSize: "14px", color: "#94a3b8", marginTop: "4px" }}>
            Um clique, no mesmo cartão da compra do curso. Sem preencher nada de novo.
          </p>
          <div style={{ marginTop: "20px" }}>
            <UpsellKiwify />
          </div>
        </div>

        <p style={{ fontSize: "14px", color: "#64748b", marginTop: "32px" }}>
          Você comanda. A IA executa. — Operador de IA pelo Celular
        </p>
      </div>
    </main>
  );
}
