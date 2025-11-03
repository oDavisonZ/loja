import express from "express"; 
// Importa o framework Express para criar o servidor HTTP

import mysql from "mysql2"; 
// Importa o pacote mysql2 para conectar ao banco MySQL

import cors from "cors"; 
// Importa o CORS para permitir requisições de outros domínios (frontend)

import path from "path"; 
// Importa o módulo path para lidar com caminhos de arquivos

import { fileURLToPath } from "url"; 
// Necessário para obter o caminho real do arquivo no ES Modules

import 'dotenv/config';

const __dirname = path.dirname(fileURLToPath(import.meta.url)); 
// Define o diretório atual do arquivo (equivalente a __dirname do CommonJS)

const app = express(); 
// Cria a instância do Express

app.use(cors()); 
// Habilita CORS, permitindo que frontends diferentes acessem o backend

app.use(express.json()); 
// Permite que o Express entenda requisições com JSON no body

app.use(express.static(path.join(__dirname, "public"))); 
// Define a pasta "public" como estática para servir HTML, CSS, JS

// Configuração da conexão com o banco MySQL
const conexao = mysql.createConnection({
  process.env.DATABASE_URL
});

conexao.connect(err => {
  if (err) console.error("Erro ao conectar ao MySQL:", err); 
  // Exibe erro caso não conecte
  else console.log("✅ Conectado ao MySQL!"); 
  // Mensagem de sucesso
});

// === Rotas do servidor ===

// Listar todos os produtos
app.get("/produtos", (req, res) => {
  conexao.query("SELECT * FROM produtos", (err, resultados) => {
    if (err) res.status(500).send(err); 
    // Se houver erro, retorna status 500 e o erro
    else res.json(resultados); 
    // Caso contrário, retorna os produtos em JSON
  });
});

// Cadastrar um novo produto
app.post("/produtos", (req, res) => {
  const { nome, preco, quantidade } = req.body; 
  // Recebe dados do corpo da requisição
  conexao.query(
    "INSERT INTO produtos (nome, preco, quantidade) VALUES (?, ?, ?)", 
    [nome, preco, quantidade], 
    (err, result) => {
      if (err) res.status(500).send(err); 
      // Erro ao inserir
      else res.json({ id: result.insertId, nome, preco, quantidade }); 
      // Retorna o produto inserido com ID gerado pelo banco
    }
  );
});

// Excluir produto pelo ID
app.delete("/produtos/:id", (req, res) => {
  const { id } = req.params; 
  // Pega o ID passado na URL
  conexao.query("DELETE FROM produtos WHERE id = ?", [id], (err) => {
    if (err) res.status(500).send(err); 
    // Se der erro, retorna status 500
    else res.json({ message: "Produto excluído com sucesso!" }); 
    // Retorna mensagem de sucesso
  });
});

// Atualizar produto pelo ID
app.put("/produtos/:id", (req, res) => {
  const { id } = req.params; 
  // ID do produto a ser atualizado
  const { nome, preco, quantidade } = req.body; 
  // Novos valores do produto

  conexao.query(
    "UPDATE produtos SET nome = ?, preco = ?, quantidade = ? WHERE id = ?", 
    [nome, preco, quantidade, id], 
    (err, result) => {
      if (err) res.status(500).send(err); 
      // Erro ao atualizar
      else res.json({ message: "Produto atualizado com sucesso!" }); 
      // Retorna mensagem de sucesso
    }
  );
});

// Inicia o servidor na porta 3000
app.listen(3000, () => console.log("🚀 Servidor rodando em http://localhost:3000"));
