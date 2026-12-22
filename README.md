
<div align="center">

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:020617,100:2563eb&height=180&section=header&text=Portal%20IEBS&fontSize=42&fontColor=ffffff&fontAlignY=35"/>

# Portal IEBS — Plataforma Full Stack

**Tecnologia a serviço da comunidade**

Aplicação web desenvolvida como projeto de extensão acadêmica do curso de Análise e Desenvolvimento de Sistemas (ADS).

![Status](https://img.shields.io/badge/Status-Em%20evolução-2563eb?style=for-the-badge)
![Full Stack](https://img.shields.io/badge/Projeto-Full%20Stack-0f172a?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

<a href="https://portal-iebs.vercel.app/">
  <img src="https://img.shields.io/badge/Acessar%20aplicação-2563eb?style=for-the-badge&logo=vercel&logoColor=white"/>
</a>

</div>

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Problema, solução e resultado](#-problema-solução-e-resultado)
- [Evolução do projeto](#-evolução-do-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias](#-tecnologias)
- [Arquitetura](#-arquitetura)
- [Performance e qualidade](#-performance-e-qualidade)
- [Screenshots](#-screenshots)
- [Estrutura do repositório](#-estrutura-do-repositório)
- [Documentação da API](#-documentação-da-api)
- [Execução local](#-execução-local)
- [Segurança](#-segurança)
- [Roadmap](#-roadmap)
- [Autor](#-autor)

---

## 📖 Sobre o projeto

O Portal IEBS é uma aplicação web desenvolvida para a Igreja Evangélica Bom Samaritano, com o objetivo de facilitar o acesso da comunidade às informações, programações e conteúdos da instituição.

O projeto surgiu como uma atividade acadêmica de extensão do curso de Análise e Desenvolvimento de Sistemas e evoluiu de um site estático para uma aplicação Full Stack integrada a uma API REST, banco de dados em nuvem e painel administrativo.

A proposta é utilizar a tecnologia como ferramenta de inclusão digital e aproximação entre a comunidade e a instituição.

---

## 🎯 Problema, solução e resultado

### Problema

Membros e visitantes que não conseguem comparecer presencialmente à igreja precisam de um canal digital para consultar informações sobre cultos, eventos e conteúdos disponibilizados pela instituição.

Também existe a necessidade de centralizar o gerenciamento das informações publicadas.

### Solução

Desenvolvimento de uma plataforma web responsiva, composta por:

- Interface pública para consulta de conteúdos.
- API REST para comunicação entre as camadas.
- Banco de dados MongoDB Atlas.
- Autenticação administrativa utilizando JWT.
- Painel administrativo para gerenciamento de cultos.
- Hospedagem do front-end e back-end em nuvem.

### Resultado

A aplicação permite disponibilizar informações sobre cultos em uma interface pública integrada ao banco de dados, além de possibilitar o gerenciamento centralizado desses registros por administradores.

Na avaliação mobile do Google Lighthouse, a página inicial alcançou:

- 100/100 em desempenho.
- 100/100 em acessibilidade automatizada.
- Largest Contentful Paint de 0,9 segundos.
- Total Blocking Time de 0 ms.
- Cumulative Layout Shift de 0.

---

## 📈 Evolução do projeto

O Portal IEBS representa minha evolução acadêmica e técnica no desenvolvimento de software.

| Característica | Versão inicial | Versão atual |
|---|---|---|
| Front-end | HTML, CSS e JavaScript | React e TypeScript |
| Arquitetura | Site estático | Cliente-servidor |
| Estilização | CSS | Tailwind CSS |
| Back-end | Não implementado | Node.js e Express |
| Banco de dados | Não implementado | MongoDB Atlas |
| API REST | Não implementada | Integrada |
| Autenticação | Não implementada | JWT |
| Administração | Não implementada | Painel administrativo |

A versão original foi preservada na pasta `Version1/` como registro da evolução do projeto.

<div align="center">

### Primeira versão

<img src="./Docs/images/version1.png" width="85%" alt="Primeira versão do Portal IEBS"/>

### Versão atual

<img src="./Docs/images/home.png" width="85%" alt="Versão Full Stack atual do Portal IEBS"/>

</div>

---

## ✨ Funcionalidades

### Área pública

- Apresentação institucional.
- Consulta dinâmica dos cultos.
- Filtros por formato de culto.
- Visualização de dias e horários.
- Informações de localização.
- Links de transmissão online.
- Página de agenda e eventos.
- Área de leitura e estudos.
- Interface responsiva.

### Área administrativa

- Autenticação de administradores.
- Validação de token JWT.
- Acesso a rotas administrativas protegidas.
- Cadastro de cultos.
- Listagem de cultos.
- Exclusão de cultos.
- Persistência dos registros no MongoDB Atlas.

---

## 🛠 Tecnologias

### Front-end

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind"/>

| Tecnologia | Finalidade |
|---|---|
| React | Construção da interface |
| TypeScript | Tipagem estática |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS | Estilização e responsividade |
| Axios | Comunicação com a API REST |
| Lucide React | Biblioteca de ícones |

### Back-end

<img src="https://skillicons.dev/icons?i=nodejs,express,ts,mongodb"/>

| Tecnologia | Finalidade |
|---|---|
| Node.js | Ambiente de execução |
| Express 5 | Construção da API REST |
| TypeScript | Tipagem estática |
| MongoDB Atlas | Banco de dados em nuvem |
| Mongoose | Modelagem e persistência de dados |
| JWT | Autenticação |
| dotenv | Configuração de variáveis de ambiente |

### Ferramentas e infraestrutura

<img src="https://skillicons.dev/icons?i=git,github,vscode,vercel"/>

- Git e GitHub — versionamento.
- Thunder Client — testes manuais da API.
- Vercel — hospedagem do front-end.
- Render — hospedagem do back-end.
- MongoDB Atlas — hospedagem do banco de dados.
- Google Lighthouse — auditoria de qualidade web.

---

## 🏗 Arquitetura

A aplicação utiliza uma arquitetura cliente-servidor, com separação entre apresentação, processamento e persistência de dados.

```mermaid
flowchart TD
    U["Usuário / Administrador"]
    F["Front-end — Vercel<br/>React + TypeScript"]
    A["API REST — Render<br/>Node.js + Express 5"]
    J["Autenticação JWT"]
    M["Mongoose"]
    D[("MongoDB Atlas")]

    U <-->|HTTPS| F
    F <-->|REST / JSON| A
    A --> J
    A <--> M
    M <--> D
```

### Fluxo de comunicação

1. O usuário acessa a interface hospedada na Vercel.
2. O front-end realiza requisições HTTP utilizando Axios.
3. A API recebe e processa as requisições.
4. As operações administrativas exigem autenticação.
5. O Mongoose realiza a comunicação com o MongoDB.
6. A API retorna os dados ao front-end em formato JSON.

---

## 📊 Performance e qualidade

<div align="center">

![Performance](https://img.shields.io/badge/Performance-100%2F100-00c853?style=for-the-badge)
![Accessibility](https://img.shields.io/badge/Accessibility-100%2F100-00c853?style=for-the-badge)
![Best Practices](https://img.shields.io/badge/Best%20Practices-96%2F100-00c853?style=for-the-badge)
![SEO](https://img.shields.io/badge/SEO-91%2F100-00c853?style=for-the-badge)

</div>

A página inicial foi avaliada pelo Google PageSpeed Insights, utilizando o Lighthouse em ambiente mobile simulado.

### Pontuações

| Indicador | Resultado |
|---|---:|
| Desempenho | 100/100 |
| Acessibilidade | 100/100 |
| Boas práticas | 96/100 |
| SEO | 91/100 |

### Métricas de carregamento

| Métrica | Resultado |
|---|---:|
| First Contentful Paint (FCP) | 0,9 s |
| Largest Contentful Paint (LCP) | 0,9 s |
| Total Blocking Time (TBT) | 0 ms |
| Cumulative Layout Shift (CLS) | 0 |
| Speed Index | 1,1 s |

### Evidência da avaliação

<div align="center">

<img src="./Docs/images/pagespeed-mobile.png" width="85%" alt="Resultado da avaliação mobile do Google PageSpeed Insights"/>

</div>

**Data da avaliação:** 21/12/2026  
**Dispositivo:** Mobile emulado  
**Ferramenta:** Google PageSpeed Insights / Lighthouse  
**Versão do Lighthouse:** 13.9.0

[Consultar relatório original](https://pagespeed.web.dev/analysis/https-portal-iebs-vercel-app/d2vaqx28korzurivhjdtaz?form_factor=mobile)

> Os resultados representam uma auditoria automatizada em laboratório da página inicial. As pontuações podem variar conforme as condições do teste e não representam medições de usuários reais nem certificação completa de acessibilidade.

---

## 🖼 Screenshots

### Página inicial

<img src="./Docs/images/home.png" width="100%" alt="Página inicial do Portal IEBS"/>

### Consulta de cultos

<img src="./Docs/images/cultos.png" width="100%" alt="Página de consulta de cultos"/>

### Agenda de eventos

<img src="./Docs/images/agenda.png" width="100%" alt="Agenda de eventos"/>

### Autenticação

<img src="./Docs/images/login.png" width="100%" alt="Tela de login administrativo"/>

### Painel administrativo

<img src="./Docs/images/admin.png" width="100%" alt="Painel administrativo de gerenciamento de cultos"/>

---

## 📂 Estrutura do repositório

```text
Projeto-IEBS--ineter-faculdade-/
│
├── IEBS_front_end/    # Aplicação React
├── IEBS_back_end/     # API REST
├── Version1/         # Versão original
├── Docs/             # Documentação técnica
│   └── images/       # Evidências e screenshots
└── README.md
```

---

## 🔌 Documentação da API

### URL base

```text
https://iebs-backend.onrender.com/api
```

### Endpoints documentados

| Método | Endpoint | Descrição | Acesso |
|---|---|---|---|
| GET | /api/cultos | Consultar cultos | Público |
| POST | /api/auth/login | Autenticar administrador | Público |

O sistema também possui operações administrativas de cadastro, listagem e exclusão de cultos protegidas por autenticação JWT.

### Autenticação

As requisições para rotas protegidas devem incluir o token de acesso no cabeçalho HTTP:

```http
Authorization: Bearer SEU_TOKEN_JWT
```

### Testes da API

Os endpoints podem ser testados utilizando ferramentas como Thunder Client ou Postman.

Cenários recomendados para validação:

- Consulta pública de cultos.
- Autenticação com credenciais válidas.
- Rejeição de credenciais inválidas.
- Acesso a rotas protegidas sem token.
- Acesso com token válido.
- Cadastro e exclusão de registros.

---

## 💻 Execução local

### Pré-requisitos

- Node.js
- npm
- Git
- Conta e banco de dados MongoDB Atlas

### 1. Clonar o repositório

```bash
git clone https://github.com/VanzoffDEV/Projeto-IEBS--ineter-faculdade-.git
cd Projeto-IEBS--ineter-faculdade-
```

### 2. Configurar o back-end

```bash
cd IEBS_back_end
npm install
```

Crie um arquivo `.env` dentro da pasta `IEBS_back_end`:

```env
PORT=3333
MONGO_URI=sua_string_de_conexao
TOKEN_SECRET=sua_chave_secreta_jwt
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=sua_senha_forte
```

Substitua os valores de exemplo pelas suas próprias configurações.

Inicie o servidor:

```bash
npm run dev
```

### 3. Configurar o front-end

Em outro terminal, a partir da raiz do projeto:

```bash
cd IEBS_front_end
npm install
```

Crie um arquivo `.env` dentro da pasta `IEBS_front_end`:

```env
VITE_API_URL=http://localhost:3333/api
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse o endereço exibido pelo Vite, geralmente:

```text
http://localhost:5173
```

---

## 🔐 Segurança

O projeto utiliza:

- Autenticação baseada em JWT.
- Proteção de rotas administrativas.
- Variáveis de ambiente para configurações sensíveis.
- Envio do token por cabeçalho Authorization.
- Interceptors do Axios para envio do token.

Nunca publique arquivos `.env`, senhas, tokens ou credenciais do banco de dados no GitHub.

A restrição de CORS para os domínios autorizados permanece como melhoria planejada.

---

## 🌐 Deploy

| Serviço | Plataforma | Endereço |
|---|---|---|
| Front-end | Vercel | [Acessar portal](https://portal-iebs.vercel.app/) |
| Back-end | Render | [Acessar API](https://iebs-backend.onrender.com/) |
| Banco de dados | MongoDB Atlas | Acesso restrito |

---

## 🚀 Roadmap

### Implementado

- [x] Migração para React e TypeScript.
- [x] Desenvolvimento da API REST.
- [x] Integração com MongoDB Atlas.
- [x] Autenticação JWT.
- [x] Consulta dinâmica de cultos.
- [x] Painel administrativo de cultos.
- [x] Deploy em nuvem.
- [x] Avaliação de desempenho mobile.

### Próximas evoluções

- [ ] Expandir o CRUD administrativo de cultos.
- [ ] Implementar CRUD administrativo da agenda.
- [ ] Implementar CRUD administrativo de leitura.
- [ ] Restringir CORS aos domínios autorizados.
- [ ] Implementar testes automatizados.
- [ ] Documentar a API com Swagger/OpenAPI.
- [ ] Investigar melhorias de SEO e boas práticas.
- [ ] Realizar auditoria de desempenho desktop.
- [ ] Realizar testes manuais de acessibilidade.
- [ ] Configurar pipeline de CI/CD para validações.

---

## 👨‍💻 Autor

<div align="center">

### Abelardo Vanzoff

**Desenvolvedor Full Stack | Estudante de ADS**

Projeto desenvolvido com o propósito de aplicar conhecimentos acadêmicos em uma solução voltada às necessidades da comunidade.

<a href="https://github.com/VanzoffDEV">
  <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white"/>
</a>
<a href="https://www.linkedin.com/in/abelardo-vanzoff-9042b3196/">
  <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white"/>
</a>
<a href="https://vanzoffdev.vercel.app/">
  <img src="https://img.shields.io/badge/Portfólio-2563eb?style=for-the-badge&logo=vercel&logoColor=white"/>
</a>

</div>

<img width="100%" src="https://capsule-render.vercel.app/api?type=waving&color=0:2563eb,100:020617&height=110&section=footer"/>
