(function () {
  var NUMERO = '5519982405389';

  // Links do WhatsApp com mensagem pronta
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    el.href = 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(el.dataset.wa);
    el.target = '_blank';
    el.rel = 'noopener';
  });

  // Menu no celular
  var btn = document.querySelector('.menu-btn');
  var menu = document.getElementById('menu');
  function fechar() {
    menu.classList.remove('aberto');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Abrir menu');
  }
  btn.addEventListener('click', function () {
    var abrir = !menu.classList.contains('aberto');
    menu.classList.toggle('aberto', abrir);
    btn.setAttribute('aria-expanded', String(abrir));
    btn.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', fechar); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });

  // Fundo do topo ao rolar a página
  var topo = document.getElementById('topo');
  function aoRolar() { topo.classList.toggle('rolou', window.scrollY > 40); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  document.getElementById('ano').textContent = new Date().getFullYear();
})();
