import { useState } from "react";

export default function AuthForm({ feedback, onLogin, onRegister }) {
  const [modo, setModo] = useState("login");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  async function enviar(event) {
    event.preventDefault();
    setErro("");
    setMensagem("");
    setCarregando(true);

    try {
      if (modo === "login") {
        await onLogin({ email: email.trim(), senha });
      } else {
        await onRegister({ nome: nome.trim(), email: email.trim(), senha });
        setModo("login");
        setSenha("");
        setMensagem("Cadastro realizado! Entre com seu e-mail e senha.");
      }
    } catch (error) {
      setErro(error.message || "Não foi possível concluir a operação.");
    } finally {
      setCarregando(false);
    }
  }

  function trocarModo(novoModo) {
    setModo(novoModo);
    setErro("");
    setMensagem("");
  }

  return (
    <main className="auth-page">
      <section className="auth-layout">
        <aside className="auth-intro">
          <a className="brand brand-light" href="/">
            <span className="brand-symbol">B</span>
            <span className="brand-copy">
              <strong>Biblioteca</strong>
              <small>Seu espaço de leitura</small>
            </span>
          </a>

          <div className="intro-message">
            <span className="eyebrow">UM MUNDO DE HISTÓRIAS</span>
            <h1>Livros guardam mundos inteiros.</h1>
            <p>Cuide do seu acervo em um só lugar. Cadastre, consulte e mantenha seus livros organizados.</p>
          </div>

          <div className="book-stack" aria-hidden="true">
            <span className="book book-one"></span>
            <span className="book book-two"></span>
            <span className="book book-three"></span>
          </div>
          <span className="intro-caption">LEIA · DESCUBRA · RELEMBRE</span>
        </aside>

        <section className="auth-card">
          <div className="auth-heading">
            <span className="eyebrow">BEM-VINDA(O)</span>
            <h2>{modo === "login" ? "Acesse sua biblioteca" : "Crie sua conta"}</h2>
            <p>{modo === "login" ? "Entre para continuar organizando seu acervo." : "Preencha os dados para começar."}</p>
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Acesso à biblioteca">
            <button
              type="button"
              role="tab"
              aria-selected={modo === "login"}
              className={modo === "login" ? "auth-tab active" : "auth-tab"}
              onClick={() => trocarModo("login")}
            >
              Entrar
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={modo === "cadastro"}
              className={modo === "cadastro" ? "auth-tab active" : "auth-tab"}
              onClick={() => trocarModo("cadastro")}
            >
              Criar conta
            </button>
          </div>

          <form className="form-stack" onSubmit={enviar}>
            {modo === "cadastro" && (
              <label className="field">
                <span>Nome</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  placeholder="Seu nome"
                  required
                />
              </label>
            )}

            <label className="field">
              <span>E-mail</span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="seuemail@exemplo.com"
                required
              />
            </label>

            <label className="field">
              <span>Senha</span>
              <input
                type="password"
                autoComplete={modo === "login" ? "current-password" : "new-password"}
                value={senha}
                onChange={(event) => setSenha(event.target.value)}
                placeholder="Digite sua senha"
                required
              />
            </label>

            <button className="button button-primary button-wide" disabled={carregando}>
              {carregando ? "Aguarde..." : modo === "login" ? "Entrar na biblioteca" : "Cadastrar"}
            </button>
          </form>

          {feedback && <p className="notice notice-info" role="status">{feedback}</p>}
          {mensagem && <p className="notice notice-success" role="status">{mensagem}</p>}
          {erro && <p className="notice notice-error" role="alert">{erro}</p>}

          <p className="auth-note">Seus livros ficam salvos no banco de dados.</p>
        </section>
      </section>
    </main>
  );
}
