// Cambio básico de idioma (es/en) para menú, pie y mensajes comunes. Se recuerda en localStorage.
(function () {
  var T = {
    en: { 'nav.inicio': 'Home', 'nav.nosotros': 'About us', 'nav.objetivos': 'Goals', 'nav.avances': 'Progress', 'nav.contacto': 'Contact', 'nav.justificacion': 'Design rationale', 'nav.diapositivas': 'Slides', 'nav.wireframe': 'Shop',
      'pie.mas': 'More', 'pie.pedido': 'My order', 'pie.investigacion': 'Research', 'pie.estrategia': 'Strategy', 'pie.admin': 'Admin', 'pie.idioma': 'Español' },
    es: { 'nav.inicio': 'Inicio', 'nav.nosotros': 'Nosotros', 'nav.objetivos': 'Objetivos', 'nav.avances': 'Avances', 'nav.contacto': 'Contacto', 'nav.justificacion': 'Justificación', 'nav.diapositivas': 'Diapositivas', 'nav.wireframe': 'Wireframe',
      'pie.mas': 'Más', 'pie.pedido': 'Mi pedido', 'pie.investigacion': 'Investigación', 'pie.estrategia': 'Estrategia', 'pie.admin': 'Admin', 'pie.idioma': 'English' }
  };
  var lang = 'es'; try { lang = localStorage.getItem('lp_idioma') || 'es'; } catch (e) {}
  function aplicar() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (n) { n.textContent = T[lang][n.getAttribute('data-i18n')] || n.textContent; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    aplicar();
    var b = document.getElementById('btn-idioma');
    if (b) b.addEventListener('click', function () { lang = lang === 'es' ? 'en' : 'es'; try { localStorage.setItem('lp_idioma', lang); } catch (e) {} aplicar(); });
  });
})();
