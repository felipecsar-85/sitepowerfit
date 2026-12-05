let produtos = [];
let categoria = 'Todos';

function mostrarProdutos() {
  const busca = $('#busca').val().toLowerCase();
  let html = '';

  produtos.forEach(function (p) {
    const categoriaOk = categoria === 'Todos' || p.categoria === categoria;
    const buscaOk = p.nome.toLowerCase().includes(busca);
    if (categoriaOk && buscaOk) {
      html += `<article class="card">
        <img src="${p.imagem}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <p>${p.descricao}</p>
        <p class="preco">${moeda(p.preco)}</p>
        <button class="btn btn-add" data-id="${p.id}">Adicionar ao carrinho</button>
      </article>`;
    }
  });

  $('#lista-produtos').html(html);
  $('#sem-resultado').toggle(html === '');
}

$(function () {
  fetch('produtos.json')
    .then(function (resposta) { return resposta.json(); })
    .then(function (dados) {
      produtos = dados;
      mostrarProdutos();
    })
    .catch(function () {
      $('#lista-produtos').html('<p class="aviso">Erro ao carregar produtos (abra com Live Server).</p>');
    });

  $('#lista-produtos').on('click', '.btn-add', function () {
    const id = Number($(this).data('id'));
    const produto = produtos.find(function (p) { return p.id === id; });
    adicionarAoCarrinho(produto);
  });

  $('.filtro').on('click', function () {
    categoria = $(this).data('cat');
    $('.filtro').removeClass('ativo');
    $(this).addClass('ativo');
    mostrarProdutos();
  });

  $('#busca').on('input', mostrarProdutos);
});
