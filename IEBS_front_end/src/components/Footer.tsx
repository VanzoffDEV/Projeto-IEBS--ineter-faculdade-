import type { PageKey } from "./NavBar";

interface FooterProps {
  onSelectPage?: (page: PageKey) => void;
}

export function Footer({ onSelectPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-900/50 py-6 text-xs text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <p>
          Projeto IEBS ({currentYear}) — Front-End em React, TypeScript e Tailwind CSS
        </p>

        {onSelectPage && (
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectPage("agenda")}
              className="hover:text-white transition"
            >
              Agenda
            </button>
            <button
              type="button"
              onClick={() => onSelectPage("cultos")}
              className="hover:text-white transition"
            >
              Cultos
            </button>
            <button
              type="button"
              onClick={() => onSelectPage("leitura")}
              className="hover:text-white transition"
            >
              Leitura
            </button>
            <button
              type="button"
              onClick={() => onSelectPage("admin")}
              className="hover:text-white transition"
            >
              Admin
            </button>
          </div>
        )}
      </div>
    </footer>
  );
}