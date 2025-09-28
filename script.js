// Função para adicionar item na lista
function adicionarItem() {
  const input = document.getElementById('itemInput');
  const lista = document.getElementById('lista');

  const valor = input.value.trim(); // Pega o valor e remove espaços nas extremidades

  if (valor === '') {
    alert('Por favor, digite o nome do produto.');
    return;
  }

  // Cria um novo item da lista
  const li = document.createElement('li');
  li.textContent = valor;

  // Adiciona evento para marcar como comprado ao clicar (exemplo)
  li.addEventListener('click', function () {
    this.classList.toggle('comprado');
    atualizarContadores();
  });

  // Adiciona o item na lista
  lista.appendChild(li);

  // Limpa o campo e foca novamente para facilitar a digitação
  input.value = '';


  atualizarContadores();
}

// Função para limpar a lista
function limparLista() {
  const lista = document.getElementById('lista');
  lista.innerHTML = '';
  atualizarContadores();
}

// Atualiza os contadores de comprados e faltando
function atualizarContadores() {
  const lista = document.getElementById ("lista")
  const itens = lista.getElementsByTagName("li");
  const comprados = lista.getElementsByClassName("comprado");

  document.getElementById('comprados').textContent = comprados.length;
  document.getElementById('faltando').textContent = itens.length - comprados.length;
}