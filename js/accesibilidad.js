/* accesibilidad.js: botón flotante + menú deslizante de accesibilidad.
   Se inserta solo en cada página y recuerda las opciones elegidas (localStorage). */
(function () {
  var CLAVE = 'accesibilidad-los-pits';
  var raiz = document.documentElement;
  var ESTADO_INICIAL = { contraste: false, inteligente: false, texto: 0, espaciado: false, imagenes: false,
                         dislexia: false, cursor: false, estructura: false, altura: 0, alinear: 0 };
  var cfg = cargar();

  // ---- Opciones del menú: tipo 'on' (activar/desactivar) o 'ciclo' (varios niveles) ----
  var OPCIONES = [
    { id: 'leer',        etiqueta: 'Leer página',          icono: 'record_voice_over', tipo: 'voz' },
    { id: 'contraste',   etiqueta: 'Contraste +',          icono: 'brightness_6',      tipo: 'on' },
    { id: 'inteligente', etiqueta: 'Contraste inteligente', icono: 'tonality',          tipo: 'on' },
    { id: 'texto',       etiqueta: 'Agrandar texto',       icono: 'format_size',       tipo: 'ciclo', niveles: 3 },
    { id: 'espaciado',   etiqueta: 'Espaciado de texto',   icono: 'space_bar',         tipo: 'on' },
    { id: 'imagenes',    etiqueta: 'Ocultar imágenes',     icono: 'visibility_off',    tipo: 'on' },
    { id: 'dislexia',    etiqueta: 'Apto para dislexia',   icono: null, texto: 'Df',   tipo: 'on' },
    { id: 'cursor',      etiqueta: 'Cursor grande',        icono: 'near_me',           tipo: 'on' },
    { id: 'info',        etiqueta: 'Información',          icono: 'info',              tipo: 'info' },
    { id: 'estructura',  etiqueta: 'Estructura de la página', icono: 'layers',         tipo: 'on' },
    { id: 'altura',      etiqueta: 'Altura de la línea',   icono: 'format_line_spacing', tipo: 'ciclo', niveles: 3 },
    { id: 'alinear',     etiqueta: 'Texto alineado',       icono: 'format_align_left', tipo: 'ciclo', niveles: 4 }
  ];
  var ALINEACIONES = ['', 'izquierda', 'centro', 'derecha', 'justificado'];

  function cargar() {
    try {
      var guardado = JSON.parse(localStorage.getItem(CLAVE) || '{}');
      return Object.assign({}, ESTADO_INICIAL, guardado);
    } catch (e) { return Object.assign({}, ESTADO_INICIAL); }
  }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(cfg)); } catch (e) {} }

  // ---- Aplicar la configuración a la página ----
  function cargarFuenteDislexia() {
    if (document.getElementById('a11y-lexend')) return;
    var l = document.createElement('link');
    l.id = 'a11y-lexend'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&display=swap';
    document.head.appendChild(l);
  }
  function aplicar() {
    raiz.classList.toggle('a11y-contraste', cfg.contraste);
    raiz.classList.toggle('a11y-inteligente', cfg.inteligente);
    raiz.classList.toggle('a11y-espaciado', cfg.espaciado);
    raiz.classList.toggle('a11y-sin-imagenes', cfg.imagenes);
    raiz.classList.toggle('a11y-dislexia', cfg.dislexia);
    raiz.classList.toggle('a11y-cursor', cfg.cursor);
    raiz.classList.toggle('a11y-estructura', cfg.estructura);
    ['texto', 'altura', 'alinear'].forEach(function (k) {
      if (cfg[k]) raiz.setAttribute('data-a11y-' + k, cfg[k]); else raiz.removeAttribute('data-a11y-' + k);
    });
    if (cfg.dislexia) cargarFuenteDislexia();
    actualizarBotones();
  }

  // ---- Leer página en voz alta ----
  var leyendo = false;
  function detenerLectura() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    leyendo = false; actualizarBotones();
  }
  function leerPagina() {
    if (leyendo) { detenerLectura(); return; }
    if (!('speechSynthesis' in window)) { aviso('Tu navegador no permite leer la página en voz alta.'); return; }
    var main = document.querySelector('main');
    var texto = (main ? main.innerText : document.body.innerText).replace(/\s+/g, ' ').trim();
    var frases = texto.match(/[^.!?:]+[.!?:]?/g) || [texto];
    var lotes = [], actual = '';
    frases.forEach(function (f) {
      if ((actual + f).length > 180) { if (actual) lotes.push(actual); actual = f; } else { actual += f; }
    });
    if (actual) lotes.push(actual);
    leyendo = true; actualizarBotones();
    lotes.forEach(function (t, i) {
      var u = new SpeechSynthesisUtterance(t);
      u.lang = 'es-ES';
      if (i === lotes.length - 1) u.onend = function () { leyendo = false; actualizarBotones(); };
      u.onerror = function () { leyendo = false; actualizarBotones(); };
      window.speechSynthesis.speak(u);
    });
  }
  function aviso(msg) { if (window.M && M.toast) M.toast({ html: msg }); else alert(msg); }

  // ---- Acción de cada botón ----
  function accion(id) {
    if (id === 'leer') { leerPagina(); return; }
    if (id === 'info') { var i = document.getElementById('a11y-info'); i.hidden = !i.hidden; actualizarBotones(); return; }
    var op = OPCIONES.filter(function (o) { return o.id === id; })[0];
    if (op.tipo === 'ciclo') cfg[id] = (cfg[id] + 1) % (op.niveles + 1);
    else cfg[id] = !cfg[id];
    // Los dos contrastes no se combinan
    if (id === 'contraste' && cfg.contraste) cfg.inteligente = false;
    if (id === 'inteligente' && cfg.inteligente) cfg.contraste = false;
    guardar(); aplicar();
  }
  function restablecer() {
    detenerLectura();
    cfg = Object.assign({}, ESTADO_INICIAL);
    guardar(); aplicar();
    aviso('Se restablecieron las opciones de accesibilidad.');
  }

  // ---- Construir el botón y el panel ----
  var fab, panel, cerrar;
  function construir() {
    fab = document.createElement('button');
    fab.type = 'button'; fab.className = 'a11y-fab'; fab.id = 'a11y-abrir';
    fab.setAttribute('aria-label', 'Abrir menú de accesibilidad (Ctrl+U)');
    fab.setAttribute('aria-controls', 'a11y-panel'); fab.setAttribute('aria-expanded', 'false');
    fab.innerHTML = '<i class="material-icons" aria-hidden="true">accessibility_new</i>';

    panel = document.createElement('aside');
    panel.id = 'a11y-panel'; panel.className = 'a11y-panel';
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-labelledby', 'a11y-titulo');
    var botones = OPCIONES.map(function (o) {
      var icono = o.icono ? '<i class="material-icons" aria-hidden="true">' + o.icono + '</i>' : '<span class="a11y-df" aria-hidden="true">' + o.texto + '</span>';
      var niv = '';
      if (o.tipo === 'ciclo') { niv = '<span class="a11y-niveles" aria-hidden="true">'; for (var n = 0; n < o.niveles; n++) niv += '<i></i>'; niv += '</span>'; }
      return '<button type="button" class="a11y-btn" data-op="' + o.id + '" aria-pressed="false">' + icono +
             '<span class="a11y-etq">' + o.etiqueta + '</span>' + niv + '</button>';
    }).join('');
    panel.innerHTML =
      '<div class="a11y-header"><h2 id="a11y-titulo">Menú de accesibilidad (CTRL+U)</h2>' +
      '<button type="button" class="a11y-cerrar" aria-label="Cerrar menú de accesibilidad"><i class="material-icons" aria-hidden="true">close</i></button></div>' +
      '<div class="a11y-cuerpo"><div class="a11y-grid">' + botones + '</div>' +
      '<div class="a11y-info" id="a11y-info" hidden>' +
      '<p><strong>¿Cómo funciona?</strong> Pulsa una opción para activarla o desactivarla. Las opciones con barras (texto, altura de línea y alineación) cambian de nivel cada vez que las pulsas.</p>' +
      '<p>Tus ajustes se guardan en este navegador y se mantienen al cambiar de página.</p>' +
      '<p><strong>Atajos:</strong> Ctrl+U abre o cierra este menú y Esc lo cierra.</p></div>' +
      '<button type="button" class="a11y-reset"><i class="material-icons" aria-hidden="true">restart_alt</i>Restablecer todo</button></div>';
    document.body.appendChild(fab);
    document.body.appendChild(panel);
    cerrar = panel.querySelector('.a11y-cerrar');

    fab.addEventListener('click', function () { alternar(true); });
    cerrar.addEventListener('click', function () { alternar(false); });
    panel.querySelector('.a11y-reset').addEventListener('click', restablecer);
    panel.querySelectorAll('.a11y-btn').forEach(function (b) {
      b.addEventListener('click', function () { accion(b.getAttribute('data-op')); });
    });
  }

  function actualizarBotones() {
    if (!panel) return;
    OPCIONES.forEach(function (o) {
      var b = panel.querySelector('[data-op="' + o.id + '"]');
      var activo, estadoTxt;
      if (o.tipo === 'voz') { activo = leyendo; estadoTxt = leyendo ? 'leyendo, pulsa para detener' : 'desactivado'; }
      else if (o.tipo === 'info') { activo = !document.getElementById('a11y-info').hidden; estadoTxt = activo ? 'visible' : 'oculta'; }
      else if (o.tipo === 'ciclo') {
        var n = cfg[o.id]; activo = n > 0;
        estadoTxt = n ? (o.id === 'alinear' ? ALINEACIONES[n] : 'nivel ' + n + ' de ' + o.niveles) : 'desactivado';
        b.querySelectorAll('.a11y-niveles i').forEach(function (p, i) { p.classList.toggle('on', i < n); });
      } else { activo = !!cfg[o.id]; estadoTxt = activo ? 'activado' : 'desactivado'; }
      b.setAttribute('aria-pressed', activo ? 'true' : 'false');
      b.setAttribute('aria-label', o.etiqueta + ', ' + estadoTxt);
      if (o.id === 'leer') b.querySelector('.a11y-etq').textContent = leyendo ? 'Detener lectura' : 'Leer página';
    });
  }

  function alternar(abrir) {
    panel.classList.toggle('abierto', abrir);
    fab.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    if (abrir) cerrar.focus(); else fab.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey && !e.shiftKey && !e.altKey && (e.key === 'u' || e.key === 'U')) {
      e.preventDefault(); alternar(!panel.classList.contains('abierto'));
    } else if (e.key === 'Escape' && panel.classList.contains('abierto')) {
      alternar(false);
    }
  });
  window.addEventListener('beforeunload', function () { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); });

  // Los efectos de la configuración guardada se aplican de inmediato (antes de pintar el contenido)
  aplicar();
  document.addEventListener('DOMContentLoaded', function () { construir(); actualizarBotones(); });
})();
