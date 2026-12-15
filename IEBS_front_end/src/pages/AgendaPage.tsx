import { useMemo, useState } from "react";
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";

export interface AgendaEvent {
  id: string;
  title: string;
  // Formato ISO local: YYYY-MM-DDTHH:mm:ss
  description: string;
  datetime: string;
  startTime: Date;
  endTime: Date;
  location: string;
  category: "Culto" | "Reunião" | "Evento Especial";
}

const IEBS_ADDRESS =
  "IEBS (Ministério Bom Samaritano) em Paulista - PE é Av. Presidente Tancredo Neves, 530 - Jardim Paulista, Paulista - PE, CEP 53409-190.";

const WEEK_DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function toIsoLocal(date: Date, hour: number, minute: number): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const hh = String(hour).padStart(2, "0");
  const mm = String(minute).padStart(2, "0");
  return `${y}-${m}-${d}T${hh}:${mm}:00`;
}

/**
 * Exemplos com datas relativas ao momento em que o usuário abre a página,
 * para visualizar imediatamente eventos anteriores, de hoje e futuros.
 * Quando integrar com o IEBS_back_end, esses dados virão da API.
 */
function buildSampleEvents(now: Date): AgendaEvent[] {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  return [
    {
      id: "ev-1",
      title: "Culto de Celebração",
      description: "Momento de louvor, oração e comunhão.",
      datetime: toIsoLocal(today, 19, 0),
      startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 19, 0),
      endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 21, 0),
      location: IEBS_ADDRESS,
      category: "Culto",
    },
    {
      id: "ev-2",
      title: "Reunião de Liderança",
      description: "Discussão de estratégias e planejamento.",
      datetime: toIsoLocal(yesterday, 19, 0),
      startTime: new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 19, 0),
      endTime: new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate(), 21, 0),
      location: IEBS_ADDRESS,
      category: "Reunião",
    },
    {
      id: "ev-3",
      title: "Evento Especial",
      description: "Evento exclusivo para a comunidade.",
      datetime: toIsoLocal(tomorrow, 18, 30),
      startTime: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 18, 30),
      endTime: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 21, 0),
      location: IEBS_ADDRESS,
      category: "Evento Especial",
    },
    {
      id: "ev-4",
      title: "Culto de Adoração",
      description: "Momento de louvor, oração e comunhão.",
      datetime: toIsoLocal(today, 8, 0),
      startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 0),
      endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30),
      location: IEBS_ADDRESS,
      category: "Culto",
    },
    {
      id: "ev-5",
      title: "Reunião de Planejamento",
      description: "Discussão de estratégias e planejamento.",
      datetime: toIsoLocal(tomorrow, 15, 0),
      startTime: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 15, 0),
      endTime: new Date(tomorrow.getFullYear(), tomorrow.getMonth(), tomorrow.getDate(), 17, 0),
      location: IEBS_ADDRESS,
      category: "Reunião",
    },
  ];
}

function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

