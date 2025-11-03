const form = document.getElementById("formProduto"); 
// Seleciona o formulário de cadastro pelo ID e armazena na variável 'form'

const tabela = document.querySelector("#tabela tbody"); 
// Seleciona o corpo da tabela (#tabela tbody) para inserir os produtos (caso use tabela)

// Adiciona um evento que dispara quando o formulário é enviado
form.addEventListener("submit", async (e) => {
  e.preventDefault(); 
  // Evita que o formulário recarregue a página ao enviar (comportamento padrão)

  const nome = document.getElementById("nome").value; 
  // Pega o valor digitado no campo "nome"

  const preco = document.getElementById("preco").value; 
  // Pega o valor digitado no campo "preco"

  const quantidade = document.getElementById("quantidade").value; 
  // Pega o valor digitado no campo "quantidade"

  // Envia os dados do formulário para o servidor via fetch POST
  await fetch("/produtos", {
    method: "POST", // Método POST para criar um novo produto
    headers: { "Content-Type": "application/json" }, 
    // Define que o conteúdo enviado é JSON
    body: JSON.stringify({ nome, preco, quantidade }) 
    // Converte os dados do produto em JSON para enviar
  });

  form.reset(); 
  // Limpa os campos do formulário após o envio

  carregarProdutos(); 
  // Recarrega a lista de produtos (para atualizar a tabela)
});

carregarProdutos(); 
// Chama a função ao carregar a página, garantindo que a tabela já venha preenchida
