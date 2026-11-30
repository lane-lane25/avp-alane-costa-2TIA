import { useState } from "react";
import AuthForm from "./components/AuthForm.jsx";
import BooksManager from "./components/BooksManager.jsx";
import "./App.css";

function lerSessao() {
  const token = sessionStorage.getItem("biblioteca-token");
  const usuarioSalvo = sessionStorage.getItem("biblioteca-usuario");

  if (!token || !usuarioSalvo) return null;

  try {
    return { token, usuario: JSON.parse(usuarioSalvo) };
  } catch {
    sessionStorage.removeItem("biblioteca-token");
    sessionStorage.removeItem("biblioteca-usuario");
    return null;
  }
}

export default function App() {
  const [sessao, setSessao] = useState(lerSessao);
  const [feedback, setFeedback] = useState("");

  async function entrar(credenciais) {
    const resposta = await (await import("./api.js")).fazerLogin(credenciais);

    if (!resposta.token) {
      throw new Error("O login foi aceito, mas a API não retornou o token de acesso.");
    }

    const novaSessao = {
      token: resposta.token,
      usuario: resposta.usuario
    };

    sessionStorage.setItem("biblioteca-token", novaSessao.token);
    sessionStorage.setItem("biblioteca-usuario", JSON.stringify(novaSessao.usuario));
    setSessao(novaSessao);
    setFeedback("");
  }

  async function cadastrar(dados) {
    const api = await import("./api.js");
    return api.cadastrarUsuario(dados);
  }

  function sair(mensagem = "Você saiu da sua conta.") {
    sessionStorage.removeItem("biblioteca-token");
    sessionStorage.removeItem("biblioteca-usuario");
    setSessao(null);
    setFeedback(mensagem);
  }

  if (!sessao) {
    return (
      <AuthForm
        feedback={feedback}
        onLogin={entrar}
        onRegister={cadastrar}
      />
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Biblioteca, início">
          <span className="brand-symbol">B</span>
          <span className="brand-copy">
            <strong>Biblioteca</strong>
            <small>Seu espaço de leitura</small>
          </span>
        </a>

        <div className="topbar-user">
          <span className="user-greeting">Olá, {sessao.usuario.nome}</span>
          <button className="button button-outline button-small" onClick={() => sair()}>
            Sair
          </button>
        </div>
      </header>

      <main className="dashboard">
        <section className="welcome-panel">
          <div>
            <span className="eyebrow">ACERVO PESSOAL</span>
            <h1>Encontre sua próxima história.</h1>
            <p>Organize seus livros, atualize seu acervo e acompanhe a disponibilidade.</p>
          </div>
          <div className="welcome-mark" aria-hidden="true">B</div>
        </section>

        <BooksManager
          token={sessao.token}
          onUnauthorized={() => sair("Sua sessão não está mais autorizada. Entre novamente.")}
        />

        <footer className="app-footer">
          Projeto acadêmico · Biblioteca
        </footer>
      </main>
    </div>
  );
}
