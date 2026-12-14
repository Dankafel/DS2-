document.addEventListener('DOMContentLoaded', function () {
  // Menú en celular y tablet: en pantallas de menos de 993 px los 8 enlaces no caben en la barra.
  // Se arma un menú lateral copiando los enlaces del menú principal (así no se repiten en cada página).
  var principal = document.getElementById('menu-principal');
  var boton = document.querySelector('.sidenav-trigger');
  // La tienda es una sección principal disponible desde todas las páginas.
  if (principal && !principal.querySelector('a[href="comprar.html"]')) {
    var comprar = document.createElement('li');
    comprar.innerHTML = '<a href="comprar.html" class="nav-icon-link"><i class="material-icons left" aria-hidden="true">shopping_bag</i><span>Comprar</span></a>';
    var wire = principal.querySelector('a[href="wireframe.html"]');
    if (wire && wire.parentElement) wire.parentElement.before(comprar); else principal.appendChild(comprar);
  }
  // Comprar debe quedar siempre inmediatamente después de Inicio.
  var enlaceComprar = principal && principal.querySelector('a[href="comprar.html"]');
  var enlaceInicio = principal && principal.querySelector('a[href="index.html"]');
  if (enlaceComprar && enlaceInicio && enlaceInicio.parentElement.nextElementSibling !== enlaceComprar.parentElement) {
    enlaceInicio.parentElement.after(enlaceComprar.parentElement);
  }
  if (location.pathname.endsWith('/comprar.html')) {
    var enlaceComprar = principal && principal.querySelector('a[href="comprar.html"]');
    if (enlaceComprar) { enlaceComprar.parentElement.classList.add('active'); enlaceComprar.setAttribute('aria-current','page'); }
  }

  if (principal && boton && window.M && M.Sidenav) {
    var lateral = document.createElement('ul');
    lateral.id = 'menu-movil';
    lateral.className = 'sidenav';
    lateral.setAttribute('aria-label', 'Menú de navegación');
    lateral.innerHTML = principal.innerHTML;
    document.body.appendChild(lateral);
    M.Sidenav.init(lateral, {
      onOpenEnd: function () {
        boton.setAttribute('aria-expanded', 'true');
        var primero = lateral.querySelector('a'); if (primero) primero.focus();
      },
      onCloseEnd: function () { boton.setAttribute('aria-expanded', 'false'); boton.focus(); }
    });
    // Cerrar con la tecla Escape
    document.addEventListener('keydown', function (e) {
      var menu = M.Sidenav.getInstance(lateral);
      if (e.key === 'Escape' && menu && menu.isOpen) menu.close();
    });
  }

  // Objetivos: los tres quedan desplegados y se pueden cerrar uno por uno
  M.Collapsible.init(document.querySelectorAll('.collapsible'), { accordion: false });

  // Avances: mostrar/ocultar detalle y cambiar color de la tarjeta
  document.querySelectorAll('.ver').forEach(function (a) {
    a.onclick = function (e) {
      e.preventDefault();
      var d = a.closest('.card').querySelector('.detalle');
      d.classList.toggle('hide');
    };
  });
  document.querySelectorAll('.color').forEach(function (a) {
    a.onclick = function (e) {
      e.preventDefault();
      a.closest('.card').classList.toggle("amber"); a.closest(".card").classList.toggle("lighten-3");
    };
  });

  // Contacto: validación básica
  var form = document.getElementById('form');
  if (!form) return;
  form.onsubmit = function (e) {
    e.preventDefault();
    var reglas = {
      nombre: [function (v) { return v.trim().length >= 3; }, 'Escribe tu nombre (mínimo 3 letras).'],
      correo: [function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, 'Escribe un correo válido.'],
      mensaje: [function (v) { return v.trim().length >= 10; }, 'El mensaje necesita al menos 10 caracteres.']
    };
    var ok = true;
    for (var id in reglas) {
      var campo = document.getElementById(id);
      var valido = reglas[id][0](campo.value);
      campo.parentNode.querySelector('.error').textContent = valido ? '' : reglas[id][1];
      if (!valido) ok = false;
    }
    if (ok) { M.toast({ html: 'Mensaje enviado. ¡Gracias!' }); form.reset(); M.updateTextFields(); }
  };
});
