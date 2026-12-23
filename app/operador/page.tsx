import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  Bot,
  Check,
  ClipboardCheck,
  FileText,
  Megaphone,
  MessageCircle,
  MousePointerClick,
  Play,
  ShieldCheck,
  Smartphone,
  Users,
  Video,
  Workflow,
  X,
} from "lucide-react";
import { PHONE_IARA } from "@/lib/whatsapp";

// ============================================================================
// ⚠️ CHECKOUT KIWIFY — OPERADOR DE IA PELO CELULAR ⚠️
// O produto do curso na Kiwify AINDA NÃO FOI CRIADO (entra na sequência do
// lançamento, mesmo procedimento do curso de mecânica/Diesel).
// QUANDO O CHECKOUT EXISTIR: cole a URL dele aqui, entre as aspas —
// ex.: const KIWIFY_CHECKOUT_URL = "https://pay.kiwify.com.br/XXXXXXX";
// Os botões de compra da página passam a apontar pra ela automaticamente.
// Enquanto estiver VAZIO (""), os botões aparecem como "Checkout abrindo
// em breve" e NÃO apontam pra nenhum link inventado.
// ============================================================================
const KIWIFY_CHECKOUT_URL = "https://pay.kiwify.com.br/Qusb8Ah";

// ============================================================================
// 🎬 VSL — VÍDEO DE APRESENTAÇÃO (hospedado no YouTube, NÃO LISTADO)
// A VSL auto-hospedada não tocava no celular do André; a decisão dele foi
// hospedar no canal do YouTube "Operador de IA pelo Celular" e incorporar
// aqui via embed. O vídeo é NÃO LISTADO (só abre por este embed/link).
// ============================================================================
const VSL_YOUTUBE_EMBED = "https://www.youtube.com/embed/hg2PkXi8_8s";

const PRECO = "R$ 97";

const WA_OPERADOR = `https://wa.me/${PHONE_IARA}?text=${encodeURIComponent(
  "Olá! Quero saber mais sobre o curso Operador de IA pelo Celular."
)}`;

