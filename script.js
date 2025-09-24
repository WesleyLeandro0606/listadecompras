
let lista = document.getElementById("lista");
let comprados = document.getElementById("comprados");
let faltando = document.getElementById("faltando");

function adicionarItem() {
  let input = document.getElementById("itemInput");
  let nomeProduto = input.value.trim();

  if (nomeProduto === "") {
    alert("Digite o nome de um produto!");
    return;
  }

  let li = document.createElement("li");
  
  let span = document.createElement("span");
  span.textContent = nomeProduto;
  span.onclick = function () {
    li.classList.toggle("comprado");
    atualizarContagem();
  };

  let botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "❌";
  botaoExcluir.onclick = function () {
    li.remove();
    atualizarContagem();
  };

  li.appendChild(span);
  li.appendChild(botaoExcluir);
  lista.appendChild(li);

  input.value = "";
  atualizarContagem();
}

function atualizarContagem() {
  let itens = lista.querySelectorAll("li");
  let comprados = lista.querySelectorAll(".comprado").length;
  let total = itens.length;
  let faltando = total - comprados;

  compradosSpan.textContent = comprados;
  faltandoSpan.textContent = faltando;
}

function limparLista() {
  lista.innerHTML = "";
  atualizarContagem();
}