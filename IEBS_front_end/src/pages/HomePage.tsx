import type { PageKey } from "../components/NavBar";
import {
  BookOpen,
  Calendar,
  Church,
  Heart,
  Bird,
  ArrowRight,
  Clock,
  PlayCircle,
  Utensils,
  Shirt,
  GraduationCap,
} from "lucide-react";
import {
  SiInstagram,
  SiYoutube,
  SiWhatsapp,
} from "@icons-pack/react-simple-icons";

interface HomePageProps {
  onNavigate?: (page: PageKey) => void;
}

interface VideoPreviewItem {
  id: string;
  title: string;
  label: string;
  thumbnailUrl: string;
  watchUrl: string;
}

interface CultoScheduleItem {
  day: string;
  time: string;
  title: string;
  description: string;
}

interface SocialProjectItem {
  id: string;
  title: string;
  schedule: string;
  description: string;
  icon: typeof Utensils;
  badgeColor: string;
}

const VIDEO_PREVIEWS: VideoPreviewItem[] = [
  {
    id: "fQT06iao0jw", 
    title: "IEBS - Culto da Família",
    label: "Transmissão / Gravação 01",
    thumbnailUrl: "https://i.ytimg.com/vi/fQT06iao0jw/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLBlBBsY6WbsPapPQMKam-aJo2mt9Q",
    watchUrl: "https://www.youtube.com/live/fQT06iao0jw?si=URRuPCmPY38JXha-",
  },
  {
    id: "3pI-1qz3ZGE",
    title: "Escola Bíblica || Aula - Efésios",
    label: "Transmissão / Gravação 02",
    thumbnailUrl: "https://i.ytimg.com/an_webp/3pI-1qz3ZGE/mqdefault_6s.webp?du=3000&sqp=CI39wdgG&rs=AOn4CLAHXhmo-at5MVfHmDmRFnqKy34lPQ",
    watchUrl: "https://www.youtube.com/live/3pI-1qz3ZGE?si=7MU34XE-2YX31MHt",
  },
  {
    id: "X4RFclNOtLA",
    title: "Escola Bíblica || Aula - 1 Timóteo",
    label: "Transmissão / Gravação 03",
    thumbnailUrl: "https://i.ytimg.com/an_webp/X4RFclNOtLA/mqdefault_6s.webp?du=3000&sqp=CIDWwdgG&rs=AOn4CLBM-wvx77GTPuUzNEg2U96vrvqBsw",
    watchUrl: "https://www.youtube.com/live/X4RFclNOtLA?si=ztUzUYaV-pOFtbGl",
  },
];

const CULTO_SCHEDULE: CultoScheduleItem[] = [
  {
    day: "Quinta-feira",
    time: "19h30",
    title: "Culto de Oração e Palavra",
    description:
      "Noite de comunhão, intercessão e estudo bíblico no meio da semana.",
  },
  {
    day: "Sábado",
    time: "17h00",
    title: "Culto Especial / Jovens e Família",
    description:
      "Encontro de edificação, louvor e integração para jovens e famílias.",
  },
  {
    day: "Domingo",
    time: "18h00",
    title: "Culto da Família",
    description:
      "Celebração principal de domingo com louvor, palavra e comunhão.",
  },
];

