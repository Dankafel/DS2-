// Internacionalización básica ES/EN para navegación y pie de página.
// La preferencia se conserva entre páginas mediante localStorage.
(function () {
  'use strict';
  var T = {
    es: {
      'nav.inicio':'Inicio','nav.nosotros':'Nosotros','nav.objetivos':'Objetivos',
      'nav.avances':'Avances','nav.contacto':'Contacto','nav.justificacion':'Justificación',
      'nav.diapositivas':'Diapositivas','nav.wireframe':'Wireframe',
      'pie.mas':'Más','pie.pedido':'Mi pedido','pie.investigacion':'Investigación',
      'pie.estrategia':'Estrategia','pie.admin':'Admin','pie.idioma':'English'
    },
    en: {
      'nav.inicio':'Home','nav.nosotros':'About us','nav.objetivos':'Goals',
      'nav.avances':'Progress','nav.contacto':'Contact','nav.justificacion':'Design rationale',
      'nav.diapositivas':'Slides','nav.wireframe':'Wireframe',
      'pie.mas':'More','pie.pedido':'My order','pie.investigacion':'Research',
      'pie.estrategia':'Strategy','pie.admin':'Admin','pie.idioma':'Español'
    }
  };
  var lang = 'es';
  try {
    var saved = localStorage.getItem('lp_idioma');
    if (saved && Object.prototype.hasOwnProperty.call(T, saved)) lang = saved;
  } catch (e) {}

  function aplicar() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var translated = T[lang][node.getAttribute('data-i18n')];
      if (typeof translated === 'string') node.textContent = translated;
    });

    // Traducir también el menú aunque una página antigua no tenga data-i18n.
    var menu = {
      'index.html':'nav.inicio','nosotros.html':'nav.nosotros',
      'objetivos.html':'nav.objetivos','avances.html':'nav.avances',
      'contacto.html':'nav.contacto','justificacion.html':'nav.justificacion',
      'diapositivas.html':'nav.diapositivas','wireframe.html':'nav.wireframe',
      'pedido.html':'pie.pedido','investigacion.html':'pie.investigacion',
      'estrategia.html':'pie.estrategia','admin.html':'pie.admin'
    };
    document.querySelectorAll('.nav-icon-link').forEach(function (link) {
      var file = (link.getAttribute('href') || '').split('/').pop().split('?')[0];
      var key = menu[file];
      var label = link.querySelector('span');
      if (key && label) label.textContent = T[lang][key];
    });

    var button = document.getElementById('btn-idioma');
    if (button) {
      button.setAttribute('aria-label', lang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish');
      button.setAttribute('title', lang === 'es' ? 'Cambiar idioma a inglés' : 'Switch language to Spanish');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    aplicar();
    var button = document.getElementById('btn-idioma');
    if (button) button.addEventListener('click', function () {
      lang = lang === 'es' ? 'en' : 'es';
      try { localStorage.setItem('lp_idioma', lang); } catch (e) {}
      aplicar();
      document.dispatchEvent(new CustomEvent('lp:idioma-cambiado', { detail: { idioma: lang } }));
    });
  });
})();
