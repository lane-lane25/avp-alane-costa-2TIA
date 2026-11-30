# Biblioteca

Aplicação acadêmica de gerenciamento de livros, desenvolvida com Node.js, Express, Prisma, MariaDB e React.

## Estrutura atual

```
avp-alane-costa-2TIA/
├── frontend/                 # Interface React + Vite
│   ├── src/
│   │   ├── components/       # Formulário de acesso e gerenciamento de livros
│   │   ├── api.js            # Comunicação com a API
│   │   ├── App.jsx           # Componente principal
│   │   └── main.jsx          # Inicialização do React
│   ├── .env.example
│   └── package.json
├── prisma/                   # Schema e migrations do banco
├── src/
│   ├── config/               # Prisma e Swagger
│   ├── controllers/          # Regras das requisições
│   ├── middlewares/          # Verificação do token fixo
│   ├── models/               # Operações com Prisma
│   └── routes/               # Endpoints da API
├── server.js                 # Inicialização do backend
├── package.json
└── prisma7.config.ts
```

> Neste momento, o backend permanece na raiz do repositório e o frontend está separado na pasta `frontend`. Isso evita mover os arquivos do backend durante a preparação da avaliação.

## Requisitos

- Node.js instalado.
- XAMPP instalado e com o serviço MySQL/MariaDB iniciado.
- Um banco de dados chamado `biblioteca`.

## Configurar o backend

Na raiz do projeto, crie o arquivo local `.env` copiando o exemplo:

```powershell
Copy-Item .env.example .env
```

Edite o arquivo `.env` com os dados da instalação local do XAMPP. Exemplo para uma instalação local com usuário `root` sem senha:

```env
DATABASE_URL="mysql://root:@127.0.0.1:3306/biblioteca"
TOKEN_SECRETO="biblioteca-token-local"
```

Crie o banco `biblioteca` pelo phpMyAdmin e, na raiz do projeto, execute:

```powershell
npm.cmd install
npx.cmd prisma generate
npx.cmd prisma migrate deploy
npm.cmd run dev
```

Backend: http://localhost:3000  
Swagger: http://localhost:3000/api-docs

## Configurar o frontend

Abra um segundo terminal do VS Code e execute:

```powershell
cd frontend
Copy-Item .env.example .env
npm.cmd install
npm.cmd run dev
```

Frontend: http://localhost:5173

Para parar qualquer servidor, pressione `Ctrl + C` no terminal correspondente.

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

## Como funciona a interface

- `AuthForm.jsx`: alterna entre cadastro e login.
- `BooksManager.jsx`: controla o formulário, a listagem, a edição e a exclusão de livros.
- `api.js`: envia as requisições HTTP para o backend.
- `App.jsx`: controla a sessão e apresenta a tela da biblioteca.

O frontend usa `useState` para controlar formulários, mensagens, carregamento e livros exibidos. Usa `useEffect` para consultar os livros quando o painel é aberto ou atualizado.

## Observação sobre a autenticação desta versão

Esta versão acompanha o estágio didático atual do projeto: após validar o e-mail e a senha com bcrypt, a API devolve o valor de `TOKEN_SECRETO` configurado no backend. O middleware compara esse valor com o cabeçalho `Authorization: Bearer ...`.

**Esse token fixo não é um JWT e não deve ser usado como autenticação de aplicações reais.** Ele foi mantido apenas para acompanhar o mecanismo simplificado usado nas aulas. A implementação de JWT fica fora desta versão.

## Segurança e arquivos locais

- Não publique o arquivo `.env`.
- O arquivo `.env.example` contém apenas valores ilustrativos.
- Não compartilhe senhas ou tokens em capturas de tela.
