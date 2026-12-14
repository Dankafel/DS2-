// Panel de administración: la sesión vive solo en sessionStorage (se borra al cerrar la pestaña).
document.addEventListener('DOMContentLoaded', function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pesos = function (n) { return '$' + Number(n).toLocaleString('es-CO'); };
  var SIGUIENTES = { pendiente: ['confirmado', 'cancelado'], confirmado: ['entregado', 'cancelado'], entregado: [], cancelado: [] };
  var token = null; try { token = sessionStorage.getItem('lp_token'); } catch (e) {}

  function api(ruta, op) {
    op = op || {}; op.headers = Object.assign({ 'Content-Type': 'application/json', Authorization: 'Bearer ' + token }, op.headers || {});
    return fetch(ruta, op).then(function (r) { return r.json().then(function (j) {
      if (r.status === 401) { salir(); throw new Error('Tu sesión terminó. Inicia sesión de nuevo.'); }
      if (!r.ok) throw new Error((j.error && (j.error.detalle && j.error.detalle.join(' ') || j.error.mensaje)) || 'No fue posible consultar la información.');
      return j; }); });
  }
  function aviso(t) { $('a-aviso').textContent = t; }
  function mostrar() { $('vista-login').hidden = !!token; $('vista-panel').hidden = !token; $('vista-panel').setAttribute('aria-hidden', token ? 'false' : 'true'); if (token) cargar(); }
  function salir() { token = null; try { sessionStorage.removeItem('lp_token'); } catch (e) {} mostrar(); }

  $('form-login').addEventListener('submit', function (e) {
    e.preventDefault();
    fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ usuario: $('a-usuario').value, clave: $('a-clave').value }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (r) {
        if (!r.ok) { $('a-error').textContent = r.j.error && r.j.error.mensaje ? r.j.error.mensaje : 'No fue posible iniciar sesión.'; return; }
        token = r.j.token; $('a-clave').value = ''; $('a-error').textContent = '';
        try { sessionStorage.setItem('lp_token', token); } catch (x) {}
        mostrar();
      }).catch(function () { $('a-error').textContent = 'No pudimos conectar con el servidor.'; });
  });
  $('a-salir').addEventListener('click', salir);

  function cargar() {
    api('/api/admin/metricas').then(function (m) {
      var estados = (m.pedidos_por_estado || []).reduce(function (acc, x) { acc[x.estado] = x.n; return acc; }, {});\n      var tarjetas = [['Pedidos totales', m.pedidos_total], ['Pendientes', estados.pendiente || 0], ['Confirmados', estados.confirmado || 0], ['Entregados', estados.entregado || 0], ['Ingresos confirmados', pesos(m.ingresos_cop)], ['Tasa de entrega', Math.round(m.tasa_entrega * 100) + ' %'], ['Tasa de cancelación', Math.round(m.tasa_cancelacion * 100) + ' %'], ['Productos con stock ≤ 5', (m.stock_bajo || []).length]];
      $('a-metricas').innerHTML = tarjetas.map(function (t) { return '<div class="col s6 m4 l2"><div class="metrica">' + esc(t[0]) + '<strong>' + esc(t[1]) + '</strong></div></div>'; }).join('');
    }).catch(function (e) { aviso(e.message); });
    api('/api/admin/pedidos').then(function (l) {
      $('a-pedidos').innerHTML = l.length ? l.map(function (p) {
        var op = SIGUIENTES[p.estado].map(function (s) { return '<option value="' + s + '">' + s + '</option>'; }).join('');
        return '<tr><td>' + esc(p.codigo) + '</td><td>' + esc(p.cliente) + '</td><td>' + pesos(p.total) + '</td><td>' + esc(p.estado) + '</td><td>' +
          (op ? '<label class="sr-only" for="e-' + p.codigo + '">Nuevo estado de ' + esc(p.codigo) + '</label><select id="e-' + p.codigo + '" class="browser-default" data-cod="' + esc(p.codigo) + '"><option value="">Elegir…</option>' + op + '</select>' : '—') + '</td></tr>';
      }).join('') : '<tr><td colspan="5">Aún no hay pedidos.</td></tr>';
    }).catch(function (e) { aviso(e.message); });
    fetch('/api/productos').then(function (r) { if (!r.ok) throw new Error('No se pudo cargar el inventario.'); return r.json(); }).then(function (l) {
      $('a-productos').innerHTML = l.map(function (p) {
        return '<tr><td>' + esc(p.ref) + '</td><td>' + esc(p.nombre) + '</td>' +
          '<td><label class="sr-only" for="pr-' + p.id + '">Precio de ' + esc(p.nombre) + '</label><input id="pr-' + p.id + '" type="number" min="1" step="1" value="' + p.precio + '"></td>' +
          '<td><label class="sr-only" for="st-' + p.id + '">Stock de ' + esc(p.nombre) + '</label><input id="st-' + p.id + '" type="number" min="0" step="1" value="' + p.stock + '"></td>' +
          '<td><button type="button" class="btn-small black guardar" data-id="' + p.id + '">Guardar</button></td></tr>';
      }).join('');
    });
  }
  $('a-pedidos').addEventListener('change', function (e) {
    var s = e.target.closest('select'); if (!s || !s.value) return;
    api('/api/admin/pedidos/' + s.getAttribute('data-cod'), { method: 'PATCH', body: JSON.stringify({ estado: s.value }) })
      .then(function (p) { aviso('Pedido ' + p.codigo + ' ahora está ' + p.estado + '.'); cargar(); }).catch(function (er) { aviso(er.message); });
  });
  $('a-productos').addEventListener('click', function (e) {
    var b = e.target.closest('.guardar'); if (!b) return; var id = b.getAttribute('data-id');
    api('/api/admin/productos/' + id, { method: 'PATCH', body: JSON.stringify({ precio: Number($('pr-' + id).value), stock: Number($('st-' + id).value) }) })
      .then(function (p) { aviso('Guardado: ' + p.nombre + ' (stock ' + p.stock + ').'); cargar(); }).catch(function (er) { aviso(er.message); });
  });
  mostrar();
});