const SOCIAL_PROJECTS: SocialProjectItem[] = [
  {
    id: "distribuicao-comida",
    title: "Distribuição de Comida",
    schedule: "Todo 2º sábado do mês • 09h",
    description:
      "Entrega de refeições preparadas na hora e cestas básicas para famílias em situação de vulnerabilidade da região.",
    icon: Utensils,
    badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
  {
    id: "venda-roupas",
    title: "Venda Solidária de Roupas",
    schedule: "Todo último sábado do mês • 09h",
    description:
      "Bazar comunitário com peças higienizadas e separadas por tamanho a preços acessíveis, revertendo a renda para ações sociais da igreja.",
    icon: Shirt,
    badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  },
  {
    id: "apoio-escolar",
    title: "Reforço Escolar e Cidadania",
    schedule: "Quintas e sábados • Manhã",
    description:
      "Apoio nos estudos, leitura e atividades educativas para crianças e adolescentes da comunidade em parceria com voluntários.",
    icon: GraduationCap,
    badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const handleNavigate = (page: PageKey) => {
    onNavigate?.(page);
  };

  return (
    <div className="space-y-8">
      <section
        className="rounded-2xl border border-slate-800 bg-slate-900 text-white"
        id="hero"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 text-center">
          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            Bem-vindo à Igreja IEBS
          </h1>
          <p className="mt-4 text-lg text-slate-300 sm:text-xl md:text-2xl">
            Aqui você encontrará uma comunidade de fé, amor e esperança.
          </p>

          <div className="mt-6 flex items-center justify-center gap-4">
            <BookOpen className="h-6 w-6 text-yellow-400" />
            <Church className="h-6 w-6 text-blue-400" />
            <Heart className="h-6 w-6 text-red-400" />
            <Bird className="h-6 w-6 text-green-400" />
          </div>

          {onNavigate && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => handleNavigate("agenda")}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700 transition"
              >
                <Calendar className="h-4 w-4" />
                Ver Agenda
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => handleNavigate("cultos")}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition"
              >
                <Church className="h-4 w-4" />
                Horários dos Cultos
              </button>
            </div>
          )}
        </div>
      </section>

      <section
        className="rounded-2xl border border-slate-800 bg-slate-800/70 text-white"
        id="about"
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-3xl font-bold sm:text-4xl">Sobre Nós</h2>
          <p className="mt-4 text-lg text-slate-300">
            Somos uma comunidade de fé dedicada a viver os valores do evangelho e
            a servir à nossa comunidade.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-700 pt-6 text-sm text-slate-300">
            <span className="text-slate-400">Canais:</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition"
            >
              <SiInstagram className="h-4 w-4" />
              Instagram
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition"
            >
              <SiYoutube className="h-4 w-4" />
              YouTube
            </a>
            <a
              href="https://whatsapp.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition"
            >
              <SiWhatsapp className="h-4 w-4" />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section
        className="rounded-2xl border border-slate-800 bg-slate-900/80 text-white"
        id="videos-agenda"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 space-y-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <PlayCircle className="h-4 w-4" />
                Transmissões e Estudos
              </div>
              <h2 className="mt-1 text-3xl font-bold sm:text-4xl">
                Prévia dos Vídeos
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Clique na capa ou no link para abrir as transmissões e aulas no
                YouTube.
              </p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VIDEO_PREVIEWS.map((video) => (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950/70"
              >
                <a
                  href={video.watchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative block aspect-video w-full overflow-hidden bg-slate-900"
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={`Capa do vídeo ${video.title}`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/35 transition group-hover:bg-slate-950/20">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-950/80 text-amber-400 border border-slate-700">
                      <PlayCircle className="h-7 w-7" />
                    </span>
                  </div>
                </a>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="text-xs font-medium text-slate-400">
                      {video.label}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-white">
                      {video.title}
                    </h3>
                  </div>

                  <a
                    href={video.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-amber-400 hover:text-amber-300 transition"
                  >
                    Assistir no YouTube
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="flex items-center gap-2 text-2xl font-bold text-white">
                  <Calendar className="h-5 w-5 text-blue-400" />
                  Agenda Semanal de Cultos
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Programação fixa de quinta-feira, sábado e domingo.
                </p>
              </div>

              {onNavigate && (
                <button
                  type="button"
                  onClick={() => handleNavigate("agenda")}
                  className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition"
                >
                  Ver Agenda Completa
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {CULTO_SCHEDULE.map((item) => (
                <div
                  key={item.day}
                  className="rounded-xl border border-slate-800 bg-slate-800/50 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-white">
                      {item.day}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-xs font-medium text-amber-300 border border-slate-700">
                      <Clock className="h-3.5 w-3.5" />
                      {item.time}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base font-semibold text-slate-100">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-slate-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        className="rounded-2xl border border-slate-800 bg-slate-900 text-white"
        id="projetos-sociais"
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              <Heart className="h-4 w-4" />
              Ação Comunitária
            </span>
            <h2 className="mt-1 text-3xl font-bold sm:text-4xl">
              Projetos Sociais
            </h2>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">
              Iniciativas contínuas para cuidar das famílias e fortalecer a
              comunidade local com solidariedade prática.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SOCIAL_PROJECTS.map((project) => {
              const Icon = project.icon;
              return (
                <article
                  key={project.id}
                  className="flex flex-col rounded-xl border border-slate-800 bg-slate-800/50 p-6"
                >
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border ${project.badgeColor}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <span className="mt-1 text-xs font-medium text-slate-400">
                    {project.schedule}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}