function formatDatePTBR(date: Date): string {
  return date.toLocaleDateString("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatTimePtBr(date: Date): string {
  return date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AgendaPage() {
  // Captura a data e hora exatas do computador do usuário
  const [now] = useState<Date>(() => new Date());
  const [viewDate, setViewDate] = useState<Date>(
    () => new Date(now.getFullYear(), now.getMonth(), 1)
  );
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const events = useMemo(() => buildSampleEvents(now), [now]);

  // Separa automaticamente o que ainda vai acontecer (ou é hoje) do que já passou
  const { upcomingEvents, pastEvents } = useMemo(() => {
    const upcoming: AgendaEvent[] = [];
    const past: AgendaEvent[] = [];

    for (const event of events) {
      const eventDate = new Date(event.datetime);
      if (eventDate.getTime() < now.getTime()) {
        past.push(event);
      } else {
        upcoming.push(event);
      }
    }

    upcoming.sort(
      (a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime()
    );
    past.sort(
      (a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime()
    );

    return { upcomingEvents: upcoming, pastEvents: past };
  }, [events, now]);

  const calendarDays = useMemo(() => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstWeekDay = new Date(year, month, 1).getDay();
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<Date | null> = [];
    for (let i = 0; i < firstWeekDay; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= totalDaysInMonth; day++) {
      cells.push(new Date(year, month, day));
    }
    return cells;
  }, [viewDate]);

  const selectedDayEvents = useMemo(() => {
    if (!selectedDay) return [];
    return events.filter((event) => isSameDay(new Date(event.datetime), selectedDay));
  }, [events, selectedDay]);

  const handlePrevMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
    setSelectedDay(null);
  };

  const monthTitle = viewDate.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <CalendarIcon className="h-4 w-4" />
              Calendário em Tempo Real
            </span>
            <h2 className="mt-1 text-2xl font-bold text-white">
              Agenda da Igreja IEBS
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Referência de data e hora do seu dispositivo:{" "}
              <strong className="text-slate-200">
                {formatDatePTBR(now)} às {formatTimePtBr(now)}
              </strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-emerald-300">
              {upcomingEvents.length} próximo(s)
            </span>
            <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-slate-300">
              {pastEvents.length} anterior(es)
            </span>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold capitalize text-white">
              {monthTitle}
            </h3>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Mês anterior"
                className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-800 hover:text-white transition"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Próximo mês"
                className="rounded-lg border border-slate-700 p-2 text-slate-300 hover:bg-slate-800 hover:text-white transition"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400 mb-2">
            {WEEK_DAYS.map((day) => (
              <div key={day} className="py-1">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {calendarDays.map((dayDate, index) => {
              if (!dayDate) {
                return <div key={`empty-${index}`} className="h-12" />;
              }

              const dayEvents = events.filter((ev) =>
                isSameDay(new Date(ev.datetime), dayDate)
              );
              const isToday = isSameDay(dayDate, now);
              const isSelected = selectedDay
                ? isSameDay(dayDate, selectedDay)
                : false;
              const isPastDay =
                new Date(
                  dayDate.getFullYear(),
                  dayDate.getMonth(),
                  dayDate.getDate(),
                  23,
                  59,
                  59
                ).getTime() < now.getTime();

              return (
                <button
                  key={dayDate.toISOString()}
                  type="button"
                  onClick={() => setSelectedDay(dayDate)}
                  className={`relative flex h-12 flex-col items-center justify-center rounded-xl border text-sm font-medium transition ${
                    isSelected
                      ? "border-blue-400 bg-blue-500/20 text-white"
                      : isToday
                      ? "border-amber-400 bg-amber-500/15 text-amber-200"
                      : isPastDay
                      ? "border-slate-800/80 bg-slate-950/40 text-slate-500 hover:border-slate-700"
                      : "border-slate-800 bg-slate-800/40 text-slate-200 hover:border-slate-700"
                  }`}
                >
                  <span>{dayDate.getDate()}</span>

                  {dayEvents.length > 0 && (
                    <span
                      className={`mt-1 h-1.5 w-1.5 rounded-full ${
                        isPastDay ? "bg-slate-500" : "bg-emerald-400"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <aside className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <h3 className="text-lg font-bold text-white">
            {selectedDay
              ? `Dia ${selectedDay.toLocaleDateString("pt-BR")}`
              : "Detalhes do Dia"}
          </h3>

          {!selectedDay ? (
            <p className="mt-2 text-sm text-slate-400">
              Clique em um dia no calendário para consultar a programação ou o
              que já ocorreu na data.
            </p>
          ) : selectedDayEvents.length === 0 ? (
            <p className="mt-2 text-sm text-slate-400">
              Nenhum evento cadastrado para esta data.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {selectedDayEvents.map((ev) => {
                const alreadyHappened = new Date(ev.datetime).getTime() < now.getTime();

                return (
                  <div
                    key={ev.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-blue-400">
                        {ev.category}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          alreadyHappened
                            ? "bg-slate-800 text-slate-400"
                            : "bg-emerald-500/10 text-emerald-300"
                        }`}
                      >
                        {alreadyHappened ? "Já passou" : "Em breve"}
                      </span>
                    </div>

                    <h4 className="mt-1.5 font-semibold text-white">{ev.title}</h4>
                    <p className="mt-1 text-xs text-slate-400">
                      {formatTimePtBr(ev.startTime)} às {formatTimePtBr(ev.endTime)}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {ev.description}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </aside>
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
        <div className="mb-5 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-400" />
          <h3 className="text-xl font-bold text-white">Próximos Eventos</h3>
        </div>

        {upcomingEvents.length === 0 ? (
          <p className="text-sm text-slate-400">
            Nenhum evento futuro cadastrado para este período.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {upcomingEvents.map((ev) => (
              <article
                key={ev.id}
                className="rounded-xl border border-slate-800 bg-slate-800/40 p-5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-emerald-400">
                    {ev.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                    {formatDatePTBR(ev.startTime)} •{" "}
                    {formatTimePtBr(ev.startTime)} - {formatTimePtBr(ev.endTime)}
                  </span>
                </div>

                <h4 className="mt-2 text-lg font-semibold text-white">
                  {ev.title}
                </h4>
                <p className="mt-1 text-sm text-slate-300">{ev.description}</p>
                <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-400">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{ev.location}</span>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="mb-5 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-slate-400" />
          <h3 className="text-xl font-bold text-slate-200">
            Eventos Anteriores (O que já passou)
          </h3>
        </div>

        {pastEvents.length === 0 ? (
          <p className="text-sm text-slate-400">
            Não há eventos anteriores registrados no momento.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {pastEvents.map((ev) => (
              <article
                key={ev.id}
                className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-5 opacity-85"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-full bg-slate-800 px-2.5 py-0.5 font-medium text-slate-300">
                    Concluído • {ev.category}
                  </span>
                  <span className="text-slate-400">
                    {formatDatePTBR(ev.startTime)} •{" "}
                    {formatTimePtBr(ev.startTime)} - {formatTimePtBr(ev.endTime)}
                  </span>
                </div>

                <h4 className="mt-2 text-base font-semibold text-slate-200">
                  {ev.title}
                </h4>
                <p className="mt-1 text-sm text-slate-400">{ev.description}</p>
                <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-500">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{ev.location}</span>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}