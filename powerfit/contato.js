$(function () {
  $('#mensagem').on('input', function () {
    $('#qtd-caracteres').text($(this).val().length);
  });

  $('#form-contato').on('submit', function (e) {
    e.preventDefault();
    $('.erro').text('');
    let valido = true;

    function erro(campo, texto) {
      $('#' + campo).closest('.campo').find('.erro').text(texto);
      valido = false;
    }

    const nome = $('#nome').val().trim();
    const email = $('#email').val().trim();
    const email2 = $('#email2').val().trim();
    const assunto = $('#assunto').val();
    const mensagem = $('#mensagem').val().trim();
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (nome.length < 3) {
      erro('nome', 'Informe seu nome (mínimo 3 caracteres).');
    } else if (/\d/.test(nome)) {
      erro('nome', 'O nome não pode ter números.');
    }

    if (email === '') {
      erro('email', 'Informe seu e-mail.');
    } else if (!formatoEmail.test(email)) {
      erro('email', 'E-mail inválido. Exemplo: nome@email.com');
    }

    if (email2 !== email) {
      erro('email2', 'Os e-mails não são iguais.');
    }

    if (assunto === '') {
      erro('assunto', 'Selecione um assunto.');
    }

    if (mensagem.length < 10) {
      erro('mensagem', 'A mensagem deve ter pelo menos 10 caracteres.');
    }

    if (!valido) {
      $('#msg-contato').removeClass('ok').addClass('falha').text('Corrija os campos indicados.');
      return;
    }

    const mensagens = JSON.parse(localStorage.getItem('mensagens')) || [];
    mensagens.push({ nome: nome, email: email, assunto: assunto, mensagem: mensagem });
    localStorage.setItem('mensagens', JSON.stringify(mensagens));

    $('#msg-contato').removeClass('falha').addClass('ok').text('Mensagem enviada! Obrigado, ' + nome + '.');
    this.reset();
    $('#qtd-caracteres').text(0);
  });
});
