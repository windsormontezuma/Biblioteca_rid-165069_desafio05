const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors()); // permite requisições de outros domínios
app.use(express.json()); // permite JSON no body

let livros = [];
let currentId = 1;

// Rota de teste
app.get("/", (req, res) => {
  return res.json({ message: "API funcionando!" });
});

// Cadastrar Livro
app.post("/livros", (req, res) => {
  const { titulo, numeroPaginas, isbn, editora } = req.body;

  const novoLivro = {
    id: currentId++,
    titulo,
    numeroPaginas,
    isbn,
    editora
  };

  livros.push(novoLivro);
  return res.status(201).json(novoLivro);
});

// Listar Livros
app.get("/livros", (req, res) => {
  return res.json(livros);
});

// Buscar Livro por ID
app.get("/livros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const livro = livros.find(l => l.id === id);

  if (!livro) {
    return res.status(404).json({ message: "Livro não encontrado" });
  }

  return res.json(livro);
});

// Editar Livro
app.put("/livros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = livros.findIndex(l => l.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Livro não encontrado" });
  }

  livros[index] = { ...livros[index], ...req.body };
  return res.json(livros[index]);
});

// Deletar Livro
app.delete("/livros/:id", (req, res) => {
  const id = parseInt(req.params.id);
  livros = livros.filter(l => l.id !== id);

  return res.json({ message: "Livro deletado com sucesso" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
