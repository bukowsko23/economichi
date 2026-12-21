// Interruptor de temas: claro, consola o azul. Se recuerda en este navegador.
(function () {
  var guardado = 'claro';
  try { guardado = localStorage.getItem('economichi-tema') || 'claro'; } catch (e) {}
  document.documentElement.setAttribute('data-tema', guardado);
  document.addEventListener('DOMContentLoaded', function () {
    var botones = document.querySelectorAll('[data-poner-tema]');
    function marcar(t) {
      botones.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ponerTema === t)); });
    }
    marcar(guardado);
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        var t = b.dataset.ponerTema;
        document.documentElement.setAttribute('data-tema', t);
        try { localStorage.setItem('economichi-tema', t); } catch (e) {}
        marcar(t);
      });
    });
  });
})();
