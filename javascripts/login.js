(function () {
  var form = document.querySelector('#form-login');
  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    document.querySelector('#mensagem-login').textContent =
      'A tela está pronta. A autenticação precisa ser conectada a um servidor.';
  });
}());
