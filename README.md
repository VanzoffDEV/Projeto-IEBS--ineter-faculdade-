# Portal IEBS — Plataforma Full-Stack (ADS)

Aplicação web full-stack desenvolvida a partir de um projeto de extensão acadêmica do curso de **Análise e Desenvolvimento de Sistemas (ADS)**, evoluída de um protótipo estático para uma arquitetura moderna, modular e publicada em produção com **React**, **TypeScript**, **Tailwind CSS**, **Node.js**, **Express** e **MongoDB Atlas**.

---

## 🌐 Links em Produção

- **Front-End (Vercel):** [https://portal-iebs.vercel.app](https://portal-iebs.vercel.app)
- **Back-End / API (Render):** [https://iebs-backend.onrender.com](https://iebs-backend.onrender.com)

---

## 📌 Estrutura do Repositório

- **`IEBS_front_end/`** — Interface web desenvolvida com React, Vite, TypeScript, Tailwind CSS e Axios, incluindo páginas públicas, autenticação e painel administrativo.
- **`IEBS_back_end/`** — API RESTful construída com Node.js, Express 5, TypeScript, Mongoose e autenticação via JWT (`POST /api/auth/login` e rotas administrativas protegidas).
- **`Version1/`** — Primeira versão acadêmica do projeto desenvolvida originalmente com HTML5, CSS3 e JavaScript puro (mantida como histórico de evolução).
- **`Docs/`** — Documentação técnica, modelagem e anotações de apoio do projeto.

---

## 🛠️ Tecnologias Utilizadas

### Front-End (`IEBS_front_end`)
- **React** & **Vite**
- **TypeScript**
- **Tailwind CSS**
- **Axios** (com *interceptors* para envio automático de token Bearer JWT)
- **Lucide React** (ícones)

### Back-End (`IEBS_back_end`)
- **Node.js** & **Express 5**
- **TypeScript**
- **MongoDB Atlas** & **Mongoose**
- **JWT (JSON Web Token)** & **dotenv**
- **Thunder Client** (validação e testes dos endpoints da API)

---

## ✨ Funcionalidades e Módulos

- **Início (`Home`)** — Apresentação institucional do portal e navegação rápida entre seções.
- **Cultos** — Listagem dinâmica consumida direto da API (`GET /api/cultos`), com dias, horários, filtros por formato (`Todos`, `Presencial e Online`, `Presencial`), localização e link de transmissão.
- **Agenda / Eventos** — Programação e eventos previstos da comunidade.
- **Leitura** — Área dedicada a estudos, materiais e leituras bíblicas.
- **Autenticação (`Login`)** — Acesso restrito para administradores com armazenamento, validação de token JWT e sincronização segura da senha administrativa via variável de ambiente na inicialização do servidor.
- **Painel Administrativo (`Admin`)** — Gerenciamento de conteúdos integrado ao back-end (cadastro, listagem e exclusão de cultos com persistência no MongoDB Atlas e atualização em tempo real no portal público).

---

## 💻 Como Executar Localmente

### 1. Clonar o repositório

```bash
git clone [https://github.com/VanzoffDEV/Projeto-IEBS--ineter-faculdade-.git](https://github.com/VanzoffDEV/Projeto-IEBS--ineter-faculdade-.git)
cd Projeto-IEBS--ineter-faculdade-
```

### 2. Configurar e rodar o Back-End (IEBS_back_end)

```bash
   cd IEBS_back_end
   npm install
```
**Crie um arquivo .env na raiz de IEBS_back_end/ com as suas variáveis de ambiente (exemplo):**

```bash
  PORT=3333
  MONGO_URI=sua_string_de_conexao_mongodb_atlas
  TOKEN_SECRET=sua_chave_secreta_jwt
  ADMIN_EMAIL=admin@iebs.com.br
  ADMIN_PASSWORD=sua_senha_admin_forte
```

**Inicie o servidor:**

 ```bash
  npm run dev
```

### 3. Configurar e rodar o Front-End (IEBS_front_end)
   **Em outro terminal, a partir da raiz do projeto:**

   ```bash
   cd IEBS_front_end
   npm install
   ```

**Crie um arquivo .env na raiz de IEBS_front_end/ apontando para a API local (ou produção):**

 ```bash
   VITE_API_URL=http://localhost:3333/api
 ```

**Inicie o front-end:**

 ```bash
   npm run dev
 ```
**Acesse no navegador o endereço exibido pelo Vite (geralmente http://localhost:5173).**


### 🚀 Status e Próximas Evoluções

  **.[x] Consumo dinâmico da API pública na página de Cultos (GET /api/cultos).** 

  **.[x] Deploy em produção do front-end (Vercel) e back-end (Render) conectados ao MongoDB Atlas.**

 .**.[x] Rotação de credenciais e sincronização automática da ADMIN_PASSWORD no startup.**

  **.[ ] Expansão do CRUD administrativo para os módulos de Agenda e Leitura.**

  **.[ ] Restrição de CORS para aceitar requisições apenas do domínio oficial de produção (https://portal-iebs.vercel.app).**


   **-.Desenvolvido por Abelardo Vanzoff · [LinkedIn](https://www.linkedin.com/in/abelardo-vanzoff-9042b3196/) · [GitHub](https://github.com/VanzoffDEV) ·      [Portfólio](https://vanzoffdev.vercel.app/)**

