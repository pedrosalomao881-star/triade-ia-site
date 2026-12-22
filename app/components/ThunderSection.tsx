import React from 'react';
import { WA_DIAGNOSTICO } from '@/lib/whatsapp';

export default function ThunderSection() {
  const bullets = [
    {
      titulo: 'Execução, não conversa',
      descricao: 'o Thunder não responde pergunta: ele executa a tarefa até a entrega.',
    },
    {
      titulo: 'Comando pelo celular',
      descricao: 'toda a operação é comandada de um celular, de qualquer lugar.',
    },
    {
      titulo: 'Humano no comando',
      descricao: 'cada entrega passa por aprovação. IA executa; quem decide é gente.',
    },
  ];

  return (
    <section className="bg-[#050505] py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Coluna de texto */}
          <div className="order-2 lg:order-1">
            <p className="text-xs font-medium tracking-widest text-[#00FF87] uppercase mb-4">
              Experiência Real — Ao Vivo
            </p>

            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-8 leading-tight">
              Conheça o Thunder: nossa IA Executora
            </h2>

            <p className="text-base md:text-lg text-[#b8bcc8] leading-relaxed font-light mb-10">
              A TRÍADE não fala de automação da boca pra fora. Quem executa as nossas
              operações é o Thunder, uma IA que trabalha pelo celular — sem computador,
              sem equipe inflada, sem processo manual repetido. É ele quem pesquisa,
              organiza, escreve, monta e entrega, sob comando humano em cada etapa.
              O que a gente vende é o que a gente opera.
            </p>

            <div className="space-y-5 mb-12">
              {bullets.map((bullet) => (
                <div key={bullet.titulo} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-4 h-4 rounded-full bg-[#00FF87] mt-1" />
                  <p className="text-base text-[#b8bcc8] leading-relaxed">
                    <span className="font-semibold text-white">{bullet.titulo}</span>
                    {' — '}
                    {bullet.descricao}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs — funil de diagnóstico/atendimento da TRÍADE.
                Destino: WA_DIAGNOSTICO (wa.me direto pro 6118, desde 2026-12-22). */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <a
                href={WA_DIAGNOSTICO}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 rounded-lg font-semibold bg-[#00FF87] text-[#050505] hover:bg-[#00e576] active:scale-95 transition-all duration-200 shadow-lg shadow-[#00FF87]/20 text-sm tracking-wide"
              >
                Pedir meu Diagnóstico AI-First →
              </a>
              <a
                href={WA_DIAGNOSTICO}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-4 rounded-lg font-semibold border-2 border-[#00E5FF] text-[#00E5FF] hover:bg-[#00E5FF]/10 active:scale-95 transition-all duration-200 text-sm tracking-wide"
              >
                Falar com a Iara agora
              </a>
            </div>

            <p className="text-xs text-[#a1a5b3] mt-4">
              Atendimento da TRÍADE via WhatsApp — quem te atende é a Iara, nossa atendente.
            </p>
          </div>

          {/* Coluna do personagem — vídeo em loop mudo + balão de fala */}
          <div className="order-1 lg:order-2">
            <div className="relative max-w-[420px] mx-auto">
              {/* Balão de fala */}
              <div className="absolute -top-5 left-2 sm:-left-6 z-10 bg-white text-[#050505] rounded-2xl px-5 py-3 shadow-xl">
                <p className="text-sm sm:text-base font-bold tracking-tight whitespace-nowrap">
                  Você comanda. Eu executo.
                </p>
                <div className="absolute -bottom-2 left-10 w-4 h-4 bg-white rotate-45" />
              </div>

              <video
                className="w-full rounded-2xl border border-[#1f3a5c] shadow-2xl"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/thunder-poster.jpg"
                aria-label="Thunder, a IA Executora da TRÍADE"
              >
                <source src="/thunder-loop.webm" type="video/webm" />
                <source src="/thunder-loop.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
