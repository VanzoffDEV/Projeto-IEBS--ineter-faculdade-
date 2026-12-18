import type { PageKey } from "../components/NavBar";
import { useEffect, useState } from "react";
import {
  Church,
  Clock,
  Calendar,
  PlayCircle,
  MapPin,
  Radio,
  ArrowRight,
} from "lucide-react";

interface CultoProps {
  onNavigate?: (page: PageKey) => void;
}

export type CultoFormat = "Presencial e Online" | "Presencial";

export interface CultoItem {
  id: string;
  dayOfWeek: string;
  title: string;
  description: string;
  date?: Date;
  time: string;
  location: string;
  format: CultoFormat;
  watchUrl?: string;
}

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://iebs-backend.onrender.com/api"
).replace(/\/$/, "");

const DEFAULT_LOCATION =
  "IEBS (Ministério Bom Samaritano) em Paulista - PE é Av. Presidente Tancredo Neves, 530 - Jardim Paulista, Paulista - PE, CEP 53409-190.";

const DEFAULT_WATCH_URL = "https://www.youtube.com/@IEBSPaulista/live";

function normalizeCulto(raw: Record<string, unknown>, index: number): CultoItem {
  const rawFormat = String(raw.format ?? raw.formato ?? "Presencial");
  const format: CultoFormat =
    rawFormat === "Presencial e Online" ? "Presencial e Online" : "Presencial";

  const rawWatchUrl =
    typeof raw.watchUrl === "string" && raw.watchUrl.trim()
      ? raw.watchUrl.trim()
      : typeof raw.linkTransmissao === "string" && raw.linkTransmissao.trim()
        ? raw.linkTransmissao.trim()
        : format === "Presencial e Online"
          ? DEFAULT_WATCH_URL
          : undefined;

  return {
    id: String(raw._id ?? raw.id ?? index + 1),
    dayOfWeek: String(raw.dayOfWeek ?? raw.diaSemana ?? raw.day ?? "Culto"),
    title: String(raw.title ?? raw.titulo ?? "Culto IEBS"),
    description: String(raw.description ?? raw.descricao ?? ""),
    time: String(raw.time ?? raw.horario ?? ""),
    location: String(raw.location ?? raw.local ?? DEFAULT_LOCATION),
    format,
    watchUrl: rawWatchUrl,
  };
}

export function CultosPage({ onNavigate }: CultoProps) {
  const [selectedFormat, setSelectedFormat] = useState<"Todos" | CultoFormat>(
    "Todos"
  );
  const [cultos, setCultos] = useState<CultoItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadCultos() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`${API_BASE_URL}/cultos`, {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(`Falha ao carregar cultos (${response.status})`);
        }

        const data: unknown = await response.json();
        const list = Array.isArray(data)
          ? data
          : Array.isArray((data as { items?: unknown[] })?.items)
            ? (data as { items: unknown[] }).items
            : [];

        if (active) {
          setCultos(
            list.map((item, idx) =>
              normalizeCulto((item ?? {}) as Record<string, unknown>, idx)
            )
          );
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Não foi possível carregar os cultos no momento."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadCultos();

    return () => {
      active = false;
    };
  }, []);

  const filteredCultos =
    selectedFormat === "Todos"
      ? cultos
      : cultos.filter((culto) => culto.format === selectedFormat);

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <Church className="h-4 w-4" />
              Celebrações Semanais
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Programação de Cultos IEBS
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Confira os horários dos cultos presenciais e das transmissões ao
              vivo da IEBS (Ministério Bom Samaritano) em Paulista - PE.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate("agenda")}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-700 transition"
            >
              <Calendar className="h-4 w-4 text-blue-400" />
              Ver Datas na Agenda
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-5">
          {(["Todos", "Presencial e Online", "Presencial"] as const).map(
            (format) => {
              const isActive = selectedFormat === format;
              return (
                <button
                  key={format}
                  type="button"
                  onClick={() => setSelectedFormat(format)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                    isActive
                      ? "bg-blue-500/20 text-blue-300 border border-blue-400/50"
                      : "bg-slate-800/60 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700"
                  }`}
                >
                  {format}
                </button>
              );
            }
          )}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div className="col-span-full rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
            Carregando programação de cultos...
          </div>
        ) : error ? (
          <div className="col-span-full rounded-2xl border border-red-900/50 bg-red-950/30 p-8 text-center text-sm text-red-300">
            {error}
          </div>
        ) : filteredCultos.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center text-sm text-slate-400">
            Nenhum culto encontrado para o formato selecionado.
          </div>
        ) : (
          filteredCultos.map((culto) => (
            <article
              key={culto.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/80 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white">
                    {culto.dayOfWeek}
                  </span>
                  {culto.time && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs font-medium text-amber-300">
                      <Clock className="h-3.5 w-3.5" />
                      {culto.time}
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      culto.format === "Presencial e Online"
                        ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                        : "bg-slate-800 text-slate-300 border border-slate-700"
                    }`}
                  >
                    <Radio className="h-3 w-3" />
                    {culto.format}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white">
                  {culto.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {culto.description}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-slate-800 pt-4">
                <p className="flex items-start gap-2 text-xs text-slate-400">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>{culto.location}</span>
                </p>

                {culto.watchUrl && (
                  <a
                    href={culto.watchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-amber-400 hover:text-amber-300 transition"
                  >
                    <PlayCircle className="h-4 w-4" />
                    Acompanhar Transmissão
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))
        )}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-800/40 p-6">
        <h3 className="text-base font-semibold text-white">
          Primeira vez visitando a IEBS?
        </h3>
        <p className="mt-1.5 text-sm text-slate-300">
          Chegue com 15 minutos de antecedência para ser recebido pela nossa
          equipe de acolhimento. Estamos na Av. Presidente Tancredo Neves, 530 -
          Jardim Paulista, Paulista - PE.
        </p>
      </section>
    </div>
  );
}