const form = document.getElementById('form-compras');
const inputProduto = document.getElementById('input-produto');
const selectCategoria = document.getElementById('select-categoria');

function atualizarContador(categoria) {
  const lista = document.getElementById(`lista-${categoria}`);
  const contador = document.getElementById(`cont-${categoria}`);
  contador.textContent = lista.children.length;
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nomeItem = inputProduto.value.trim();
  const categoria = selectCategoria.value;

  if (nomeItem === '') return;

  const listaDestino = document.getElementById(`lista-${categoria}`);

  // Cria o elemento <li> da lista ordenada
  const li = document.createElement('li');

  const containerItem = document.createElement('div');
  containerItem.className = 'item-conteudo';

  // Checkbox para marcar como comprado
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.title = 'Marcar como comprado';

  // Texto do produto
  const spanTexto = document.createElement('span');
  spanTexto.textContent = nomeItem;
  spanTexto.className = 'item-texto';

  // Alterna o estado de comprado ao clicar no checkbox ou no texto
  const alternarComprado = () => {
    spanTexto.classList.toggle('comprado');
    checkbox.checked = spanTexto.classList.contains('comprado');
  };

  checkbox.addEventListener('change', alternarComprado);
  spanTexto.addEventListener('click', alternarComprado);

  // Botão de excluir (X)
  const btnExcluir = document.createElement('button');
  btnExcluir.textContent = '✕';
  btnExcluir.className = 'btn-excluir';
  btnExcluir.title = 'Excluir item';

  btnExcluir.addEventListener('click', () => {
    li.remove();
    atualizarContador(categoria);
  });

  containerItem.appendChild(checkbox);
  containerItem.appendChild(spanTexto);
  containerItem.appendChild(btnExcluir);
  li.appendChild(containerItem);
  listaDestino.appendChild(li);

  // Atualiza contador e limpa o campo de texto
  atualizarContador(categoria);
  inputProduto.value = '';
  inputProduto.focus();
});