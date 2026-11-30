# Biblioteca

Aplicação acadêmica de gerenciamento de livros, desenvolvida com Node.js, Express, Prisma, MariaDB e React.

## Estrutura do projeto

```
avp-alane-costa-2TIA/
├── backend/
│   ├── prisma/                 # Schema e migrations
│   ├── src/
│   │   ├── config/             # Prisma e Swagger
│   │   ├── controllers/        # Regras das requisições
│   │   ├── middlewares/        # Verificação do token
│   │   ├── models/             # Operações com Prisma
│   │   └── routes/             # Rotas da API
│   ├── .env.example
│   ├── package.json
│   ├── prisma7.config.ts
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/         # Login, cadastro e gerenciamento de livros
│   │   ├── api.js              # Comunicação com a API
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

## Tecnologias

**Backend:** Node.js, Express, Prisma ORM, MariaDB (XAMPP), bcrypt e Swagger.

**Frontend:** React e Vite.

## Requisitos

- Node.js instalado.
- XAMPP instalado, com o serviço MySQL/MariaDB iniciado.
- Um banco de dados chamado `biblioteca`, criado pelo phpMyAdmin.

## Configurar e executar o backend

Abra um terminal na raiz do repositório e entre na pasta do backend:

```powershell
cd backend
Copy-Item .env.example .env
```

Edite o arquivo `.env` com os dados da instalação local do XAMPP. Exemplo para uma instalação local com usuário `root` sem senha:

```env
DATABASE_URL="mysql://root:@127.0.0.1:3306/biblioteca"
TOKEN_SECRETO="biblioteca-token-local"
```

Instale as dependências, gere o Prisma Client, aplique as migrations e inicie a API:

```powershell
npm.cmd install
npx.cmd prisma generate
npx.cmd prisma migrate deploy
npm.cmd run dev
```

Backend: http://localhost:3000  
Swagger: http://localhost:3000/api-docs

Mantenha esse terminal aberto enquanto usa a aplicação.

## Configurar e executar o frontend

Abra um segundo terminal na raiz do repositório:

```powershell
cd frontend
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

Frontend: http://localhost:5173

## Rotas da API

| Método | Rota | Descrição |
|---|---|---|
| POST | `/usuarios` | Cadastrar usuário |
| POST | `/usuarios/login` | Fazer login |
| GET | `/livros` | Listar livros |
| GET | `/livros/:id` | Buscar um livro |
| POST | `/livros` | Cadastrar livro |
| PATCH | `/livros/:id` | Atualizar parcialmente um livro |
| DELETE | `/livros/:id` | Excluir livro |

## Como a interface funciona

- `AuthForm.jsx`: alterna entre cadastro e login.
- `BooksManager.jsx`: controla formulário, listagem, edição e exclusão dos livros.
- `api.js`: envia requisições HTTP para o backend.
- `App.jsx`: controla a sessão e apresenta o painel da biblioteca.

O frontend utiliza `useState` para controlar formulários, mensagens, carregamento e livros exibidos. Utiliza `useEffect` para buscar os livros quando o painel é aberto ou atualizado.

## Observação sobre a autenticação

Esta versão acompanha o estágio didático atual do projeto: após validar e-mail e senha com bcrypt, a API devolve o valor de `TOKEN_SECRETO` configurado no backend. O middleware compara esse valor com o cabeçalho `Authorization: Bearer ...`.

**Esse token fixo não é um JWT e não deve ser usado como autenticação de aplicações reais.** Ele foi mantido para acompanhar o mecanismo simplificado trabalhado nas aulas. A implementação de JWT permanece fora desta versão.

## Segurança

- Não publique os arquivos `.env`.
- Os arquivos `.env.example` contêm valores ilustrativos.
- Não compartilhe senhas ou tokens em capturas de tela.
