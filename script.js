
function adicionarItem() {
  const input = document.getElementById('itemInput');
  const lista = document.getElementById('lista');

  const valor = input.value.trim(); 

  if (valor === '') {
    alert('Por favor, digite o nome do produto.')
    return;
  }

  
  const li = document.createElement('li')
  li.textContent = valor;

  
  li.addEventListener('click', function () {
    this.classList.toggle('comprado')
    atualizarContadores()
  });

  
  lista.appendChild(li);

  
  input.value = ''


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