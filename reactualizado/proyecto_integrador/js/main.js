document.addEventListener('DOMContentLoaded', function () {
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
