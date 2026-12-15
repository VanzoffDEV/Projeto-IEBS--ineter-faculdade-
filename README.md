🚀 Portal IEBS — Plataforma Full-Stack

Aplicação web full-stack desenvolvida como parte de um projeto de extensão acadêmica do curso de Análise e Desenvolvimento de Sistemas (ADS).

O projeto evoluiu de um protótipo estático para uma aplicação web moderna, modular e escalável, utilizando tecnologias como React, TypeScript, Tailwind CSS, Node.js, Express e MongoDB Atlas.

O objetivo da plataforma é centralizar informações, conteúdos e atividades da comunidade IEBS, oferecendo uma interface intuitiva para os visitantes e um painel administrativo para gerenciamento de conteúdo.

📂 Estrutura do Repositório
text
Projeto-IEBS/
│
├── IEBS_front_end/       # Aplicação Front-End
│
├── IEBS_back_end/        # API RESTful
│
├── Version1/             # Versão inicial do projeto
│
└── Docs/                 # Documentação técnica

Descrição dos diretórios
IEBS_front_end/ — Interface desenvolvida com React, Vite, TypeScript, Tailwind CSS e Axios. Contém páginas públicas, autenticação e painel administrativo.
IEBS_back_end/ — API RESTful desenvolvida com Node.js, Express 5, TypeScript e Mongoose, responsável pela comunicação com o banco de dados e autenticação JWT.
Version1/ — Primeira versão acadêmica do projeto, desenvolvida com HTML5, CSS3 e JavaScript puro, mantida como registro da evolução da aplicação.
Docs/ — Documentação técnica, modelagem e anotações de apoio ao desenvolvimento.
🛠️ Tecnologias Utilizadas
Front-End
React — Biblioteca para construção de interfaces.
Vite — Ferramenta de desenvolvimento e build.
TypeScript — Tipagem estática e maior segurança no desenvolvimento.
Tailwind CSS — Estilização responsiva e utilitária.
Axios — Comunicação HTTP com a API, utilizando interceptors para envio automático do token JWT.
Back-End
Node.js — Ambiente de execução JavaScript.
Express 5 — Framework para construção da API REST.
TypeScript — Tipagem estática no servidor.
MongoDB Atlas — Banco de dados NoSQL em nuvem.
Mongoose — Modelagem e interação com o MongoDB.
JWT (JSON Web Token) — Autenticação e proteção de rotas administrativas.
dotenv — Gerenciamento de variáveis de ambiente.
Thunder Client — Testes e validação dos endpoints da API.
✨ Funcionalidades
🌐 Área Pública
Home: Página inicial com apresentação institucional e navegação entre as seções do portal.
Cultos: Exibição dos dias, horários, formatos (presencial, online e híbrido) e localização dos cultos.
Agenda / Eventos: Apresentação da programação e dos próximos eventos da comunidade.
Leitura: Espaço dedicado a estudos, materiais e leituras bíblicas.
🔐 Autenticação e Administração
Login administrativo: Acesso restrito por autenticação JWT.
Proteção de rotas: Validação de token para acesso aos recursos administrativos.
Painel Administrativo: Interface para gerenciamento de conteúdos.
Gerenciamento de Cultos: Cadastro, listagem e exclusão de cultos, com persistência dos dados no MongoDB Atlas.
⚙️ Como Executar o Projeto Localmente
Pré-requisitos

Antes de iniciar, certifique-se de possuir:

Node.js instalado.
Git instalado.
Uma conta no MongoDB Atlas.
Um gerenciador de pacotes, como npm.
1. Clonar o repositório
bash
git clone https://github.com/VanzoffDEV/Projeto-IEBS--ineter-faculdade-.git

cd Projeto-IEBS--ineter-faculdade-

2. Configurar e executar o Back-End

Acesse o diretório do servidor:

bash
cd IEBS_back_end


Instale as dependências:

bash
npm install


Crie um arquivo .env na raiz do diretório IEBS_back_end/ e configure as variáveis de ambiente:

env
PORT=3333
MONGO_URI=sua_string_de_conexao_mongodb_atlas
JWT_SECRET=sua_chave_secreta_jwt


Importante: Substitua os valores de exemplo pelas suas próprias credenciais. Não compartilhe ou versione o arquivo .env.

Inicie o servidor em ambiente de desenvolvimento:

bash
npm run dev

3. Configurar e executar o Front-End

Abra outro terminal e retorne à raiz do projeto.

Acesse o diretório do Front-End:

bash
cd IEBS_front_end


Instale as dependências:

bash
npm install


Inicie a aplicação:

bash
npm run dev

4. Acessar a aplicação

Após iniciar o Vite, acesse no navegador o endereço disponibilizado no terminal.

Geralmente:

text
http://localhost:5173

🔌 API e Autenticação

O Back-End disponibiliza endpoints REST para comunicação entre o Front-End e o banco de dados.

Entre os recursos implementados estão:

POST /api/auth/login — Autenticação de administradores.
Rotas administrativas protegidas por JWT.
Operações de cadastro, listagem e exclusão de cultos.

A autenticação utiliza tokens JWT enviados no cabeçalho HTTP:

http
Authorization: Bearer SEU_TOKEN_JWT

🚧 Próximas Evoluções

O projeto continua em desenvolvimento e possui as seguintes melhorias planejadas:

Implementar o consumo dinâmico da API pública na página de Cultos (GET /api/cultos).
Expandir as operações CRUD administrativas para o módulo de Agenda.
Expandir as operações CRUD administrativas para o módulo de Leitura.
Melhorar a validação e o tratamento de erros da aplicação.
Realizar o deploy do Front-End e Back-End em ambiente de produção.
👨‍💻 Desenvolvedor

Abelardo Vanzoff

Estudante de Análise e Desenvolvimento de Sistemas (ADS) e desenvolvedor interessado em desenvolvimento Full-Stack, criação de aplicações web e soluções tecnológicas.

GitHub: VanzoffDEV
LinkedIn: Meu perfil no LinkedIn
Portfólio: Meu portfólio

<p align="center">
Desenvolvido com dedicação e tecnologia ❤️
</p>
