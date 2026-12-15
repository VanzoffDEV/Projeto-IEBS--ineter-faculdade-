# Portal IEBS — Plataforma Full-Stack (ADS)

Aplicação web full-stack desenvolvida a partir de um projeto de extensão acadêmica do curso de **Análise e Desenvolvimento de Sistemas (ADS)**, evoluída de um protótipo estático para uma arquitetura moderna e modular com **React**, **TypeScript**, **Tailwind CSS**, **Node.js**, **Express** e **MongoDB Atlas**.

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

### Back-End (`IEBS_back_end`)
- **Node.js** & **Express 5**
- **TypeScript**
- **MongoDB Atlas** & **Mongoose**
- **JWT (JSON Web Token)** & **dotenv**
- **Thunder Client** (validação e testes dos endpoints da API)

---

## ✨ Funcionalidades e Módulos

- **Início (`Home`)** — Apresentação institucional do portal e navegação rápida entre seções.
- **Cultos** — Exibição de dias, horários, formatos (Presencial, Online, Híbrido) e localização.
- **Agenda / Eventos** — Programação e eventos previstos da comunidade.
- **Leitura** — Área dedicada a estudos, materiais e leituras bíblicas.
- **Autenticação (`Login`)** — Acesso restrito para administradores com armazenamento e validação de token JWT.
- **Painel Administrativo (`Admin`)** — Gerenciamento de conteúdos integrado ao back-end (cadastro, listagem e exclusão de cultos com persistência no MongoDB Atlas).

---

## 💻 Como Executar Localmente

### 1. Clonar o repositório

```bash
git clone [https://github.com/VanzoffDEV/Projeto-IEBS--ineter-faculdade-.git](https://github.com/VanzoffDEV/Projeto-IEBS--ineter-faculdade-.git)
cd Projeto-IEBS--ineter-faculdade-
```

### 2. Configurar e rodar o Back-End (`IEBS_back_end`)

```bash
cd IEBS_back_end
npm install
```

##  Crie um arquivo .env na raiz de IEBS_back_end/ com as suas variáveis de ambiente (exemplo):
```bash
 PORT=3333
 MONGO_URI=sua_string_de_conexao_mongodb_atlas
 JWT_SECRET=sua_chave_secreta_jwt
```
## Inicie o servidor:
 ```bash
   npm run dev
 ```

###  3. Configurar e rodar o Front-End (IEBS_front_end)

  ## Em outro terminal, a partir da raiz do projeto:
```bash
   cd IEBS_front_end
   npm install
   npm run dev
   Acesse no navegador o endereço exibido pelo Vite (geralmente http://localhost:5173).
   ```

### 🚀 Próximas Evoluções

-**Consumo dinâmico da API pública na página de Cultos (GET /api/cultos).**

-**.Expansão do CRUD administrativo para os módulos de Agenda e Leitura.**

-**.Deploy em produção do front-end e back-end.**

 Desenvolvido por Abelardo Vanzoff -**· [LinkedIn](https://www.linkedin.com/in/abelardo-vanzoff-9042b3196/)** -**·[GitHub]()** -**·[Portfólio](https://vanzoffdev.vercel.app/)**
