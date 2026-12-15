import { useState } from "react";
import {
  Calendar,
  Church,
  BookOpen,
  Home,
  LogIn,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

export type PageKey = "home" | "agenda" | "cultos" | "leitura" | "login" | "admin";

interface NavItem {
  key: PageKey;
  label: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { key: "home", label: "Início", icon: Home },
  { key: "agenda", label: "Agenda", icon: Calendar },
  { key: "cultos", label: "Cultos", icon: Church },
  { key: "leitura", label: "Leitura", icon: BookOpen },
  { key: "login", label: "Login", icon: LogIn },
  { key: "admin", label: "Admin", icon: ShieldCheck },
];

interface NavbarProps {
  activePage: PageKey;
  onSelectPage: (page: PageKey) => void;
}

export function Navbar({ activePage, onSelectPage }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (page: PageKey) => {
    onSelectPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button
          type="button"
          onClick={() => handleNavigate("home")}
          className="flex items-center gap-3 text-left"
        >
          <img
            src="/imagesIEBS/logoceto.png"
            alt="Logo IEBS"
            className="h-9 w-9 rounded-lg border border-slate-700 object-cover"
          />
          <div>
            <span className="block text-sm font-semibold tracking-wide text-white">
              Igreja IEBS
            </span>
            <span className="block text-xs text-slate-400">
              Portal e Gestão
            </span>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1" aria-label="Navegação principal">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const isActive = activePage === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNavigate(key)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Abrir ou fechar menu"
          aria-expanded={mobileMenuOpen}
          className="md:hidden rounded-lg p-2 text-slate-300 hover:bg-slate-800 hover:text-white"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-3 space-y-1"
          aria-label="Navegação mobile"
        >
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const isActive = activePage === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleNavigate(key)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}