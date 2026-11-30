const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

async function request(path, options = {}, token = null) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let response;

  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers
    });
  } catch {
    throw new Error("Não foi possível conectar à API. Confira se o backend está ligado.");
  }

  const text = await response.text();
  let data = {};

  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!response.ok) {
    const message = data.message || data.erro || "Não foi possível concluir a operação.";
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

export function cadastrarUsuario(dados) {
  return request("/usuarios", {
    method: "POST",
    body: JSON.stringify(dados)
  });
}

export function fazerLogin(dados) {
  return request("/usuarios/login", {
    method: "POST",
    body: JSON.stringify(dados)
  });
}

export function listarLivros(token) {
  return request("/livros", { method: "GET" }, token);
}

export function cadastrarLivro(token, dados) {
  return request("/livros", {
    method: "POST",
    body: JSON.stringify(dados)
  }, token);
}

export function atualizarLivro(token, id, dados) {
  return request(`/livros/${id}`, {
    method: "PATCH",
    body: JSON.stringify(dados)
  }, token);
}

export function excluirLivro(token, id) {
  return request(`/livros/${id}`, {
    method: "DELETE"
  }, token);
}
