"use client";

import Script from "next/script";

export default function UpsellKiwify() {
  return (
    <div style={{ textAlign: "center" }}>
      <button
        id="kiwify-upsell-trigger-RrU40SX"
        style={{
          backgroundColor: "#2563eb",
          padding: "14px 20px",
          cursor: "pointer",
          color: "#FFFFFF",
          fontWeight: 700,
          borderRadius: "8px",
          border: "1px solid #2563eb",
          fontSize: "20px",
          width: "100%",
        }}
      >
        Sim, quero entrar na Comunidade do Operador por R$ 29,90/mês!
      </button>
      <div style={{ marginTop: "14px" }}>
        <a
          id="kiwify-upsell-cancel-trigger"
          style={{
            cursor: "pointer",
            color: "#94a3b8",
            fontWeight: 600,
            textDecoration: "underline",
            fontSize: "16px",
          }}
        >
          Não, eu gostaria de recusar essa oferta
        </a>
      </div>
      <Script
        src="https://kiwify-snippets.netlify.app/upsell/upsell.min.js"
        strategy="afterInteractive"
      />
    </div>
  );
}
