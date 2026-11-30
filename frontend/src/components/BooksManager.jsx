import { useEffect, useState } from "react";
import {
  atualizarLivro,
  cadastrarLivro,
  excluirLivro,
  listarLivros
} from "../api.js";

const livroVazio = {
  titulo: "",
  autor: "",
  anoPublicacao: "",
  genero: "",
  disponivel: true
};

export default function BooksManager({ token, onUnauthorized }) {
  const [livros, setLivros] = useState([]);
  const [formulario, setFormulario] = useState(livroVazio);
  const [idEdicao, setIdEdicao] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [atualizacao, setAtualizacao] = useState(0);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarLivros() {
      setCarregando(true);
      setErro("");

      try {
        const dados = await listarLivros(token);
        if (ativo) setLivros(dados);
      } catch (error) {
        if (!ativo) return;
        setErro(error.message);
        if (error.status === 401) onUnauthorized();
      } finally {
        if (ativo) setCarregando(false);
      }
    }

    carregarLivros();

    return () => {
      ativo = false;
    };
  }, [token, atualizacao, onUnauthorized]);

  function alterarCampo(campo, valor) {
    setFormulario((atual) => ({ ...atual, [campo]: valor }));
  }

  function recarregar() {
    setAtualizacao((valor) => valor + 1);
  }

  function editar(livro) {
    setIdEdicao(livro.id);
    setFormulario({
      titulo: livro.titulo,
      autor: livro.autor,
      anoPublicacao: String(livro.anoPublicacao),
      genero: livro.genero,
      disponivel: livro.disponivel
    });
    setErro("");
    setMensagem("");
    document.getElementById("form-livro")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function cancelarEdicao() {
    setIdEdicao(null);
    setFormulario(livroVazio);
    setErro("");
    setMensagem("");
  }

  async function enviar(event) {
    event.preventDefault();
    setErro("");
    setMensagem("");

    const ano = Number(formulario.anoPublicacao);
    if (!Number.isInteger(ano) || ano < 0) {
      setErro("Informe um ano de publicação válido.");
      return;
    }

    const dados = {
      titulo: formulario.titulo.trim(),
      autor: formulario.autor.trim(),
      anoPublicacao: ano,
      genero: formulario.genero.trim(),
      disponivel: formulario.disponivel
    };

    if (!dados.titulo || !dados.autor || !dados.genero) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    setSalvando(true);

    try {
      if (idEdicao === null) {
        await cadastrarLivro(token, dados);
        setMensagem("Livro cadastrado com sucesso.");
      } else {
        await atualizarLivro(token, idEdicao, dados);
        setMensagem("Livro atualizado com sucesso.");
      }

      setFormulario(livroVazio);
      setIdEdicao(null);
      recarregar();
    } catch (error) {
      setErro(error.message);
      if (error.status === 401) onUnauthorized();
    } finally {
      setSalvando(false);
    }
  }

  async function remover(livro) {
    const confirmar = window.confirm(`Deseja excluir "${livro.titulo}" do acervo?`);
    if (!confirmar) return;

    setErro("");
    setMensagem("");

    try {
      await excluirLivro(token, livro.id);
      if (idEdicao === livro.id) cancelarEdicao();
      setMensagem("Livro removido com sucesso.");
      recarregar();
    } catch (error) {
      setErro(error.message);
      if (error.status === 401) onUnauthorized();
    }
  }

  return (
    <>
      <section className="section-heading">
        <div>
          <span className="eyebrow">GERENCIAMENTO</span>
          <h2>Seu acervo</h2>
          <p>Adicione novos títulos e mantenha as informações atualizadas.</p>
        </div>
        <div className="book-count">
          <strong>{livros.length}</strong>
          <span>{livros.length === 1 ? "livro cadastrado" : "livros cadastrados"}</span>
        </div>
      </section>

      <div className="library-grid">
        <section className="panel book-form-panel" id="form-livro">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">{idEdicao === null ? "NOVO TÍTULO" : "ATUALIZAÇÃO"}</span>
              <h3>{idEdicao === null ? "Cadastrar livro" : "Editar livro"}</h3>
            </div>
            {idEdicao !== null && (
              <button className="text-button" type="button" onClick={cancelarEdicao}>
                Cancelar
              </button>
            )}
          </div>

          <form className="form-stack" onSubmit={enviar}>
            <label className="field">
              <span>Título</span>
              <input
                value={formulario.titulo}
                onChange={(event) => alterarCampo("titulo", event.target.value)}
                placeholder="Nome do livro"
                required
              />
            </label>

            <label className="field">
              <span>Autor</span>
              <input
                value={formulario.autor}
                onChange={(event) => alterarCampo("autor", event.target.value)}
                placeholder="Nome do autor"
                required
              />
            </label>

            <div className="field-row">
              <label className="field">
                <span>Ano de publicação</span>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={formulario.anoPublicacao}
                  onChange={(event) => alterarCampo("anoPublicacao", event.target.value)}
                  placeholder="Ex.: 1943"
                  required
                />
              </label>

              <label className="field">
                <span>Gênero</span>
                <input
                  value={formulario.genero}
                  onChange={(event) => alterarCampo("genero", event.target.value)}
                  placeholder="Ex.: Romance"
                  required
                />
              </label>
            </div>

            <label className="field">
              <span>Disponibilidade</span>
              <select
                value={String(formulario.disponivel)}
                onChange={(event) => alterarCampo("disponivel", event.target.value === "true")}
              >
                <option value="true">Disponível</option>
                <option value="false">Indisponível</option>
              </select>
            </label>

            <button className="button button-primary button-wide" disabled={salvando}>
              {salvando ? "Salvando..." : idEdicao === null ? "Adicionar ao acervo" : "Salvar alterações"}
            </button>
          </form>
        </section>

        <section className="panel collection-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">ESTANTE</span>
              <h3>Livros cadastrados</h3>
            </div>
            <button className="button button-outline button-small" type="button" onClick={recarregar} disabled={carregando}>
              Atualizar
            </button>
          </div>

          {carregando && <p className="empty-state">Carregando seu acervo...</p>}

          {!carregando && livros.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">⌑</span>
              <strong>Sua estante está vazia</strong>
              <span>Cadastre o primeiro livro usando o formulário.</span>
            </div>
          )}

          {!carregando && livros.length > 0 && (
            <div className="book-list">
              {livros.map((livro) => (
                <article className="book-item" key={livro.id}>
                  <div className="book-cover" aria-hidden="true">B</div>
                  <div className="book-info">
                    <div className="book-title-line">
                      <h4>{livro.titulo}</h4>
                      <span className={livro.disponivel ? "status status-available" : "status status-unavailable"}>
                        {livro.disponivel ? "Disponível" : "Indisponível"}
                      </span>
                    </div>
                    <p className="book-author">{livro.autor}</p>
                    <p className="book-meta">{livro.genero} <span>·</span> {livro.anoPublicacao}</p>
                    <div className="book-actions">
                      <button type="button" className="text-button" onClick={() => editar(livro)}>Editar</button>
                      <button type="button" className="text-button text-danger" onClick={() => remover(livro)}>Excluir</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      {mensagem && <p className="notice notice-success" role="status">{mensagem}</p>}
      {erro && <p className="notice notice-error" role="alert">{erro}</p>}
    </>
  );
}
