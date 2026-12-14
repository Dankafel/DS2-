// Seguimiento de pedido + notificaciones del navegador cuando cambia el estado.
document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };
  var ETIQUETA = { pendiente: 'Pendiente de confirmación', confirmado: 'Confirmado por el taller', entregado: 'Entregado', cancelado: 'Cancelado' };
  var pesos = function (n) { return '$' + Number(n).toLocaleString('es-CO'); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var consulta = null, ultimo = null, temporizador = null, temporizadorCuenta = null;
  var estadosCuenta = Object.create(null), audioContext = null;
  function sonidoCambio() {
    if (!audioContext || audioContext.state !== 'running') return;
    try {
      var ahora = audioContext.currentTime;
      [880, 1174].forEach(function (frecuencia, i) {
        var osc = audioContext.createOscillator(), gain = audioContext.createGain();
        osc.type = 'sine'; osc.frequency.value = frecuencia;
        gain.gain.setValueAtTime(0.0001, ahora + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.16, ahora + i * 0.16 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, ahora + i * 0.16 + 0.20);
        osc.connect(gain); gain.connect(audioContext.destination);
        osc.start(ahora + i * 0.16); osc.stop(ahora + i * 0.16 + 0.22);
      });
    } catch (e) {}
  }
  var clienteToken = null;
  try { clienteToken = localStorage.getItem('lp_cliente_token'); } catch (e) {}
  function cargarPedidosCuenta() {
    if (!clienteToken || !$('cuenta-pedidos')) return;
    $('cuenta-pedidos').hidden = false;
    $('form-pedido').hidden = true;
    $('pedido-invitacion').hidden = true;
    $('pedido-ayuda').hidden = true;
    fetch('/api/clientes/pedidos', { headers: { Authorization: 'Bearer ' + clienteToken } })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (r) {
        if (!r.ok) throw new Error(r.j.error && r.j.error.mensaje || 'No pudimos validar tu sesión.');
        var pedidos = r.j || [];
        pedidos.forEach(function (ped) {
          if (Object.prototype.hasOwnProperty.call(estadosCuenta, ped.codigo) && estadosCuenta[ped.codigo] !== ped.estado) avisar(ped);
          estadosCuenta[ped.codigo] = ped.estado;
        });
        $('cuenta-cargando').textContent = pedidos.length ? '' : 'Todavía no tienes pedidos. Visita Comprar para elegir tus repuestos.';
        $('lista-mis-pedidos').innerHTML = pedidos.map(function (ped) {
          return '<article class="card-panel"><h3>Pedido ' + esc(ped.codigo) + '</h3><p><strong>Estado:</strong> ' + esc(ETIQUETA[ped.estado] || ped.estado) + '</p><p><strong>Total:</strong> ' + pesos(ped.total) + ' · <strong>Fecha:</strong> ' + esc((ped.creado || '').slice(0, 10)) + '</p><ul class="browser-default">' +
            ped.lineas.map(function (l) { return '<li>' + Number(l.cantidad) + ' × ' + esc(l.nombre) + ' (' + esc(l.ref) + ')</li>'; }).join('') + '</ul></article>';
        }).join('');
      }).catch(function (e) {
        $('cuenta-cargando').textContent = e.message;
        if (/sesión|inicia sesión|validar/i.test(e.message)) {
          clienteToken = null;
          try { localStorage.removeItem('lp_cliente_token'); localStorage.removeItem('lp_cliente'); } catch (x) {}
          $('cuenta-pedidos').hidden = true; $('form-pedido').hidden = false; $('pedido-invitacion').hidden = false;
          $('pedido-ayuda').hidden = false;
        }
      });
  }
  $('cuenta-salir').addEventListener('click', function () {
    clienteToken = null;
    try { localStorage.removeItem('lp_cliente_token'); localStorage.removeItem('lp_cliente'); } catch (e) {}
    $('cuenta-pedidos').hidden = true; $('form-pedido').hidden = false; $('pedido-invitacion').hidden = false; $('pedido-ayuda').hidden = false;
  });
  cargarPedidosCuenta();
  if (clienteToken && $('cuenta-pedidos')) temporizadorCuenta = setInterval(cargarPedidosCuenta, 20000);

  var p = new URLSearchParams(location.search);
  if (p.get('codigo')) $('codigo').value = p.get('codigo');
  M.updateTextFields();

  function pintar(ped) {
    $('resultado').hidden = false;
    $('r-estado').textContent = ETIQUETA[ped.estado] || ped.estado;
    $('r-codigo').textContent = ped.codigo;
    $('r-total').textContent = pesos(ped.total);
    $('r-lineas').innerHTML = ped.lineas.map(function (l) { return '<li>' + l.cantidad + ' × ' + esc(l.nombre) + ' (' + esc(l.ref) + ') — ' + pesos(l.precio_unitario * l.cantidad) + '</li>'; }).join('');
  }
  function consultar(silencioso) {
    var url = '/api/pedidos/' + encodeURIComponent($('codigo').value.trim().toUpperCase()) + '?contacto=' + encodeURIComponent($('correo').value.trim());
    return fetch(url).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); }).then(function (r) {
      if (!r.ok) { if (!silencioso) { $('error').textContent = r.j.error.mensaje; $('resultado').hidden = true; } return; }
      $('error').textContent = '';
      if (ultimo && ultimo !== r.j.estado) avisar(r.j);
      ultimo = r.j.estado; pintar(r.j);
    }).catch(function () { if (!silencioso) $('error').textContent = 'No pudimos conectar con el servidor. Inténtalo de nuevo.'; });
  }
  function avisar(ped) {
    var texto = 'Tu pedido ' + ped.codigo + ' ahora está: ' + (ETIQUETA[ped.estado] || ped.estado) + '.';
    M.toast({ html: texto });
    sonidoCambio();
    if ('Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker) {
      navigator.serviceWorker.ready.then(function (reg) { reg.showNotification('Los Pits', { body: texto, icon: 'img/logoautomotriz.png', tag: ped.codigo }); });
    }
  }
  $('form-pedido').addEventListener('submit', function (e) {
    e.preventDefault();
    if (!$('codigo').value.trim() || !$('correo').value.trim()) { $('error').textContent = 'Escribe el código del pedido y el correo con el que lo hiciste.'; return; }
    ultimo = null; consultar(false);
    clearInterval(temporizador); temporizador = setInterval(function () { consultar(true); }, 20000);
  });
  $('btn-notif').addEventListener('click', function () {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      try { audioContext = audioContext || new AudioCtx(); audioContext.resume(); } catch (e) {}
    }
    if (!('Notification' in window)) { $('notif-estado').textContent = audioContext ? 'Sonido activado. Este navegador no admite notificaciones.' : 'Este navegador no admite notificaciones ni sonido automático.'; return; }
    Notification.requestPermission().then(function (perm) {
      $('notif-estado').textContent = (audioContext ? 'Sonido activado. ' : '') + (perm === 'granted' ? 'Notificaciones activadas: te avisaremos si el estado cambia mientras esta página esté abierta.' : 'No activaste las notificaciones; seguirás viendo los avisos dentro de la página.');
    });
  });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
});
