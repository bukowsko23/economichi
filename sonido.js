// Sonidos de 8 bits hechos con Web Audio (sin archivos). Botón para silenciar en el menú.
(function () {
  var ctx = null, activo = true;
  try { activo = localStorage.getItem('economichi-sonido') !== 'no'; } catch (e) {}

  function tono(freq, dur, tipo, cuando, vol) {
    var t = ctx.currentTime + (cuando || 0);
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo || 'square';
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol || 0.05, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
    return o;
  }
  var sonidos = {
    paso: function (n) { var base = [523, 587, 659, 698, 784, 880][n % 6]; tono(base, 0.07); },
    clic: function () { tono(880, 0.06); tono(1320, 0.08, 'square', 0.06); },
    tecla: function () { tono(1200 + Math.random() * 300, 0.02, 'square', 0, 0.02); },
    miau: function () {
      var o = tono(700, 0.35, 'triangle', 0, 0.08);
      o.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.12);
      o.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.35);
    },
    bien: function () { [523, 659, 784, 1047].forEach(function (f, i) { tono(f, 0.1, 'square', i * 0.08); }); },
    mal: function () { tono(220, 0.18, 'square'); tono(165, 0.25, 'square', 0.15); }
  };
  window.economichiSonido = function (nombre, n) {
    if (!activo || !sonidos[nombre]) return;
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      sonidos[nombre](n || 0);
    } catch (e) {}
  };

  document.addEventListener('DOMContentLoaded', function () {
    var grupo = document.querySelector('.temas');
    if (grupo) {
      var b = document.createElement('button');
      b.type = 'button';
      function pintar() { b.textContent = activo ? '♪ sonido' : '♪ silencio'; b.setAttribute('aria-pressed', String(activo)); }
      pintar();
      b.addEventListener('click', function () {
        activo = !activo; pintar();
        try { localStorage.setItem('economichi-sonido', activo ? 'si' : 'no'); } catch (e) {}
        window.economichiSonido('clic');
      });
      grupo.appendChild(b);
    }
    document.querySelectorAll('.boton-enc').forEach(function (a) {
      a.addEventListener('mouseenter', function () { window.economichiSonido('paso', +a.dataset.nota); });
      a.addEventListener('focus', function () { window.economichiSonido('paso', +a.dataset.nota); });
    });
    document.addEventListener('click', function (e) {
      if (e.target.closest('a, .buscador button, .controles button, #siguiente')) window.economichiSonido('clic');
    });
  });
})();
