let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function moeda(valor) {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}

function salvar() {
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function aviso(mensagem) {
  $('#aviso').stop(true, true).text(mensagem).fadeIn().delay(1500).fadeOut();
}

function mostrarCarrinho() {
  let html = '';
  let total = 0;
  let quantidade = 0;

  carrinho.forEach(function (item) {
    total += item.preco * item.qtd;
    quantidade += item.qtd;
    html += `<li>
      <div class="item-info">
        <span>${item.nome}</span>
        <span class="item-preco">${moeda(item.preco * item.qtd)}</span>
      </div>
      <div class="item-ctrl">
        <button class="qtd-btn" data-id="${item.id}" data-acao="menos">−</button>
        <span>${item.qtd}</span>
        <button class="qtd-btn" data-id="${item.id}" data-acao="mais">+</button>
      </div>
    </li>`;
  });

  if (html === '') {
    html = '<li class="vazio">Seu carrinho está vazio.</li>';
  }

  $('#itens-carrinho').html(html);
  $('#total').text(moeda(total));
  $('#contador').text(quantidade);
}

function adicionarAoCarrinho(produto) {
  const item = carrinho.find(function (i) { return i.id === produto.id; });
  if (item) {
    item.qtd++;
  } else {
    carrinho.push({ id: produto.id, nome: produto.nome, preco: produto.preco, qtd: 1 });
  }
  salvar();
  mostrarCarrinho();
  $('#carrinho').addClass('aberto');
  aviso(produto.nome + ' adicionado!');
}

$(function () {
  $('#abrir-carrinho').on('click', function () {
    $('#carrinho').addClass('aberto');
  });

  $('#fechar-carrinho').on('click', function () {
    $('#carrinho').removeClass('aberto');
  });

  $('#itens-carrinho').on('click', '.qtd-btn', function () {
    const id = Number($(this).data('id'));
    const item = carrinho.find(function (i) { return i.id === id; });
    if ($(this).data('acao') === 'mais') {
      item.qtd++;
    } else {
      item.qtd--;
    }
    carrinho = carrinho.filter(function (i) { return i.qtd > 0; });
    salvar();
    mostrarCarrinho();
  });

  $('#limpar-carrinho').on('click', function () {
    carrinho = [];
    salvar();
    mostrarCarrinho();
  });

  $('#finalizar-compra').on('click', function () {
    if (carrinho.length === 0) {
      aviso('Adicione produtos antes de finalizar.');
      return;
    }
    carrinho = [];
    salvar();
    mostrarCarrinho();
    $('#carrinho').removeClass('aberto');
    aviso('Pedido realizado com sucesso!');
  });

  mostrarCarrinho();
});
