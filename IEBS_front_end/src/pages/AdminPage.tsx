import { useEffect, useState, type SubmitEvent } from "react";
import { AxiosError } from "axios";
import { api } from "../services/api";
import { logoutAdmin } from "../services/authService";

export interface Culto {
  _id: string;
  dayOfWeek: string;
  title: string;
  description: string;
  time: string;
  location: string;
  format: string;
}

interface AdminPageProps {
  onLogout: () => void;
}

const DIAS_SEMANA = [
  "Domingo",
  "Segunda-Feira",
  "Terça-Feira",
  "Quarta-Feira",
  "Quinta-Feira",
  "Sexta-Feira",
  "Sábado",
];

const FORMATOS_CULTO = ["Presencial", "Online", "Híbrido"];

const ENDERECO_PADRAO =
  "Av. Presidente Tancredo Neves, 530 - Jardim Paulista, Paulista - PE";

export function AdminPage({ onLogout }: AdminPageProps) {
  const [cultos, setCultos] = useState<Culto[]>([]);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [dayOfWeek, setDayOfWeek] = useState("Domingo");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [time, setTime] = useState("19:00");
  const [location, setLocation] = useState(ENDERECO_PADRAO);
  const [format, setFormat] = useState("Presencial");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  function handleApiError(error: unknown, fallbackMessage: string) {
    if (error instanceof AxiosError) {
      if (error.response?.status === 401) {
        logoutAdmin();
        onLogout();
        return;
      }

      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.msg ||
        fallbackMessage;

      setFeedback({ type: "error", text: message });
    } else {
      setFeedback({ type: "error", text: fallbackMessage });
    }
  }

  async function fetchCultos() {
    setIsLoadingList(true);
    try {
      const { data } = await api.get<Culto[]>("/cultos");
      setCultos(Array.isArray(data) ? data : []);
    } catch {
      try {
        const { data } = await api.get<Culto[]>("/admin/cultos");
        setCultos(Array.isArray(data) ? data : []);
      } catch (err) {
        handleApiError(err, "Não foi possível carregar a lista de cultos.");
      }
    } finally {
      setIsLoadingList(false);
    }
  }

  useEffect(() => {
    fetchCultos();
  }, []);

  async function handleCreateCulto(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);
    setIsSubmitting(true);

    try {
      const payload = {
        dayOfWeek,
        title: title.trim(),
        description: description.trim(),
        time: time.trim(),
        location: location.trim(),
        format,
      };

      const { data } = await api.post<Culto>("/admin/cultos", payload);

      setCultos((prev) => [data, ...prev]);
      setTitle("");
      setDescription("");
      setFeedback({
        type: "success",
        text: "Culto cadastrado com sucesso no banco de dados!",
      });
    } catch (error) {
      handleApiError(error, "Erro ao cadastrar culto. Verifique os campos.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteCulto(id: string) {
    setFeedback(null);

    try {
      await api.delete(`/admin/cultos/${id}`);
      setCultos((prev) => prev.filter((item) => item._id !== id));
      setFeedback({
        type: "success",
        text: "Culto removido com sucesso.",
      });
    } catch (error) {
      handleApiError(error, "Não foi possível remover o culto.");
    }
  }

  function handleLogout() {
    logoutAdmin();
    onLogout();
  }

  return (
    <div className="space-y-6">
      {/* Barra de ações do painel */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 px-6 py-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Sessão Ativa
          </span>
          <p className="text-sm text-slate-300">
            Cadastre, visualize ou remova os horários de cultos exibidos no portal.
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-300"
        >
          Sair do Painel
        </button>
      </div>

      {feedback && (
        <div
          role="alert"
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-red-500/30 bg-red-500/10 text-red-300"
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Formulário de Cadastro */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
          <h2 className="text-lg font-semibold text-white">
            Cadastrar Novo Culto
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Preencha os horários e detalhes exibidos no portal.
          </p>

          <form onSubmit={handleCreateCulto} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="dayOfWeek"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Dia da semana
                </label>
                <select
                  id="dayOfWeek"
                  value={dayOfWeek}
                  onChange={(e) => setDayOfWeek(e.target.value)}
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
                >
                  {DIAS_SEMANA.map((dia) => (
                    <option key={dia} value={dia}>
                      {dia}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="time"
                  className="mb-1 block text-xs font-medium text-slate-300"
                >
                  Horário
                </label>
                <input
                  id="time"
                  type="text"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="19:30"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="title"
                className="mb-1 block text-xs font-medium text-slate-300"
              >
                Título do Culto
              </label>
              <input
                id="title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Culto da Família"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-1 block text-xs font-medium text-slate-300"
              >
                Descrição
              </label>
              <textarea
                id="description"
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ex: Culto de celebração e ministração da Palavra"
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="format"
                className="mb-1 block text-xs font-medium text-slate-300"
              >
                Formato
              </label>
              <select
                id="format"
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                {FORMATOS_CULTO.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="location"
                className="mb-1 block text-xs font-medium text-slate-300"
              >
                Localização
              </label>
              <input
                id="location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Salvando..." : "Salvar Culto"}
            </button>
          </form>
        </section>

        {/* Listagem de Cultos */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-white">
                Cultos Cadastrados
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Total registrado no banco: {cultos.length}
              </p>
            </div>

            <button
              type="button"
              onClick={fetchCultos}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-700"
            >
              Atualizar
            </button>
          </div>

          {isLoadingList ? (
            <p className="mt-8 text-center text-sm text-slate-400">
              Carregando cultos...
            </p>
          ) : cultos.length === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-slate-700 p-8 text-center text-sm text-slate-400">
              Nenhum culto cadastrado ainda. Use o formulário ao lado para
              adicionar o primeiro.
            </div>
          ) : (
            <ul className="mt-6 space-y-3">
              {cultos.map((culto) => (
                <li
                  key={culto._id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-slate-800 bg-slate-800/50 p-4 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-400">
                        {culto.dayOfWeek} • {culto.time}
                      </span>
                      <span className="rounded bg-slate-700 px-2 py-0.5 text-xs text-slate-300">
                        {culto.format}
                      </span>
                    </div>
                    <h3 className="font-semibold text-white">{culto.title}</h3>
                    <p className="text-xs text-slate-300">
                      {culto.description}
                    </p>
                    <p className="text-[11px] text-slate-400">
                      {culto.location}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteCulto(culto._id)}
                    className="self-start rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-300 transition hover:bg-red-500/20 sm:self-center"
                  >
                    Excluir
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}