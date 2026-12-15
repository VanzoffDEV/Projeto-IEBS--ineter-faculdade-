import { useState } from "react";
import { Navbar, type PageKey } from "./components/NavBar";
import { Main } from "./components/Main";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { AgendaPage } from "./pages/AgendaPage";
import { CultosPage } from "./pages/CultosPage";
import { LeituraPage } from "./pages/LeituraPage";
import { LoginPage } from "./pages/LoginPage";
import { AdminPage } from "./pages/AdminPage";
import { authStorage } from "./services/api";

const PAGE_META: Record<
  PageKey,
  { title: string; subtitle: string; badge: string }
> = {
  home: {
    title: "Início",
    subtitle: "Visão geral do portal e acesso rápido às seções do projeto.",
    badge: "Público",
  },
  agenda: {
    title: "Agenda",
    subtitle: "Datas, eventos e programações previstas.",
    badge: "Público",
  },
  cultos: {
    title: "Cultos",
    subtitle: "Horários, transmissões e encontros.",
    badge: "Público",
  },
  leitura: {
    title: "Leitura",
    subtitle: "Estudos, materiais e publicações.",
    badge: "Público",
  },
  login: {
    title: "Login",
    subtitle: "Acesso restrito para gerenciamento do sistema.",
    badge: "Acesso",
  },
  admin: {
    title: "Painel Admin",
    subtitle: "Gerenciamento de cultos, agenda e conteúdos do portal.",
    badge: "API Admin",
  },
};

export function App() {
  const [activePage, setActivePage] = useState<PageKey>("home");

  function handleSelectPage(page: PageKey) {
    // Bloqueia acesso direto ao painel admin se não houver token salvo
    if (page === "admin" && !authStorage.getToken()) {
      setActivePage("login");
      return;
    }

    // Se já estiver logado e clicar em login, vai direto para o painel
    if (page === "login" && authStorage.getToken()) {
      setActivePage("admin");
      return;
    }

    setActivePage(page);
  }

  const isAuthenticated = Boolean(authStorage.getToken());
  const resolvedPage: PageKey =
    activePage === "admin" && !isAuthenticated ? "login" : activePage;

  const currentMeta = PAGE_META[resolvedPage];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar activePage={resolvedPage} onSelectPage={handleSelectPage} />

      <Main
        title={currentMeta.title}
        subtitle={currentMeta.subtitle}
        badge={currentMeta.badge}
      >
        {resolvedPage === "home" ? (
          <HomePage onNavigate={handleSelectPage} />
        ) : resolvedPage === "agenda" ? (
          <AgendaPage />
        ) : resolvedPage === "cultos" ? (
          <CultosPage />
        ) : resolvedPage === "leitura" ? (
          <LeituraPage onNavigate={handleSelectPage} />
        ) : resolvedPage === "login" ? (
          <LoginPage onLoginSuccess={() => setActivePage("admin")} />
        ) : (
          <AdminPage onLogout={() => setActivePage("login")} />
        )}
      </Main>

      <Footer onSelectPage={handleSelectPage} />
    </div>
  );
}

export default App;