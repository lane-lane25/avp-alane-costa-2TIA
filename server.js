import "dotenv/config";
import express from "express";
import swaggerUi from "swagger-ui-express";

import prisma from "./src/config/prisma.js";
import swaggerSpec from "./src/config/swagger.js";
import livrosRoutes from "./src/routes/livrosRoutes.js";
import usuariosRoutes from "./src/routes/usuariosRoutes.js";

const app = express();
const port = process.env.PORT || 3000;

const origensPermitidas = [
  "http://localhost:5173",
  "http://127.0.0.1:5173"
];

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && origensPermitidas.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PATCH, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API da Biblioteca funcionando!"
  });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/livros", livrosRoutes);
app.use("/usuarios", usuariosRoutes);

try {
  await prisma.$connect();
  console.log("Banco de dados conectado!");

  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
} catch (error) {
  console.error("Erro ao iniciar a API ou conectar ao banco:", error);
  await prisma.$disconnect();
  process.exitCode = 1;
}