export const metadata: Metadata = {
  title: "Operador de IA pelo Celular — Você comanda. A IA executa. | TRÍADE IA",
  description:
    "Curso prático pra comandar um assistente de IA pelo celular e executar as tarefas do seu negócio: conteúdo, página, funil, campanha e organização. Sem computador. Operação de verdade, mostrada de verdade.",
  alternates: { canonical: "https://triadeiaos.com/operador" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://triadeiaos.com/operador",
    siteName: "TRÍADE IA",
    title: "Operador de IA pelo Celular | TRÍADE IA",
    description:
      "Você comanda. A IA executa. O método Muse Executora por Blocos, 100% pelo celular — sem promessa de renda, com operação real mostrada na tela.",
    images: [
      {
        url: "https://triadeiaos.com/operador/og-operador.jpg",
        width: 1200,
        height: 630,
        alt: "Operador de IA pelo Celular — Você comanda. A IA executa.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Operador de IA pelo Celular | TRÍADE IA",
    description:
      "Você comanda. A IA executa. Curso prático 100% pelo celular, sem computador.",
    images: ["https://triadeiaos.com/operador/og-operador.jpg"],
  },
};

// Botão de compra: vira link vivo assim que KIWIFY_CHECKOUT_URL for preenchido.
function BotaoCompra({
  className = "",
  destaque = false,
}: {
  className?: string;
  destaque?: boolean;
}) {
  const base = destaque
    ? "bg-[#050505] text-white hover:bg-black"
    : "bg-[#00FF87] text-[#050505] hover:bg-[#00e576] shadow-lg shadow-[#00FF87]/20";
  const classes = `inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg font-semibold text-sm tracking-wide transition-all active:scale-95 ${base} ${className}`;

  if (KIWIFY_CHECKOUT_URL) {
    return (
      <a href={KIWIFY_CHECKOUT_URL} target="_blank" rel="noopener noreferrer" className={classes}>
        Quero operar pelo celular — {PRECO} <ArrowRight className="w-5 h-5" />
      </a>
    );
  }

  // Placeholder honesto: checkout da Kiwify ainda não criado.
  return (
    <span
      aria-disabled="true"
      className={`${classes} cursor-not-allowed opacity-70 shadow-none`}
      title="Checkout da Kiwify em ativação"
    >
      Checkout abrindo em breve — {PRECO}
    </span>
  );
}

// Slot de vídeo reutilizável (VSL e degustações): com `src` preenchido vira
// player; vazio, mostra placeholder honesto no padrão visual da página.
function VideoSlot({
  src,
  titulo,
  textoPlaceholder,
  vertical = false,
}: {
  src: string;
  titulo: string;
  textoPlaceholder: string;
  vertical?: boolean;
}) {
  const moldura = vertical ? "aspect-[9/16]" : "aspect-video";
  if (src) {
    return (
      <video
        controls
        preload="metadata"
        playsInline
        className={`w-full ${moldura} object-cover rounded-2xl border border-[#1f3a5c] bg-black shadow-2xl`}
        aria-label={titulo}
      >
        <source src={src} />
      </video>
    );
  }
  return (
    <div
      className={`w-full ${moldura} rounded-2xl border-2 border-dashed border-[#00FF87]/30 bg-gradient-to-br from-[#0c1830] to-[#050505] flex flex-col items-center justify-center gap-4 px-6 text-center`}
      role="img"
      aria-label={`${titulo} — vídeo chegando`}
    >
      <span className="w-16 h-16 rounded-full border border-[#00FF87]/40 bg-[#00FF87]/10 flex items-center justify-center">
        <Play className="w-7 h-7 text-[#00FF87] ml-1" />
      </span>
      <p className="text-white font-semibold">{titulo}</p>
      <p className="text-sm text-[#7D8290] leading-relaxed">{textoPlaceholder}</p>
    </div>
  );
}

// Player da VSL: embed do YouTube (vídeo vertical 9:16, não listado),
// no mesmo padrão visual dos slots de vídeo da página.
function VslEmbed({ titulo }: { titulo: string }) {
  return (
    <div className="w-full max-w-[480px] mx-auto">
      <iframe
        src={VSL_YOUTUBE_EMBED}
        title={titulo}
        className="w-full aspect-[9/16] rounded-2xl border border-[#1f3a5c] bg-black shadow-2xl"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}

const capacidades = [
  {
    icon: FileText,
    titulo: "Conteúdo",
    descricao:
      "Textos, posts e carrosséis do seu negócio, produzidos sob seu comando e sua aprovação.",
  },
  {
    icon: Megaphone,
    titulo: "Página e funil",
    descricao:
      "Página de vendas e caminho do cliente montados na tela do celular, sem depender de programador.",
  },
  {
    icon: Video,
    titulo: "Vídeo sem câmera",
    descricao:
      "Vídeo vertical com voz, legenda e edição — produzido sem você precisar gravar nem aparecer.",
  },
  {
    icon: Workflow,
    titulo: "Organização",
    descricao:
      "Arquivos, rotinas e registros da operação organizados num sistema que a IA lê antes de agir.",
  },
];

type Modulo = {
  numero: string;
  titulo: string;
  imagem: string;
  imagemAlt: string;
  descricao: string;
  ferramentas?: string[];
  foco?: string;
};

const modulos: Modulo[] = [
  {
    numero: "01",
    titulo: "A virada",
    imagem: "/operador/modulo-01-virada.webp",
    imagemAlt: "ThunderIA de braços cruzados, em postura de comando",
    descricao:
      "O assistente de IA não é agenda nem lembrete: é operador. Você entende o que ele executa, o que ele NÃO faz sozinho e por que cada passo passa pela sua aprovação.",
  },
  {
    numero: "02",
    titulo: "Comandar pelo celular",
    imagem: "/operador/modulo-02-whatsapp.webp",
    imagemAlt: "ThunderIA segurando um celular com uma conversa de WhatsApp na tela",
    descricao:
      "Navegador, logins e plataformas na palma da mão — a operação começa no WhatsApp, onde você já vive. Segurança primeiro: autenticação em duas etapas, permissões mínimas e o que nunca delegar.",
  },
  {
    numero: "03",
    titulo: "A mesa",
    imagem: "/operador/modulo-03-mesa.webp",
    imagemAlt: "ThunderIA à mesa de reunião, cercada por balões de conversa coloridos",
    foco: "object-[50%_30%]",
    descricao:
      "Outras IAs como especialistas da sua operação: como perguntar, cruzar as respostas e filtrar consenso × divergência antes de decidir.",
    ferramentas: ["Muse", "ChatGPT", "Claude", "DeepSeek", "Gemini", "Perplexity", "Manus", "Copilot"],
  },
  {
    numero: "04",
    titulo: "Conteúdo que vende",
    imagem: "/operador/modulo-04-conteudo.webp",
    imagemAlt: "ThunderIA com megafone e celular, apresentando conteúdo",
    descricao:
      "Copy, página, funil e material de apoio com botão clicável — produzidos em blocos, na tela, com você aprovando cada entrega.",
  },
  {
    numero: "05",
    titulo: "Vídeo sem câmera",
    imagem: "/operador/modulo-05-video.webp",
    imagemAlt: "ThunderIA produzindo vídeo vertical com celular no tripé e ring light",
    descricao:
      "Animação, voz sintética declarada, legenda e publicação: o caminho completo de um vídeo vertical sem filmar nada.",
  },
  {
    numero: "06",
    titulo: "Operação diária",
    imagem: "/operador/modulo-06-operacao.webp",
    imagemAlt: "ThunderIA na mesa de trabalho, conferindo a lista de tarefas do dia",
    foco: "object-[50%_15%]",
    descricao:
      "Publicar, monitorar, corrigir e registrar. A memória da operação como sistema que se constrói — é ela que faz a IA melhorar com você.",
  },
];

// ============================================================================
// 🎬 DEGUSTAÇÃO — recortes de aulas reais (em produção)
// Os arquivos saem de ~/workspace/curso-muse-celular/degustacao/.
// QUANDO EXISTIREM: copie cada um pra public/operador/ e preencha o
// `videoSrc` correspondente — ex.: videoSrc: "/operador/degustacao-bloco-01.mp4";
// O slot troca o placeholder pelo player automaticamente.
// ============================================================================
const degustacao = [
  {
    bloco: "Bloco 1",
    titulo: "Entrar operando",
    descricao: "A primeira aula: o assistente sai da agenda e entra em operação.",
    videoSrc: "/operador/degustacao-bloco-01.mp4",
  },
  {
    bloco: "Bloco 10",
    titulo: "A mesa em ação",
    descricao: "As IAs especialistas deliberando um caso real, com divergência e tudo.",
    videoSrc: "/operador/degustacao-bloco-10.mp4",
  },
  {
    bloco: "Bloco 14",
    titulo: "Página no ar",
    descricao: "Uma página de verdade criada e publicada na tela, passo a passo.",
    videoSrc: "/operador/degustacao-bloco-14.mp4",
  },
];

const ciclo = [
  { passo: "Diagnosticar", descricao: "mapear a tarefa real do seu negócio antes de abrir ferramenta." },
  { passo: "Comandar", descricao: "dar a ordem certa, em linguagem simples, pelo celular." },
  { passo: "Executar", descricao: "a IA trabalha na tela, na sua frente, bloco a bloco." },
  { passo: "Conferir", descricao: "você verifica fato, tela e resultado antes de aceitar." },
  { passo: "Entregar", descricao: "o resultado vai ao ar — e fica registrado pra próxima operação." },
];

const casos = [
  {
    titulo: "Um curso inteiro criado pelo celular",
    descricao:
      "O curso de mecânica Diesel por Blocos foi pesquisado, roteirizado, narrado e publicado operando só com o celular — e está à venda na Kiwify.",
  },
  {
    titulo: "Um canal criado do zero",
    descricao:
      "O canal Vida de Jesus Ilustrada nasceu do zero com essa operação: roteiro, imagem, vídeo e publicação comandados pelo celular.",
  },
  {
    titulo: "Um agente atendendo no WhatsApp",
    descricao:
      "A Iara, atendente da TRÍADE no WhatsApp, foi construída e é operada com esse método — caminho oficial, com supervisão humana.",
  },
  {
    titulo: "Este site, remodelado",
    descricao:
      "A página que você está lendo faz parte de um site inteiro remodelado e publicado por essa mesma operação. Você comanda. A IA executa.",
  },
];

const paraQuemE = [
  "Você só tem o celular — e é com ele que seu negócio precisa andar",
  "Você tem um negocinho, serviço ou projeto e trava na parte técnica",
  "Você quer executar conteúdo, página e vídeo sem depender de ninguém",
  "Você topa aprovar cada passo: quem decide é você, quem executa é a IA",
];

const paraQuemNaoE = [
  "Quem procura promessa de renda fácil ou dinheiro dormindo — aqui não tem",
  "Quem quer que a IA trabalhe sozinha, sem supervisão e sem aprovação",
  "Quem não tem nenhuma tarefa real pra operar — o método nasce da prática",
];

const faq = [
  {
    pergunta: "Preciso de computador?",
    resposta:
      "Não. O curso foi feito pra quem só tem o celular: as aulas são verticais (9:16), gravadas da tela de um celular operando de verdade, e todo o método roda no aparelho que você já tem.",
  },
  {
    pergunta: "É um curso oficial do Muse ou da Meta?",
    resposta:
      "Não. O Operador de IA pelo Celular é um método independente da TRÍADE IA. Ele usa o Muse como uma das ferramentas da operação — do mesmo jeito que usa outras IAs, plataformas de vídeo e de venda. Não somos parceiros nem representantes da Meta.",
  },
  {
    pergunta: "Preciso saber programar?",
    resposta:
      "Não. Você aprende a comandar em linguagem natural: dar a ordem, acompanhar a execução na tela, conferir e aprovar. A parte técnica quem faz é a IA, sob o seu comando.",
  },
  {
    pergunta: "O curso promete renda?",
    resposta:
      "Não promete — e desconfie de quem promete. O que o curso entrega é capacidade de execução: você sai operando tarefas reais do seu negócio pelo celular. Resultado financeiro depende do seu negócio e do seu trabalho, como sempre dependeu.",
  },
  {
    pergunta: "Como recebo o acesso?",
    resposta:
      "A venda é pela Kiwify, no Pix ou no cartão. Confirmado o pagamento, a própria plataforma libera o seu acesso às aulas.",
  },
  {
    pergunta: "E se eu desistir?",
    resposta:
      "Você tem 7 dias de garantia, como manda o art. 49 do Código de Defesa do Consumidor. Sem letra miúda: dentro do prazo, a Kiwify devolve o valor.",
  },
];

export default function OperadorPage() {
  return (
    <main className="relative bg-[#050505]">
      {/* HERO */}
      <section className="py-32 px-6 bg-[#0A0A0C] relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(90deg, #ffffff 0.5px, transparent 0.5px), linear-gradient(0deg, #ffffff 0.5px, transparent 0.5px)",
            backgroundSize: "50px 50px",
          }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Texto */}
            <div>
              <p className="text-xs font-mono font-medium tracking-[0.15em] text-[#00FF87] uppercase mb-6">
                Curso · Método Muse Executora por Blocos
              </p>
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-8 leading-tight">
                Você comanda.
                <br />
                <span className="text-[#00FF87]">A IA executa.</span>
              </h1>
              <p className="text-base md:text-lg text-[#b8bcc8] leading-relaxed font-light mb-6">
                O <strong className="text-white font-semibold">Operador de IA pelo Celular</strong>{" "}
                ensina você a comandar um assistente de IA pelo celular pra executar as tarefas do
                seu negócio — conteúdo, página, funil, campanha e organização — com você aprovando
                cada passo. Sem computador. Sem promessa de faturamento: é o método que a gente usa
                todos os dias, mostrado na tela.
              </p>
              <p className="text-sm md:text-base text-white font-semibold mb-10">
                Operação de verdade, mostrada de verdade.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-4">
                <BotaoCompra />
                <a
                  href={WA_OPERADOR}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg font-semibold border-2 border-[#00E5FF] text-[#00E5FF] hover:bg-[#00E5FF]/10 active:scale-95 transition-all duration-200 text-sm tracking-wide"
                >
                  <MessageCircle className="w-4 h-4" /> Tirar dúvida no WhatsApp
                </a>
              </div>
              {!KIWIFY_CHECKOUT_URL && (
                <p className="text-xs text-[#a1a5b3]">
                  O checkout na Kiwify está sendo ativado. Chama no WhatsApp que a gente te avisa
                  na abertura.
                </p>
              )}
              <p className="text-xs text-[#7D8290] mt-3">
                Pagamento pela Kiwify · Pix ou cartão · Garantia de 7 dias (CDC, art. 49)
              </p>
            </div>

            {/* Mascote apresentador — o mesmo vídeo em loop da home do site */}
            <div className="relative max-w-[420px] mx-auto w-full">
              <div className="absolute -top-5 left-2 sm:-left-6 z-10 bg-white text-[#050505] rounded-2xl px-5 py-3 shadow-xl max-w-[92%]">
                <p className="text-sm sm:text-base font-bold tracking-tight">
                  “Meu nome tá no peito. Meu trabalho, você vê na tela.”
                </p>
                <div className="absolute -bottom-2 left-10 w-4 h-4 bg-white rotate-45" />
              </div>
              <video
                className="w-full h-auto rounded-2xl border border-[#1f3a5c] shadow-2xl"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/thunder-poster.jpg"
                aria-label="ThunderIA, a IA Executora que narra e apresenta o curso Operador de IA pelo Celular"
              >
                <source src="/thunder-loop.webm" type="video/webm" />
                <source src="/thunder-loop.mp4" type="video/mp4" />
              </video>
              <p className="text-xs text-[#7D8290] mt-4 text-center">
                ThunderIA — a IA Executora que narra e apresenta o curso, sob o comando do André.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VSL — VÍDEO DE APRESENTAÇÃO */}
      <section className="py-32 px-6 bg-[#050505]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 text-center">
            <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
              Vídeo de Apresentação
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Antes de ler, <span className="text-[#00FF87]">assiste.</span>
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-2xl mx-auto">
              A ThunderIA apresenta o curso do jeito que ele é: operação real, na tela do celular,
              sem palco e sem promessa.
            </p>
          </div>
          <VslEmbed titulo="Apresentação do Operador de IA pelo Celular" />
        </div>
      </section>

      {/* A VIRADA */}
      <section className="py-32 px-6 bg-[#050505]">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
            A Virada
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-8">
            Pra maioria, IA é <span className="text-[#FFD700]">lembrete de agenda</span>.
            <br />
            Pra quem opera, ela <span className="text-[#00FF87]">entrega o trabalho</span>.
          </h2>
          <p className="text-[#B8BCC8] text-lg leading-relaxed mb-4">
            Quase todo mundo usa assistente de IA pra perguntar coisa e marcar compromisso. Só que
            o mesmo assistente pesquisa, escreve, monta página, produz vídeo, organiza arquivo e
            publica — se alguém comandar. A diferença entre usar e operar não é a ferramenta: é o
            método.
          </p>
          <p className="text-[#B8BCC8] text-lg leading-relaxed">
            Este curso não é teoria gravada em estúdio. Cada aula é uma operação real, gravada da
            tela do celular enquanto acontecia — comando, execução, erro, correção e entrega. Você
            aprende vendo a operação que já sustenta negócios de verdade.
          </p>
        </div>
      </section>

      {/* CAPACIDADES */}
      <section className="py-32 px-6 bg-[#0A0A0C]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center">
            <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
              O Que Você Aprende a Operar
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Capacidade de execução, <span className="text-[#00E5FF]">não promessa.</span>
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-2xl mx-auto">
              Quatro frentes que hoje travam quem só tem o celular — e que passam a andar sob o seu
              comando.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capacidades.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titulo}
                  className="border border-white/[0.08] rounded-xl p-8 bg-gradient-to-br from-[#0c1830] to-[#050505] hover:border-[#00FF87]/30 transition-all"
                >
                  <div className="mb-6">
                    <Icon className="w-8 h-8 text-[#00FF87]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{item.titulo}</h3>
                  <p className="text-sm text-[#B8BCC8]">{item.descricao}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MÓDULOS */}
      <section className="py-32 px-6 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
              O Curso por Dentro
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Seis módulos. <span className="text-[#00FF87]">Um ciclo de operação.</span>
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-3xl">
              Aulas curtas e verticais, feitas pro celular, narradas pela ThunderIA e gravadas de
              operações reais — cada módulo termina numa entrega prática do seu próprio negócio.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {modulos.map((modulo) => (
              <div
                key={modulo.numero}
                className="border border-white/[0.08] rounded-xl overflow-hidden bg-gradient-to-br from-[#0c1830] to-[#050505] hover:border-[#00FF87]/30 transition-all flex flex-col"
              >
                <Image
                  src={modulo.imagem}
                  alt={modulo.imagemAlt}
                  width={768}
                  height={1365}
                  className={`w-full aspect-[4/3] object-cover ${modulo.foco ?? "object-top"}`}
                />
                <div className="p-8 pt-6 flex flex-col flex-1">
                  <p className="text-sm font-mono text-[#00E5FF] mb-4">{modulo.numero}</p>
                  <h3 className="text-lg font-semibold text-white mb-3">{modulo.titulo}</h3>
                  <p className="text-sm text-[#B8BCC8] leading-relaxed">{modulo.descricao}</p>
                  {modulo.ferramentas && (
                    <div className="mt-5">
                      <div className="flex flex-wrap gap-2">
                        {modulo.ferramentas.map((ferramenta) => (
                          <span
                            key={ferramenta}
                            className="text-xs font-mono px-3 py-1.5 rounded-full border border-[#00E5FF]/30 text-[#00E5FF] bg-[#00E5FF]/5"
                          >
                            {ferramenta}
                          </span>
                        ))}
                      </div>
                      <p className="text-[11px] text-[#7D8290] mt-3 leading-relaxed">
                        Ferramentas de terceiros citadas de forma descritiva — são as que aparecem
                        na operação real. Sem afiliação nem endosso.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="border-l border-[#00FF87]/30 pl-8">
            <p className="text-[#B8BCC8] leading-relaxed">
              <span className="text-white font-semibold">Transparência de produção:</span> o
              curso está completo — abertura, os blocos das operações reais e o encerramento,
              com a voz do André (clone declarado) na apresentação e no fechamento. A página
              diz o que está pronto, e o curso entrega o que a página diz.
            </p>
          </div>

          {/* DEGUSTAÇÃO */}
          <div className="mt-24">
            <div className="mb-12 text-center">
              <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
                Degustação
              </p>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Espia uma aula <span className="text-[#00FF87]">por dentro</span>
              </h3>
              <p className="text-[#B8BCC8] max-w-2xl mx-auto leading-relaxed">
                Recortes de aulas reais do curso — a mesma tela, a mesma narração e o mesmo ritmo
                que você encontra lá dentro.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {degustacao.map((item) => (
                <div key={item.bloco}>
                  <VideoSlot
                    vertical
                    src={item.videoSrc}
                    titulo={`${item.bloco} — ${item.titulo}`}
                    textoPlaceholder="Recorte chegando — em produção."
                  />
                  <p className="text-sm font-mono text-[#00E5FF] mt-4">{item.bloco}</p>
                  <h4 className="text-base font-semibold text-white mt-1">{item.titulo}</h4>
                  <p className="text-sm text-[#B8BCC8] mt-1 leading-relaxed">{item.descricao}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MÉTODO — O CICLO */}
      <section className="py-32 px-6 bg-[#0A0A0C]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
              O Método
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Comandar é um <span className="text-[#00FF87]">ciclo</span>, não um truque.
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-2xl mx-auto">
              Prompt é só a camada do comando. O que sustenta a operação é o ciclo completo —
              e ele funciona em qualquer ferramenta, mesmo se a plataforma mudar.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ciclo.map((item, i) => (
              <div
                key={item.passo}
                className="border border-white/[0.08] rounded-xl p-6 bg-gradient-to-br from-[#0c1830] to-[#050505]"
              >
                <p className="text-xs font-mono text-[#7D8290] mb-3">PASSO {i + 1}</p>
                <h3 className="text-base font-semibold text-white mb-2 flex items-center gap-2">
                  {item.passo}
                </h3>
                <p className="text-sm text-[#B8BCC8] leading-relaxed">{item.descricao}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <MousePointerClick className="w-5 h-5 text-[#00FF87] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#B8BCC8] leading-relaxed">
                <span className="font-semibold text-white">Humano no comando</span> — cada entrega
                passa pela sua aprovação. IA executa; quem decide é gente.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#00FF87] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#B8BCC8] leading-relaxed">
                <span className="font-semibold text-white">Segurança primeiro</span> — permissões
                mínimas, verificação de fatos e o que nunca entregar ao agente.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ClipboardCheck className="w-5 h-5 text-[#00FF87] flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#B8BCC8] leading-relaxed">
                <span className="font-semibold text-white">Tudo registrado</span> — cada operação
                vira memória do sistema: é assim que a execução melhora com o tempo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUEM OPERA / CASOS REAIS */}
      <section className="py-32 px-6 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
              Prova, Não Palco
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Quem ensina <span className="text-[#00FF87]">opera todo dia</span>.
            </h2>
            <p className="text-lg text-[#B8BCC8] max-w-3xl leading-relaxed">
              O curso nasce da operação real de André Rocha Salomão — que comanda tudo de um
              celular, sem computador — executada pela Thunder, a IA Executora da TRÍADE, com uma
              mesa de IAs especialistas deliberando as decisões. Nada aqui é simulação de guru: é o
              registro do trabalho, com os erros junto.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {casos.map((caso) => (
              <div
                key={caso.titulo}
                className="border border-white/[0.08] rounded-xl p-8 bg-gradient-to-br from-[#0c1830] to-[#050505] hover:border-[#00FF87]/30 transition-all"
              >
                <h3 className="text-lg font-semibold text-white mb-3 flex items-start gap-3">
                  <Bot className="w-6 h-6 text-[#00FF87] flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                  {caso.titulo}
                </h3>
                <p className="text-sm text-[#B8BCC8] leading-relaxed">{caso.descricao}</p>
              </div>
            ))}
          </div>
          <blockquote className="mt-16 text-center">
            <p className="text-2xl md:text-3xl font-bold text-white leading-snug mb-4">
              “Eu não preciso estar na tela.
              <br />O sistema precisa funcionar.”
            </p>
            <cite className="text-sm text-[#7D8290] not-italic">
              — André Rocha Salomão, criador do método
            </cite>
          </blockquote>
        </div>
      </section>

      {/* PARA QUEM É / NÃO É */}
      <section className="py-32 px-6 bg-[#0A0A0C]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
              Antes de Entrar
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Este curso é pra você?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-[#00FF87]/30 rounded-2xl p-8 bg-gradient-to-br from-[#0c1830] to-[#050505]">
              <h3 className="text-xl font-semibold text-[#00FF87] mb-6 flex items-center gap-2">
                <Smartphone className="w-5 h-5" /> É pra você se…
              </h3>
              <ul className="space-y-4">
                {paraQuemE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#B8BCC8] leading-relaxed">
                    <Check className="w-4 h-4 text-[#00FF87] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-white/[0.12] rounded-2xl p-8 bg-gradient-to-br from-[#0c1830] to-[#050505]">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-[#7D8290]" /> Não é pra você se…
              </h3>
              <ul className="space-y-4">
                {paraQuemNaoE.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#B8BCC8] leading-relaxed">
                    <X className="w-4 h-4 text-[#FF6B6B] flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PREÇO */}
      <section id="preco" className="py-32 px-6 bg-[#050505]">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12 text-center">
            <p className="text-xs font-mono text-[#FFD700] tracking-[0.15em] uppercase mb-4">
              Investimento
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Um preço. <span className="text-[#00FF87]">Sem letra miúda.</span>
            </h2>
          </div>
          <div className="border-2 border-[#00FF87] rounded-2xl p-10 bg-gradient-to-br from-[#0c1830] to-[#050505] ring-1 ring-[#00FF87]/20 text-center">
            <p className="text-sm text-[#B8BCC8] uppercase tracking-wider mb-4">
              Operador de IA pelo Celular — curso completo
            </p>
            <p className="text-6xl md:text-7xl font-bold text-[#00FF87] mb-4">{PRECO}</p>
            <p className="text-sm text-[#B8BCC8] mb-10">
              Pagamento único pela Kiwify, no Pix ou no cartão. Acesso às aulas liberado pela
              plataforma após a confirmação do pagamento.
            </p>
            <ul className="space-y-3 mb-10 text-left max-w-md mx-auto">
              <li className="flex items-start gap-3 text-sm text-[#B8BCC8]">
                <Check className="w-4 h-4 text-[#00FF87] flex-shrink-0 mt-0.5" />
                Os 6 módulos do método Muse Executora por Blocos
              </li>
              <li className="flex items-start gap-3 text-sm text-[#B8BCC8]">
                <Check className="w-4 h-4 text-[#00FF87] flex-shrink-0 mt-0.5" />
                Aulas verticais gravadas de operações reais, feitas pro celular
              </li>
              <li className="flex items-start gap-3 text-sm text-[#B8BCC8]">
                <Check className="w-4 h-4 text-[#00FF87] flex-shrink-0 mt-0.5" />
                Narração e apresentação da ThunderIA, sob comando e aprovação do André
              </li>
              <li className="flex items-start gap-3 text-sm text-[#B8BCC8]">
                <Check className="w-4 h-4 text-[#00FF87] flex-shrink-0 mt-0.5" />
                Garantia de 7 dias (CDC, art. 49)
              </li>
            </ul>
            <BotaoCompra className="w-full sm:w-auto" />
            {!KIWIFY_CHECKOUT_URL && (
              <p className="text-xs text-[#a1a5b3] mt-4">
                Checkout na Kiwify em ativação — assim que o produto for criado, este botão abre a
                compra. Até lá, chama no WhatsApp pra ser avisado.
              </p>
            )}
            <p className="text-xs text-[#7D8290] mt-6 flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00FF87]" />
              Compra protegida pela garantia legal de 7 dias.
            </p>
          </div>
          <p className="text-xs text-[#7D8290] text-center mt-8 leading-relaxed">
            O Operador de IA pelo Celular é um produto educacional independente da TRÍADE IA. Não é
            um curso oficial do Muse nem da Meta, e não existe parceria ou endosso entre a TRÍADE
            e a Meta. O curso ensina um método de operação; não promete renda nem resultado
            financeiro.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-32 px-6 bg-[#0A0A0C]">
        <div className="max-w-4xl mx-auto">
          <div className="mb-16 text-center">
            <p className="text-xs font-mono text-[#00FF87] tracking-[0.15em] uppercase mb-4">
              Perguntas Frequentes
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Direto ao ponto</h2>
          </div>
          <div className="space-y-4">
            {faq.map((item) => (
              <details
                key={item.pergunta}
                className="group border border-white/[0.08] rounded-xl bg-gradient-to-br from-[#0c1830] to-[#050505] px-8 py-6 open:border-[#00FF87]/30 transition-all"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base font-semibold text-white">
                  {item.pergunta}
                  <ArrowRight className="w-4 h-4 text-[#00FF87] flex-shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="text-sm text-[#B8BCC8] leading-relaxed mt-4">{item.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-32 px-6 bg-gradient-to-r from-[#00FF87] to-[#00E5FF]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-semibold text-[#050505] mb-6">
            Seu celular já é o escritório.
            <br />
            Falta o método.
          </h2>
          <p className="text-[#050505]/80 text-lg mb-10 max-w-2xl mx-auto">
            Aprenda a comandar a IA que executa — conteúdo, página, vídeo e organização do seu
            negócio, com você aprovando cada passo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <BotaoCompra destaque />
            <a
              href={WA_OPERADOR}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 rounded-lg font-semibold border-2 border-[#050505] text-[#050505] hover:bg-[#050505] hover:text-white active:scale-95 transition-all duration-200 text-sm tracking-wide"
            >
              <MessageCircle className="w-4 h-4" /> Falar no WhatsApp
            </a>
          </div>
          <p className="text-sm text-[#050505]/60 mt-6">
            {PRECO} · Pagamento pela Kiwify · Garantia de 7 dias
          </p>
        </div>
      </section>
    </main>
  );
}
