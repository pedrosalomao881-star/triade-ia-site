import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Clock,
  Crown,
  Eye,
  Gamepad2,
  Layers,
  Monitor,
  Play,
  Shield,
  Smartphone,
  Sparkles,
  Swords,
  Undo2,
} from "lucide-react";

// ============================================================================
// 🎮 TRÍADE GAMES — página de jogos da TRÍADE IA (triadeiaos.com/jogos)
// ============================================================================
// Esta página é o hub da Tríade Games: cada jogo é UMA seção completa aqui
// dentro (hero + vídeo + elenco + CTA). Quando o segundo jogo nascer, ele
// entra como uma nova seção neste mesmo arquivo, seguindo o modelo do
// Mata Escura — sem mexer nas seções dos jogos que já estão no ar.
//
// ⚠️ LINK DO JOGO — MATA ESCURA ⚠️
// O link público do jogo está temporariamente bloqueado na hospedagem atual.
// QUANDO O LINK FINAL EXISTIR: troque o href="#" do botão "Jogar agora"
// (componente BotaoJogar, abaixo) pela URL real do jogo —
// ex.: href="https://..." — e apague o aviso "link em ativação".
// Enquanto isso, NÃO invente URL: o botão fica no placeholder "#".
// ============================================================================

export const metadata: Metadata = {
  title: "Tríade Games — Mata Escura | TRÍADE IA",
  description:
    "Mata Escura: o jogo de batalha das lendas do Brasil. Monte seu bando de lendas no draft, posicione cada uma na sua linha e veja a batalha acontecer. 12 lendas, 3 guardiões — grátis, no navegador do celular e do PC, sem login.",
  alternates: { canonical: "https://triadeiaos.com/jogos" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://triadeiaos.com/jogos",
    siteName: "TRÍADE IA",
    title: "Mata Escura — Lendas do Brasil, batalha de draft | Tríade Games",
    description:
      "Era uma vez uma mata viva — e guardiões que juraram protegê-la. Monte o seu bando de lendas e proteja a mata. Um jogo da Tríade Games.",
    images: [
      {
        url: "https://triadeiaos.com/jogos/mata-escura/curupira.webp",
        width: 1152,
        height: 2048,
        alt: "Curupira, guardião da mata — arte do jogo Mata Escura",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mata Escura | Tríade Games",
    description:
      "O jogo de batalha das lendas do Brasil: draft, linhas e batalha automática. 12 lendas e 3 guardiões.",
    images: ["https://triadeiaos.com/jogos/mata-escura/curupira.webp"],
  },
};

// Botão "Jogar agora": placeholder honesto enquanto o link público do jogo
// está em ativação (ver o aviso no topo deste arquivo).
function BotaoJogar({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center gap-2 ${className}`}>
      {/* LINK FINAL DO JOGO: substituir o href="#" abaixo pela URL pública
          do Mata Escura quando ela for liberada. */}
      <a
        href="#"
        aria-disabled="true"
        className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg font-semibold text-sm tracking-wide bg-[#C8A84B] text-[#050505] hover:bg-[#d9ba60] shadow-lg shadow-[#C8A84B]/20 transition-all active:scale-95"
      >
        <Gamepad2 className="w-5 h-5" /> Jogar agora
      </a>
      <span className="text-xs text-[#8a8f9e]">Link de acesso em ativação — abre em instantes, direto no navegador.</span>
    </span>
  );
}

const comoFunciona = [
  {
    icon: Layers,
    titulo: "Draft em 4 rodadas",
    descricao:
      "A cada rodada, 3 cartas na mesa e você pega 1. Em 4 escolhas, seu bando está montado — e a IA adversária drafta ao mesmo tempo, da coleção dela.",
  },
  {
    icon: Swords,
    titulo: "Cada lenda tem sua linha",
    descricao:
      "Toda carta já nasce com posição — Frente, Meio ou Retaguarda — e entra direto nela. Corpo a corpo só alcança a frente inimiga; quem ataca de longe precisa da sua frente viva.",
  },
  {
    icon: Undo2,
    titulo: "A 4ª rodada é a virada",
    descricao:
      "Quem está atrás no placar de força pode pegar a carta de virada — pagando um custo visível: sacrificar a unidade mais fraca do bando ou abrir mão da recompensa da partida. Virada é decisão, nunca presente.",
  },
  {
    icon: Eye,
    titulo: "A batalha se resolve sozinha",
    descricao:
      "Você decide antes; o espetáculo acontece sozinho. A batalha automática encena o resultado da sua estratégia até um dos bandos cair.",
  },
];

type Lenda = {
  nome: string;
  funcao: string;
  linha: "Frente" | "Meio" | "Retaguarda";
  papel: string;
  poder: string;
  habilidade: string;
  imagem: string;
  imagemAlt: string;
};

const lendas: Lenda[] = [
  {
    nome: "Curupira",
    funcao: "Guardião de pés virados",
    linha: "Frente",
    papel: "Controle",
    poder: "Passos Trocados",
    habilidade: "Pés virados: chance de o inimigo atacar o alvo errado.",
    imagem: "/jogos/mata-escura/curupira.webp",
    imagemAlt: "Curupira, o guardião de pés virados — arte anime do jogo Mata Escura",
  },
  {
    nome: "Saci",
    funcao: "O travesso do rodamoinho",
    linha: "Meio",
    papel: "Caos",
    poder: "Rodamoinho",
    habilidade: "Redemoinho: embaralha a posição de 1 unidade inimiga.",
    imagem: "/jogos/mata-escura/saci.webp",
    imagemAlt: "Saci, o travesso do rodamoinho — arte anime do jogo Mata Escura",
  },
  {
    nome: "Mula sem Cabeça",
    funcao: "A galopante em chamas",
    linha: "Frente",
    papel: "Carga",
    poder: "Bola de Fogo",
    habilidade: "Investida: primeiro golpe em área, com fogo.",
    imagem: "/jogos/mata-escura/mula.webp",
    imagemAlt: "Mula sem Cabeça, a galopante em chamas — arte anime do jogo Mata Escura",
  },
  {
    nome: "Boitatá",
    funcao: "A serpente de fogo",
    linha: "Meio",
    papel: "Dano em área",
    poder: "Labareda da Serpente",
    habilidade: "Língua de fogo: queima a linha da frente inimiga.",
    imagem: "/jogos/mata-escura/boitata.webp",
    imagemAlt: "Boitatá, a serpente de fogo — arte anime do jogo Mata Escura",
  },
  {
    nome: "Cuca",
    funcao: "A bruxa do caldeirão",
    linha: "Retaguarda",
    papel: "Controle",
    poder: "Poção Borbulhante",
    habilidade: "Sono: reduz a velocidade de ataque inimiga.",
    imagem: "/jogos/mata-escura/cuca.webp",
    imagemAlt: "Cuca, a bruxa do caldeirão — arte anime do jogo Mata Escura",
  },
  {
    nome: "Lobisomem",
    funcao: "A fera da lua cheia",
    linha: "Meio",
    papel: "Dano",
    poder: "Salto da Lua",
    habilidade: "Fúria: dano cresce conforme a própria vida cai.",
    imagem: "/jogos/mata-escura/lobisomem.webp",
    imagemAlt: "Lobisomem, a fera da lua cheia — arte anime do jogo Mata Escura",
  },
  {
    nome: "Caipora",
    funcao: "A montaria da mata",
    linha: "Meio",
    papel: "Distância",
    poder: "Investida da Queixada",
    habilidade: "Enxame: invoca 2 queixadas ao entrar.",
    imagem: "/jogos/mata-escura/caipora.webp",
    imagemAlt: "Caipora, a montaria da mata — arte anime do jogo Mata Escura",
  },
  {
    nome: "Corpo-Seco",
    funcao: "O rejeitado pela terra",
    linha: "Frente",
    papel: "Tanque",
    poder: "Pele de Couro",
    habilidade: "Terra rejeita: revive 1 vez com 30% da vida.",
    imagem: "/jogos/mata-escura/corpo-seco.webp",
    imagemAlt: "Corpo-Seco, o rejeitado pela terra — arte anime do jogo Mata Escura",
  },
  {
    nome: "Mãe-do-Ouro",
    funcao: "A luz dourada",
    linha: "Retaguarda",
    papel: "Suporte",
    poder: "Luz Protetora",
    habilidade: "Luz cegante: reduz o acerto da frente inimiga.",
    imagem: "/jogos/mata-escura/mae-do-ouro.webp",
    imagemAlt: "Mãe-do-Ouro, a luz dourada — arte anime do jogo Mata Escura",
  },
  {
    nome: "Iara",
    funcao: "O canto das águas",
    linha: "Retaguarda",
    papel: "Controle",
    poder: "Canto que Acalma",
    habilidade: "Canto: atrai a unidade inimiga mais forte a avançar sozinha.",
    imagem: "/jogos/mata-escura/iara.webp",
    imagemAlt: "Iara, o canto das águas — arte anime do jogo Mata Escura",
  },
  {
    nome: "Mapinguari",
    funcao: "O gigante de um olho só",
    linha: "Frente",
    papel: "Tanque",
    poder: "Rugido Paralisante",
    habilidade: "Pele fechada: dano reduzido de distância.",
    imagem: "/jogos/mata-escura/mapinguari.webp",
    imagemAlt: "Mapinguari, o gigante de um olho só — arte anime do jogo Mata Escura",
  },
  {
    nome: "Boto",
    funcao: "O encantador do rio",
    linha: "Retaguarda",
    papel: "Suporte",
    poder: "Encanto",
    habilidade: "Encanto: cura a unidade aliada mais ferida.",
    imagem: "/jogos/mata-escura/boto.webp",
    imagemAlt: "Boto, o encantador do rio — arte anime do jogo Mata Escura",
  },
];

type Guardiao = {
  nome: string;
  funcao: string;
  passiva: string;
  imagem: string;
  imagemAlt: string;
};

const guardioes: Guardiao[] = [
  {
    nome: "Anhangá",
    funcao: "O espírito protetor dos animais",
    passiva: "Unidades da Frente regeneram vida.",
    imagem: "/jogos/mata-escura/anhanga.webp",
    imagemAlt: "Anhangá, o cervo branco de chifres em chama — arte anime do jogo Mata Escura",
  },
  {
    nome: "Pajé",
    funcao: "O xamã, voz dos espíritos",
    passiva: "Unidades da Retaguarda começam com escudo.",
    imagem: "/jogos/mata-escura/paje.webp",
    imagemAlt: "Pajé, o xamã que fala com os espíritos — arte anime do jogo Mata Escura",
  },
  {
    nome: "Boiúna",
    funcao: "A serpente das águas profundas",
    passiva: "O custo da virada, na 4ª rodada do draft, é menor.",
    imagem: "/jogos/mata-escura/boiuna.webp",
    imagemAlt: "Boiúna, a cobra-grande dos rios — arte anime do jogo Mata Escura",
  },
];

export default function JogosPage() {
  return (
    <main className="relative bg-[#050505]">
      {/* ==================================================================
          JOGO 01 — MATA ESCURA
          (próximos jogos da Tríade Games entram como novas seções abaixo)
      =================================================================== */}

      {/* HERO — MATA ESCURA */}
      <section className="py-24 md:py-32 px-6 bg-[#07090a] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.35] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(200,168,75,0.14), transparent), radial-gradient(ellipse 60% 45% at 85% 110%, rgba(20,60,40,0.35), transparent)",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <p className="text-xs font-mono font-medium tracking-[0.2em] text-[#C8A84B] uppercase mb-6">
                Tríade Games · Jogo 01
              </p>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 leading-[0.95]">
                MATA
                <br />
                <span className="text-[#C8A84B]">ESCURA</span>
              </h1>
              <p className="text-sm font-mono tracking-[0.15em] text-[#8a8f9e] uppercase mb-8">
                Lendas do Brasil — batalha de draft
              </p>
              <p className="text-base md:text-lg text-[#b8bcc8] leading-relaxed font-light mb-6">
                Era uma vez uma mata viva... e guardiões que juraram protegê-la. Mas os
                caçadores vieram. E a mata... escureceu. Agora, as lendas despertam:{" "}
                <strong className="text-white font-semibold">
                  você monta o bando, escolhe as cartas e assiste à batalha acontecer
                </strong>
                . Sua estratégia decide; o espetáculo prende.
              </p>
              <p className="text-sm md:text-base text-white font-semibold mb-10">
                Quem protege a mata... é você.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center mb-8">
                <BotaoJogar />
                <a
                  href="#video"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold border-2 border-white/25 text-white hover:bg-white/5 active:scale-95 transition-all duration-200 text-sm tracking-wide"
                >
                  <Play className="w-4 h-4" /> Ver o vídeo
                </a>
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#8a8f9e]">
                <span className="inline-flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C8A84B]" /> Partida de até 5 minutos
                </span>
                <span className="inline-flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#C8A84B]" /> Celular
                </span>
                <span className="inline-flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-[#C8A84B]" /> PC
                </span>
                <span className="inline-flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#C8A84B]" /> Sem login, sem instalar
                </span>
              </div>
            </div>

            {/* Arte principal — Curupira, o guardião da mata */}
            <div className="relative max-w-[420px] mx-auto w-full">
              <Image
                src="/jogos/mata-escura/curupira.webp"
                alt="Curupira, guardião da mata de pés virados — arte principal do jogo Mata Escura"
                width={1152}
                height={2048}
                priority
                className="w-full h-auto rounded-2xl border border-[#C8A84B]/25 shadow-2xl"
              />
              <p className="text-xs text-[#8a8f9e] mt-4 text-center">
                Curupira — o guardião de pés virados, que confunde os caçadores e protege os
                bichos da mata.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VÍDEO DE APRESENTAÇÃO */}
      <section id="video" className="py-24 md:py-32 px-6 bg-[#050505]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <p className="text-xs font-mono text-[#C8A84B] tracking-[0.2em] uppercase mb-4">
              Vídeo de Apresentação
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              As lendas <span className="text-[#C8A84B]">despertam</span>
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-2xl mx-auto">
              A história dos Protetores da Mata e o jogo em ação: draft, batalha e os poderes
              das lendas explodindo na tela.
            </p>
          </div>
          <div className="w-full max-w-[420px] mx-auto">
            <video
              controls
              preload="metadata"
              playsInline
              poster="/jogos/mata-escura/curupira.webp"
              className="w-full aspect-[9/16] object-cover rounded-2xl border border-[#C8A84B]/25 bg-black shadow-2xl"
              aria-label="Vídeo de apresentação do Mata Escura — Protetores da Mata"
            >
              <source src="/jogos/mata-escura/apresentacao-mata-escura.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="py-24 md:py-32 px-6 bg-[#07090a]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-xs font-mono text-[#C8A84B] tracking-[0.2em] uppercase mb-4">
              Como Funciona
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Você decide. <span className="text-[#C8A84B]">A mata executa.</span>
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-2xl mx-auto">
              Quatro escolhas de draft, um bando de lendas — e uma batalha que se resolve
              sozinha. Decisão com peso, partida curta, espetáculo garantido.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {comoFunciona.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titulo}
                  className="border border-white/[0.08] rounded-xl p-8 bg-gradient-to-br from-[#0d120c] to-[#050505] hover:border-[#C8A84B]/35 transition-all"
                >
                  <div className="mb-6">
                    <Icon className="w-8 h-8 text-[#C8A84B]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{item.titulo}</h3>
                  <p className="text-sm text-[#B8BCC8] leading-relaxed">{item.descricao}</p>
                </div>
              );
            })}
          </div>
          <p className="text-sm text-[#8a8f9e] leading-relaxed mt-10 text-center max-w-2xl mx-auto">
            As lendas se agrupam em famílias — <span className="text-white">Mata</span>,{" "}
            <span className="text-white">Águas</span>, <span className="text-white">Fogo</span>,{" "}
            <span className="text-white">Noite</span> e <span className="text-white">Terra</span>.
            Complete uma família no draft e a carta mostra o ícone dela. O bônus? Esse a mata
            não conta — descoberta é do jogador.
          </p>
        </div>
      </section>

      {/* AS 12 LENDAS */}
      <section className="py-24 md:py-32 px-6 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-xs font-mono text-[#C8A84B] tracking-[0.2em] uppercase mb-4">
              Protetores da Mata
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Doze lendas. <span className="text-[#C8A84B]">Um bando.</span>
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-3xl leading-relaxed">
              Cada lenda carrega sua história, sua linha de batalha e um poder que explode na
              tela a cada 3 ataques. Monte o bando que combina com a sua estratégia.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {lendas.map((lenda) => (
              <article
                key={lenda.nome}
                className="border border-white/[0.08] rounded-xl overflow-hidden bg-gradient-to-br from-[#0d120c] to-[#050505] hover:border-[#C8A84B]/35 transition-all flex flex-col"
              >
                <Image
                  src={lenda.imagem}
                  alt={lenda.imagemAlt}
                  width={1152}
                  height={2048}
                  className="w-full aspect-[3/4] object-cover object-top"
                />
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-[#C8A84B]/40 text-[#C8A84B] bg-[#C8A84B]/5">
                      {lenda.linha}
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border border-white/15 text-[#B8BCC8]">
                      {lenda.papel}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white">{lenda.nome}</h3>
                  <p className="text-xs text-[#C8A84B] mb-3">{lenda.funcao}</p>
                  <p className="text-sm text-[#B8BCC8] leading-relaxed flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#C8A84B] flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white font-semibold">{lenda.poder}.</strong>{" "}
                      {lenda.habilidade}
                    </span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OS 3 GUARDIÕES */}
      <section className="py-24 md:py-32 px-6 bg-[#07090a]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-xs font-mono text-[#C8A84B] tracking-[0.2em] uppercase mb-4">
              Os Comandantes
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Três guardiões. <span className="text-[#C8A84B]">Sua assinatura.</span>
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-2xl mx-auto">
              Antes da partida, você escolhe quem comanda o bando. Cada guardião carrega uma
              bênção passiva que muda o valor da sua formação.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {guardioes.map((guardiao) => (
              <article
                key={guardiao.nome}
                className="border border-[#C8A84B]/20 rounded-xl overflow-hidden bg-gradient-to-br from-[#0d120c] to-[#050505] hover:border-[#C8A84B]/45 transition-all flex flex-col"
              >
                <Image
                  src={guardiao.imagem}
                  alt={guardiao.imagemAlt}
                  width={1152}
                  height={2048}
                  className="w-full aspect-[3/4] object-cover object-top"
                />
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <Crown className="w-5 h-5 text-[#C8A84B]" /> {guardiao.nome}
                  </h3>
                  <p className="text-xs text-[#C8A84B] mt-1 mb-3">{guardiao.funcao}</p>
                  <p className="text-sm text-[#B8BCC8] leading-relaxed">{guardiao.passiva}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* JOGAR AGORA */}
      <section className="py-24 md:py-32 px-6 bg-gradient-to-b from-[#050505] to-[#0d120c]">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-mono text-[#C8A84B] tracking-[0.2em] uppercase mb-4">
            Jogue Grátis
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            A mata está <span className="text-[#C8A84B]">esperando</span>
          </h2>
          <p className="text-lg text-[#B8BCC8] mb-10 max-w-2xl mx-auto leading-relaxed">
            Sem baixar nada, sem criar conta: o Mata Escura roda direto no navegador do seu
            celular ou do seu PC. Monte seu bando de lendas e proteja a mata.
          </p>
          <BotaoJogar className="items-center" />
          <p className="text-xs text-[#8a8f9e] mt-10 leading-relaxed">
            Mata Escura é o primeiro jogo da <span className="text-white">Tríade Games</span>,
            o braço de jogos da TRÍADE IA. Novos jogos chegam a esta página — a mata é só o
            começo.
          </p>
          <a
            href="#video"
            className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#C8A84B] hover:text-[#d9ba60] transition-colors"
          >
            Rever o vídeo de apresentação <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
