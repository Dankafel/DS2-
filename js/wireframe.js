/* wireframe.js: aplicación conectada a la API (/api/productos, /api/pedidos, /api/tasa)
   Si la API no responde se muestra un mensaje claro y se puede reintentar.
   Prototipo funcional con tres pantallas conectadas
   Pantalla 1 (Productos) -> Pantalla 2 (Ficha de producto) -> Pantalla 4 (Carrito de compra)
   Incluye filtro por proveedor y vista de celular. */
document.addEventListener('DOMContentLoaded', function () {
  var PROVEEDORES = [];
  var PRODUCTOS = [];
  var TASA = null;   // { cop_por_usd, fuente }
  var POR_PAGINA = 6;
  var estado = { pagina: 1, texto: '', categorias: [], proveedores: [], soloDisponibles: false, material: '', actual: null };
  var carrito = {};   // id -> cantidad
  var enviandoPedido = false;
  var pedidos = 0;
  var clienteToken = null, clienteActual = null;
  try { clienteToken = localStorage.getItem('lp_cliente_token'); clienteActual = JSON.parse(localStorage.getItem('lp_cliente') || 'null'); } catch (e) { clienteToken = null; clienteActual = null; }

  var $ = function (id) { return document.getElementById(id); };
  var pesos = function (n) { return '$' + n.toLocaleString('es-CO'); };
  var usd = function (n) {
    if (!TASA) return '';
    return '≈ US$ ' + (n / TASA.cop_por_usd).toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) +
      (TASA.fuente === 'externa' ? '' : ' (tasa de referencia)');
  };
  var porId = function (id) { return PRODUCTOS.filter(function (p) { return p.id === id; })[0]; };
  var grilla = $('grilla'), escenario = $('escenario'), dispositivo = $('dispositivo');

  // ---- Proveedores (casillas generadas a partir de los datos de la API) ----
  function pintarProveedores() {
    $('f-proveedores').innerHTML = PROVEEDORES.map(function (n) {
      return '<label><input type="checkbox" class="filled-in f-proveedor" value="' + esc(n) + '"><span>' + esc(n) + '</span></label>';
    }).join('');
  }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fotoSprite(p, extraClass) {
    return '<img class="' + (extraClass || '') + '" src="' + esc(p.imagen) + '" alt="' + esc(p.nombre) + '" loading="lazy">';
  }
  function aplicarFoto(elemento, p) { elemento.src = p.imagen; elemento.alt = p.nombre; }
  $('f-proveedores').addEventListener('change', function () { estado.proveedores = marcados('.f-proveedor'); estado.pagina = 1; render(); });

  // ---- Navegación entre pantallas ----
  var primera = true;
  function irA(n) {
    [1, 2, 4].forEach(function (k) { $('pantalla-' + k).hidden = (k !== n); });
    if (n === 1) render();
    if (n === 4) { $('c-contenido').hidden = false; $('c-ok').hidden = true; pintarCarrito(); }
    dispositivo.scrollTop = 0;
    if (!primera && !escenario.classList.contains('wf-celular')) escenario.scrollIntoView({ block: 'start' });
    var titulo = document.querySelector('#pantalla-' + n + ' .wf-h');
    if (titulo && !primera) titulo.focus({ preventScroll: true });
    primera = false;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ir]');
    if (b && $('app').contains(b)) irA(Number(b.getAttribute('data-ir')));
  });

  // ---- Aviso dentro de la aplicación (no se sale del marco del celular) ----
  var tAviso;
  function aviso(msg) {
    var a = $('wf-aviso'); a.textContent = msg; a.classList.add('visible');
    clearTimeout(tAviso); tAviso = setTimeout(function () { a.classList.remove('visible'); }, 2400);
  }

  // ---- Pantalla 1: filtros y catálogo ----
  function filtrar() {
    var t = estado.texto.trim().toLowerCase();
    return PRODUCTOS.filter(function (p) {
      return (!t || [p.nombre, p.ref, p.categoria, p.marca].some(function (v) { return String(v || '').toLowerCase().indexOf(t) !== -1; })) &&
             (!estado.categorias.length || estado.categorias.indexOf(p.categoria) !== -1) &&
             (!estado.proveedores.length || estado.proveedores.indexOf(p.proveedor) !== -1) &&
             (!estado.soloDisponibles || p.disponible) &&
             (!estado.material || p.material === estado.material);
    });
  }
  function render() {
    var lista = filtrar();
    var paginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
    if (estado.pagina > paginas) estado.pagina = paginas;
    var desde = (estado.pagina - 1) * POR_PAGINA;
    var visibles = lista.slice(desde, desde + POR_PAGINA);

    grilla.innerHTML = visibles.length ? visibles.map(function (p) {
      return '<div class="card producto">' +
        '<div class="card-image">' + fotoSprite(p, 'wf-foto-card') + '</div>' +
        '<div class="card-content"><span class="card-title">' + esc(p.nombre) + '</span>' +
        '<p>' + p.categoria + ' · ' + p.material + '</p>' +
        '<p class="prov">' + esc(p.proveedor) + '</p>' +
        '<p class="precio">' + pesos(p.precio) + '</p>' +
        '<span class="estado ' + (p.disponible ? 'ok' : 'no') + '">' + (p.disponible ? 'Disponible' : 'Agotado') + '</span></div>' +
        '<div class="card-action"><button type="button" class="btn black waves-effect ver-detalle" data-id="' + p.id + '" aria-label="Ver detalle de ' + p.nombre + '">Ver detalle</button></div>' +
        '</div>';
    }).join('') : '<p class="wf-vacio">No hay productos que coincidan con la búsqueda y los filtros.</p>';

    $('resultados').textContent = lista.length ? 'Mostrando ' + visibles.length + ' de ' + lista.length + ' productos.' : 'Sin resultados.';
    $('pag-actual').textContent = 'Página ' + estado.pagina + ' de ' + paginas;
    var prev = $('pag-prev'), next = $('pag-next');
    prev.disabled = estado.pagina <= 1;
    next.disabled = estado.pagina >= paginas;
    prev.querySelector('span').textContent = 'Pág. ' + Math.max(1, estado.pagina - 1);
    next.querySelector('span').textContent = 'Pág. ' + Math.min(paginas, estado.pagina + 1);
  }
  function marcados(clase) {
    return Array.prototype.filter.call(document.querySelectorAll(clase), function (x) { return x.checked; }).map(function (x) { return x.value; });
  }
  $('buscar').addEventListener('input', function (e) {
    estado.texto = e.target.value; estado.pagina = 1;
    if ($('pantalla-1').hidden) irA(1); else render();
  });
  document.querySelectorAll('.f-categoria').forEach(function (c) {
    c.addEventListener('change', function () { estado.categorias = marcados('.f-categoria'); estado.pagina = 1; render(); });
  });
  $('f-disponible').addEventListener('change', function (e) { estado.soloDisponibles = e.target.checked; estado.pagina = 1; render(); });
  $('f-material').addEventListener('change', function (e) { estado.material = e.target.value; estado.pagina = 1; render(); });
  $('f-limpiar').addEventListener('click', function () {
    document.querySelectorAll('.f-categoria, .f-proveedor, #f-disponible').forEach(function (c) { c.checked = false; });
    $('f-material').value = ''; $('buscar').value = '';
    estado.texto = ''; estado.categorias = []; estado.proveedores = []; estado.soloDisponibles = false; estado.material = ''; estado.pagina = 1;
    render();
  });
  $('pag-prev').addEventListener('click', function () { estado.pagina--; render(); });
  $('pag-next').addEventListener('click', function () { estado.pagina++; render(); });
  $('btn-filtros').addEventListener('click', function () {
    var abierto = $('filtros').classList.toggle('abierto');
    this.setAttribute('aria-expanded', abierto);
  });

  // ---- Pantalla 2: ficha de producto ----
  function abrirFicha(id) {
    var p = porId(id); estado.actual = id;
    $('p2-titulo').textContent = p.nombre;
    aplicarFoto($('f-img'), p);
    $('f-precio').textContent = pesos(p.precio);
    $('f-usd').textContent = usd(p.precio);
    $('f-ref').textContent = p.ref;
    $('f-marca').textContent = p.marca;
    $('f-material-txt').textContent = p.material;
    $('f-proveedor').textContent = p.proveedor;
    $('f-disp').textContent = p.disponible ? 'Disponible' : 'Agotado';
    $('f-entrega').textContent = p.disponible ? p.dias + ' días hábiles' : 'Por confirmar';
    $('f-desc').textContent = p.descripcion;
    $('f-cant').value = 1;
    $('f-cant').disabled = !p.disponible; $('f-menos').disabled = !p.disponible; $('f-mas').disabled = !p.disponible;
    $('f-agregar').disabled = !p.disponible;
    irA(2);
  }
  function cantidadFicha() {
    var v = parseInt($('f-cant').value, 10);
    return isNaN(v) ? 1 : Math.min(99, Math.max(1, v));
  }
  grilla.addEventListener('click', function (e) {
    var b = e.target.closest('.ver-detalle'); if (b) abrirFicha(Number(b.getAttribute('data-id')));
  });
  $('f-menos').addEventListener('click', function () { $('f-cant').value = Math.max(1, cantidadFicha() - 1); });
  $('f-mas').addEventListener('click', function () { $('f-cant').value = Math.min(99, cantidadFicha() + 1); });
  $('f-cant').addEventListener('change', function () { $('f-cant').value = cantidadFicha(); });
  $('f-agregar').addEventListener('click', function () {
    var p = porId(estado.actual), c = cantidadFicha();
    if ((carrito[p.id] || 0) + c > p.stock) {
      aviso('Solo quedan ' + p.stock + ' unidades de ' + p.nombre + (carrito[p.id] ? ' (ya tienes ' + carrito[p.id] + ' en el carrito)' : '') + '.');
      return;
    }
    carrito[p.id] = Math.min(99, (carrito[p.id] || 0) + c);
    actualizarCarrito();
    aviso(c + ' × ' + p.nombre + ' agregado al carrito');
  });

  // ---- Pantalla 4: carrito ----
  function totalItems() { return Object.keys(carrito).reduce(function (s, k) { return s + carrito[k]; }, 0); }
  function actualizarCarrito() {
    var n = totalItems();
    $('carrito-n').textContent = n;
    $('btn-carrito').setAttribute('aria-label', 'Carrito de compra, ' + n + (n === 1 ? ' producto' : ' productos'));
  }
  function pintarCarrito() {
    var ids = Object.keys(carrito), cont = $('c-lista'), total = 0;
    $('c-n').textContent = totalItems();
    $('c-finalizar').disabled = !ids.length || !clienteToken;
    $('c-vaciar').hidden = !ids.length;
    if (!ids.length) { cont.innerHTML = '<p class="wf-vacio">Tu carrito está vacío. Agrega productos desde el catálogo.</p>'; $('c-total').textContent = pesos(0); return; }
    cont.innerHTML = ids.map(function (k) {
      var p = porId(Number(k)), sub = p.precio * carrito[k]; total += sub;
      return '<div class="wf-linea">' +
        fotoSprite(p, 'wf-foto-linea') +
        '<div class="wf-linea-info"><strong>' + p.nombre + '</strong><span>Ref: ' + p.ref + '</span>' +
          '<div class="wf-cant-mini"><span class="et">Cant.:</span>' +
          '<button type="button" class="btn-flat wf-paso" data-acc="menos" data-id="' + k + '" aria-label="Disminuir cantidad de ' + p.nombre + '"><i class="material-icons" aria-hidden="true">remove</i></button>' +
          '<span class="n" aria-label="Cantidad: ' + carrito[k] + '">' + carrito[k] + '</span>' +
          '<button type="button" class="btn-flat wf-paso" data-acc="mas" data-id="' + k + '" aria-label="Aumentar cantidad de ' + p.nombre + '"><i class="material-icons" aria-hidden="true">add</i></button></div></div>' +
        '<div class="wf-linea-precio"><strong>' + pesos(sub) + '</strong>' +
          '<button type="button" class="btn-flat wf-paso" data-acc="quitar" data-id="' + k + '" aria-label="Quitar ' + p.nombre + ' del carrito"><i class="material-icons" aria-hidden="true">delete</i></button></div>' +
        '</div>';
    }).join('');
    $('c-total').textContent = pesos(total);
  }
  $('c-lista').addEventListener('click', function (e) {
    var b = e.target.closest('[data-acc]'); if (!b) return;
    var id = b.getAttribute('data-id'), acc = b.getAttribute('data-acc');
    if (acc === 'mas') { if (carrito[id] + 1 > porId(Number(id)).stock) { aviso('No hay más unidades disponibles de este producto.'); return; } carrito[id] = Math.min(99, carrito[id] + 1); }
    if (acc === 'menos') carrito[id]--;
    if (acc === 'quitar' || carrito[id] <= 0) delete carrito[id];
    actualizarCarrito(); pintarCarrito();
  });
  $('c-vaciar').addEventListener('click', function () { carrito = {}; actualizarCarrito(); pintarCarrito(); aviso('Carrito vaciado'); });
  $('c-seguir').addEventListener('click', function (e) {
    e.preventDefault();
    $('c-ok').hidden = true; $('c-contenido').hidden = false;
    $('c-errores').hidden = true; $('c-auth-error').textContent = '';
    irA(1);
    cargarProductos().catch(function () {});
  });
  $('c-datos').addEventListener('submit', function (e) { e.preventDefault(); });

  function pintarCuenta() {
    var activa = !!(clienteToken && clienteActual);
    $('c-auth-nombre').hidden = activa;
    $('c-auth-email').hidden = activa;
    $('c-auth-password').hidden = activa;
    $('c-auth-nombre').parentNode.hidden = activa;
    $('c-auth-email').parentNode.hidden = activa;
    $('c-auth-password').parentNode.hidden = activa;
    $('c-registrar').hidden = activa;
    $('c-login').hidden = activa;
    $('c-logout').hidden = !activa;
    $('c-auth-activa').hidden = !activa;
    $('c-auth-activa').textContent = activa ? 'Sesión iniciada como ' + clienteActual.nombre + ' (' + clienteActual.email + '). Tus pedidos quedarán asociados a esta cuenta.' : '';
    $('c-datos').hidden = !activa;
    $('c-cliente').value = activa ? clienteActual.nombre : '';
    $('c-correo').value = activa ? clienteActual.email : '';
    $('c-cliente').readOnly = activa;
    $('c-correo').readOnly = activa;
    $('c-finalizar').disabled = !Object.keys(carrito).length || !activa;
  }
  function autenticarCliente(modo) {
    var body = { email: $('c-auth-email').value.trim(), password: $('c-auth-password').value };
    if (modo === 'registro') body.nombre = $('c-auth-nombre').value.trim();
    var boton = modo === 'registro' ? $('c-registrar') : $('c-login');
    boton.disabled = true;
    fetch('/api/clientes/' + (modo === 'registro' ? 'registro' : 'login'), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (r) {
        if (!r.ok) throw new Error(r.j.error && r.j.error.mensaje || 'No fue posible iniciar sesión.');
        clienteToken = r.j.token; clienteActual = r.j.cliente;
        try { localStorage.setItem('lp_cliente_token', clienteToken); localStorage.setItem('lp_cliente', JSON.stringify(clienteActual)); }
        catch (e) { $('c-auth-error').textContent = 'La cuenta se creó, pero el navegador no permitió guardar la sesión. Inicia sesión de nuevo cuando regreses.'; }
        $('c-auth-error').textContent = '';
        $('c-auth-password').value = '';
        pintarCuenta(); pintarCarrito();
        aviso(modo === 'registro' ? 'Cuenta creada. Ya puedes finalizar tu pedido.' : 'Sesión iniciada. Ya puedes finalizar tu pedido.');
      }).catch(function (e) { $('c-auth-error').textContent = e.message || 'No pudimos conectar con el servidor.'; })
      .then(function () { boton.disabled = false; });
  }
  $('c-registrar').addEventListener('click', function () { autenticarCliente('registro'); });
  $('c-login').addEventListener('click', function () { autenticarCliente('login'); });
  $('c-logout').addEventListener('click', function () {
    clienteToken = null; clienteActual = null;
    try { localStorage.removeItem('lp_cliente_token'); localStorage.removeItem('lp_cliente'); } catch (e) {}
    pintarCuenta(); pintarCarrito();
  });
  pintarCuenta();
  // Comprueba la sesión guardada en el servidor al volver a abrir la página.
  if (clienteToken && clienteActual) {
    fetch('/api/clientes/pedidos', { headers: { Authorization: 'Bearer ' + clienteToken } })
      .then(function (r) { if (r.status === 401) throw new Error('sesion'); if (!r.ok) throw new Error('red'); return r.json(); })
      .catch(function (e) {
        if (e.message === 'sesion') {
          clienteToken = null; clienteActual = null;
          try { localStorage.removeItem('lp_cliente_token'); localStorage.removeItem('lp_cliente'); } catch (x) {}
          pintarCuenta(); pintarCarrito();
          $('c-auth-error').textContent = 'Tu sesión venció. Inicia sesión con tu correo y contraseña para continuar.';
        }
      });
  }
  function mostrarErrores(lista) {
    var c = $('c-errores');
    c.innerHTML = lista.length ? '<ul>' + lista.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') + '</ul>' : '';
    c.hidden = !lista.length;
    if (lista.length) c.focus({ preventScroll: true });
  }
  $('c-finalizar').addEventListener('click', function () {
    var ids = Object.keys(carrito); if (!ids.length || enviandoPedido) return;
    var boton = this; enviandoPedido = true; boton.disabled = true;
    var cuerpo = {
      cliente: $('c-cliente').value, contacto: $('c-correo').value,
      lineas: ids.map(function (k) { return { producto_id: Number(k), cantidad: carrito[k] }; })
    };
    fetch('/api/pedidos', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + clienteToken }, body: JSON.stringify(cuerpo) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (r) {
        if (!r.ok) {
          var e = r.j.error || {};
          mostrarErrores(Array.isArray(e.detalle) ? e.detalle : [e.mensaje || 'No se pudo registrar el pedido.']);
          if (e.codigo === 'STOCK_INSUFICIENTE' || e.codigo === 'AGOTADO') cargarProductos();
          return;
        }
        mostrarErrores([]);
        var ped = r.j;
        $('c-ok-texto').textContent = 'Pedido ' + ped.codigo + ': ' + ped.lineas.length + (ped.lineas.length === 1 ? ' producto' : ' productos') +
          ' por ' + pesos(ped.total) + '. Entrega estimada en ' + ped.dias_entrega + ' días hábiles. Puedes consultar este pedido y los anteriores en la sección Mi pedido de tu cuenta.';
        $('c-seguir').href = 'pedido.html';
        carrito = {}; actualizarCarrito();
        cargarProductos().catch(function () { aviso('Pedido guardado. No se pudo actualizar el inventario; vuelve a cargar el catálogo.'); });
        $('c-contenido').hidden = true; $('c-ok').hidden = false;
        dispositivo.scrollTop = 0; $('c-ok-titulo').focus({ preventScroll: true });
      })
      .catch(function () { mostrarErrores(['No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.']); })
      .then(function () { enviandoPedido = false; boton.disabled = !Object.keys(carrito).length || !clienteToken; });
  });

  // ---- Vista de celular ----
  $('btn-celular').addEventListener('click', function () {
    var on = escenario.classList.toggle('wf-celular');
    this.setAttribute('aria-pressed', on);
    $('btn-celular-txt').textContent = on ? 'Ver como escritorio' : 'Ver como celular';
    $('wf-medida').textContent = on ? 'Vista de celular (390 × 760 px)' : 'Vista de escritorio';
    this.querySelector('i').textContent = on ? 'desktop_windows' : 'smartphone';
    dispositivo.scrollTop = 0;
    if (on) escenario.scrollIntoView({ block: 'start' });
  });

  // ---- Carga de datos desde la API ----
  function cargarProductos() {
    return fetch('/api/productos').then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (l) {
      PRODUCTOS = l;
      if (!$('pantalla-1').hidden) render();
    });
  }
  function iniciar() {
    $('resultados').textContent = 'Cargando productos…';
    Promise.all([
      cargarProductos(),
      fetch('/api/proveedores').then(function (r) { return r.json(); }).then(function (l) { PROVEEDORES = l.map(function (x) { return x.nombre; }); pintarProveedores(); }),
      fetch('/api/tasa').then(function (r) { return r.json(); }).then(function (t) { TASA = t; }).catch(function () { TASA = null; })
    ]).then(function () { irA(1); }).catch(function () {
      grilla.innerHTML = '<p class="wf-vacio">No pudimos cargar el catálogo. <button type="button" class="btn-flat" id="reintentar">Reintentar</button></p>';
      $('reintentar').onclick = iniciar;
      $('resultados').textContent = 'Error al cargar.';
    });
  }
  iniciar(); actualizarCarrito();
});
