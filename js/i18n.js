/* Los Pits · Internacionalización ES/EN
 * Traduce texto estático y contenido insertado dinámicamente en las páginas.
 * Mantiene el idioma elegido entre páginas y actualiza etiquetas accesibles.
 */
(function () {
  'use strict';
  var D = {
    'Saltar al contenido':'Skip to content','Abrir menú de navegación':'Open navigation menu',
    'Inicio':'Home','Nosotros':'About us','Objetivos':'Goals','Avances':'Progress',
    'Contacto':'Contact','Justificación':'Design rationale','Diapositivas':'Slides',
    'Wireframe':'Wireframe','Mi pedido':'My order','Investigación':'Research',
    'Estrategia':'Strategy','Admin':'Admin','Más':'More',
    '¿Quiénes somos?':'Who are we?','Gestion Automotriz Online':'Online Automotive Management',
    'Panel de administración':'Administration panel','Usuario':'Username','Contraseña':'Password',
    'Entrar':'Sign in','Cerrar sesión':'Sign out','Métricas clave':'Key metrics',
    'Pedidos':'Orders','Código':'Code','Cliente':'Customer','Total':'Total','Estado':'Status',
    'Cambiar a':'Change to','Inventario':'Inventory','Referencia':'Reference','Producto':'Product',
    'Precio (COP)':'Price (COP)','Stock':'Stock','Guardar':'Save',
    'Avances':'Progress','Público Objetivo [COMPLETADO]':'Target audience [COMPLETED]',
    'Publico Objetivo [COMPLETADO]':'Target audience [COMPLETED]',
    'Problematica Principal [COMPLETADO]':'Main problem [COMPLETED]',
    'Necesidades del cliente [EN PROGRESO]':'Customer needs [IN PROGRESS]',
    'Ver detalle':'View details','Destacar':'Highlight','Avance por objetivos específicos':'Progress by specific objectives',
    'Estado general del proyecto frente a los siete objetivos específicos. Los porcentajes son estimados del equipo según lo realizado hasta la fecha.':'Overall project status against the seven specific objectives. Percentages are team estimates based on work completed to date.',
    'Hecho:':'Completed:','Falta:':'Remaining:','Avance:':'Progress:',
    'Resultados esperados':'Expected results','Resultado':'Result','Situación actual':'Current status',
    'Próximos pasos':'Next steps','EN PROGRESO':'IN PROGRESS','POR INICIAR':'NOT STARTED',
    'Nuestros Objetivos':'Our goals','Objetivo general':'General objective','Objetivos específicos':'Specific objectives',
    'Contacto':'Contact','[Dudas, reclamos y sugerencias]':'[Questions, complaints and suggestions]',
    'Nombre':'Name','Correo':'Email','Mensaje':'Message','Enviar':'Send',
    'Seguimiento de mi pedido':'Track my order',
    'Escribe el código que recibiste al finalizar el pedido (por ejemplo PED-1001) y el correo que usaste.':'Enter the code you received after placing your order (for example, PED-1001) and the email address you used.',
    'Código del pedido':'Order code','Consultar':'Search','Pedido':'Order',
    '· Total':'· Total','Avisos de cambios de estado':'Order status notifications',
    'Si activas las notificaciones, el navegador te avisa cuando el taller confirme, entregue o cancele tu pedido (mientras esta página esté abierta).':'If you enable notifications, your browser will alert you when the shop confirms, delivers, or cancels your order (while this page remains open).',
    'Activar notificaciones':'Enable notifications',
    'Un poco de nuestra filosofía':'A little about our philosophy','Misión':'Mission','Visión':'Vision',
    'Nuestro equipo':'Our team','Diseñador de software y Soporte técnico':'Software designer and technical support',
    'Coordinador de requerimientos, Evaluador de procesos y Analista de software':'Requirements coordinator, process evaluator, and software analyst',
    'Diapositivas del Proyecto':'Project slides',
    '¿Cómo se ve reflejada la accesibilidad en interfaces de usuario?':'How is accessibility reflected in user interfaces?',
    'Contraste y percepción visual':'Contrast and visual perception','Contraste suficiente:':'Sufficient contrast:',
    'No depender solo del color:':'Do not rely on color alone:','Tipografía legible:':'Readable typography:',
    'Asegura que el texto y los elementos interactivos destaquen frente al fondo para personas con baja visión.':'Ensure text and interactive elements stand out from the background for people with low vision.',
    'Combina colores con etiquetas, iconos o texto para transmitir estados (como errores o alertas).':'Combine colors with labels, icons, or text to communicate states such as errors or alerts.',
    'Usa fuentes claras, tamaños escalables y una jerarquía visual bien definida.':'Use clear fonts, scalable sizes, and a well-defined visual hierarchy.',
    'Navegación y estructura':'Navigation and structure','Acceso por teclado:':'Keyboard access:',
    'Permite navegar, activar controles y mover el foco de forma lógica sin necesidad de ratón.':'Allow users to navigate, activate controls, and move focus logically without a mouse.',
    'Estructura semántica y jerarquía:':'Semantic structure and hierarchy:',
    'Organiza encabezados, listas y regiones de forma predecible para facilitar el uso de lectores de pantalla.':'Organize headings, lists, and regions predictably to support screen-reader users.',
    'Áreas táctiles amplias:':'Large touch targets:',
    'Dale a botones y enlaces un tamaño y una separación suficientes para evitar toques accidentales.':'Give buttons and links enough size and spacing to prevent accidental taps.',
    'Jerarquía visual y orden:':'Visual hierarchy and order:',
    'Destaca lo importante y agrupa elementos relacionados con suficiente espacio en blanco.':'Emphasize important content and group related elements with enough whitespace.',
    'Simplicidad y patrones conocidos:':'Simplicity and familiar patterns:',
    'Evita saturar la pantalla y apóyate en convenciones familiares para que el uso sea intuitivo.':'Avoid cluttering the screen and use familiar conventions to make it intuitive.',
    'Retroalimentación y prevención de errores:':'Feedback and error prevention:',
    'Confirma las acciones del usuario al instante y permite deshacer o corregir errores con facilidad.':'Confirm user actions immediately and make errors easy to undo or correct.',
    'Diseño adaptable:':'Responsive design:','Asegúrate de que funcione bien en distintos tamaños de pantalla y orientaciones.':'Make sure it works well across screen sizes and orientations.',
    '¿Qué prácticas se deben aplicar para cumplir con las normas?':'What practices should be followed to meet the standards?',
    'Ejemplos de accesibilidad':'Accessibility examples','Ejemplos de sitios y plataformas accesibles':'Examples of accessible websites and platforms',
    'Incluye subtítulos en videos, alto contraste, navegación por teclado con Tab y compatibilidad con tecnologías de asistencia.':'Includes video captions, high contrast, Tab-key navigation, and compatibility with assistive technologies.',
    'Ofrece navegación por teclado, botón para regresar al inicio, imágenes y videos de gran tamaño, y ajuste de tamaño de texto.':'Provides keyboard navigation, a back-to-top button, large images and videos, and adjustable text size.',
    'Aplica pautas WCAG 2.0 y 2.1, permite personalizar colores, tamaño de texto y narración, y usa frases cortas y fuentes claras compatibles con lectores de pantalla.':'Follows WCAG 2.0 and 2.1 guidelines, allows color, text-size, and narration customization, and uses short sentences and clear screen-reader-friendly fonts.',
    'Combina fuentes amplias y alto contraste con navegación por teclado, videos en lengua de señas y facturas en Braille.':'Combines large fonts and high contrast with keyboard navigation, sign-language videos, and Braille bills.',
    'Marketing, sostenibilidad y métricas':'Marketing, sustainability, and metrics',
    'Plan de marketing básico':'Basic marketing plan','Público:':'Audience:',
    'talleres independientes y propietarios de vehículos en Cali y alrededores.':'independent repair shops and vehicle owners in Cali and nearby areas.',
    'Canales:':'Channels:','Lanzamiento:':'Launch:','Mensaje:':'Message:',
    'piloto con 3–5 talleres, descuento de bienvenida, recolección de opiniones durante 30 días.':'pilot with 3–5 repair shops, a welcome discount, and feedback collection over 30 days.',
    '«Encuentra el repuesto, mira si hay stock y sigue tu pedido, sin salir del taller».':'“Find the part, check stock, and track your order without leaving the shop.”',
    'Modelo de monetización (si aplica)':'Monetization model (if applicable)',
    'Estrategia de sostenibilidad':'Sustainability strategy','Retroalimentación:':'Feedback:',
    'Mantenimiento técnico:':'Technical maintenance:','Mejora continua del diseño:':'Continuous design improvement:',
    'Métricas de éxito':'Success metrics','Métrica':'Metric','Por qué importa':'Why it matters',
    'Meta inicial':'Initial target','Dónde se mide':'Where it is measured',
    'Pedidos completados / sesiones con carrito':'Completed orders / cart sessions',
    'Indica si el recorrido principal funciona':'Indicates whether the main user journey works',
    'Tasa de cancelación':'Cancellation rate','Detecta problemas de stock o expectativas':'Detects stock or expectation issues',
    'Clientes que repiten en 30 días':'Repeat customers within 30 days','Retención':'Retention',
    'Satisfacción (encuesta 1–5)':'Satisfaction (1–5 survey)','Percepción del servicio':'Service perception',
    'Encuesta posterior al pedido':'Post-order survey','Panel de administración':'Administration panel',
    'Metodología ágil: cómo se usó':'Agile methodology: how it was used',
    'Se crearon historias a partir de las personas.':'User stories were created from the personas.',
    'Cada historia se convirtió en una rama y un Pull Request.':'Each story became a branch and a pull request.',
    'Una persona distinta revisa antes de integrar.':'A different team member reviews each change before merging.',
    'El pipeline debe estar en verde para pasar a «Hecho».':'The pipeline must be green before a task is marked as “Done.”',
    'Cada semana se revisa el tablero y se ajusta la prioridad.':'The board is reviewed and priorities are adjusted every week.',
    'Seguridad y rendimiento':'Security and performance','Localización':'Localization',
    'Investigación UX · Los Pits':'UX research · Los Pits',
    'Diseñando una mejor experiencia para comprar repuestos':'Designing a better spare-parts shopping experience',
    'Conocemos las necesidades, identificamos oportunidades y evaluamos el recorrido de compra para construir una plataforma automotriz más clara y útil.':'We learn about users’ needs, identify opportunities, and evaluate the shopping journey to build a clearer, more useful automotive platform.',
    'Usuarios':'Users','Hallazgos':'Findings','Usabilidad':'Usability','CONTENIDO':'CONTENTS',
    'ESTUDIO DE EXPERIENCIA DE USUARIO':'USER EXPERIENCE STUDY','Investigación de usuarios':'User research',
    'Una mirada estructurada al problema, los perfiles y las oportunidades de diseño de Los Pits.':'A structured look at the problem, user profiles, and design opportunities for Los Pits.',
    'Identificación del problema':'Problem identification','Descripción del problema':'Problem description',
    'Pregunta de investigación':'Research question','Objetivo general':'General objective',
    'Objetivos específicos':'Specific objectives','Metodología de investigación':'Research methodology',
    'Técnica':'Method','Muestra':'Sample','Propósito':'Purpose','Resultado esperado':'Expected result',
    'Encuesta':'Survey','Entrevistas':'Interviews','Personas':'Personas','Benchmark':'Benchmark',
    'Prueba de usabilidad':'Usability test','Usuarios a los que se dirige el proyecto':'Project target users',
    'Propietarios de talleres automotrices.':'Automotive repair shop owners.',
    'Personas encargadas de comprar repuestos.':'People responsible for purchasing spare parts.',
    'Propietarios de vehículos particulares.':'Private vehicle owners.',
    'Administradores y responsables del inventario.':'Administrators and inventory managers.',
    'Resultados de las preguntas':'Question results','Pregunta':'Question','Respuesta':'Answer',
    'Cantidad':'Count','Porcentaje':'Percentage','Características más valoradas':'Most valued features',
    'Interpretación de la encuesta':'Survey interpretation','Conclusión:':'Conclusion:',
    'Síntesis de entrevistas':'Interview synthesis','Necesidad':'Need','Perfiles relacionados':'Related profiles',
    'Prioridad propuesta':'Proposed priority','Personas y arquetipos de usuario':'User personas and archetypes',
    'Análisis de competencia':'Competitor analysis','Alternativa':'Alternative','Fortalezas':'Strengths',
    'Limitaciones':'Limitations','Oportunidad para Los Pits':'Opportunity for Los Pits',
    'Factores de diferenciación propuestos':'Proposed differentiators','Mapa de empatía':'Empathy map',
    '¿Qué piensa y siente?':'What do they think and feel?','¿Qué ve?':'What do they see?',
    '¿Qué dice y hace?':'What do they say and do?','¿Qué escucha?':'What do they hear?',
    'Esfuerzos y resultados esperados':'Efforts and expected outcomes','Esfuerzos y frustraciones':'Efforts and frustrations',
    'Resultados deseados':'Desired outcomes','Mapa del recorrido del usuario':'User journey map',
    'Etapa':'Stage','Acción':'Action','Dificultad':'Difficulty','Solución propuesta':'Proposed solution',
    'Arquitectura de información':'Information architecture','Inicio:':'Home:',
    'Catálogo:':'Catalog:','Compra:':'Shopping:','Mi pedido:':'My order:',
    'Administración:':'Administration:','Información institucional:':'Company information:',
    'Pruebas de usabilidad':'Usability testing','Objetivo de la prueba':'Test objective',
    'Tarea propuesta':'Proposed task','Condiciones de la prueba':'Test conditions',
    'Resultados individuales':'Individual results','Usuario':'User','Resultado':'Result',
    'Tiempo':'Time','Mejora propuesta':'Proposed improvement','Indicadores':'Metrics',
    'Tasa de finalización de tareas':'Task completion rate','Tiempo promedio':'Average time',
    'Tareas parciales':'Partially completed tasks','Principales dificultades':'Main difficulties',
    'Interpretación':'Interpretation','Hallazgos y problemas identificados':'Findings and identified issues',
    'Evidencia':'Evidence','Impacto':'Impact','Prioridad':'Priority',
    'Propuestas de mejora':'Improvement proposals','Mejora':'Improvement',
    'Acción propuesta':'Proposed action','Criterio de aceptación':'Acceptance criteria',
    'Accesibilidad e inclusión':'Accessibility and inclusion',
    'Justificación tipografía y color':'Typography and color rationale',
    '1. Introducción y contexto del proyecto':'1. Introduction and project context',
    '2. Selección tipográfica y jerarquía visual':'2. Typography selection and visual hierarchy',
    'Tipografía primaria: Montserrat':'Primary typeface: Montserrat',
    'Tipografía secundaria: Source Sans 3':'Secondary typeface: Source Sans 3',
    'Pesos:':'Weights:','Uso:':'Usage:','Justificación:':'Rationale:',
    '3. Escala tipográfica implementada':'3. Implemented type scale',
    '4. Evaluación de accesibilidad y percepción visual':'4. Accessibility and visual perception assessment',
    'Legibilidad y contraste:':'Readability and contrast:',
    'Accesibilidad WCAG:':'WCAG accessibility:','Coherencia cromática y formal:':'Color and visual consistency:',
    '5. Paleta de colores':'5. Color palette','Organización de la paleta':'Palette organization',
    'Marca':'Brand','Texto fuerte':'Strong text','Fondo':'Background','Relleno':'Fill',
    '6. Logo y eslogan':'6. Logo and slogan',
    'Tu propio taller, al alcance de tu bolsillo.':'Your own workshop, within reach.',
    'Catálogo de productos':'Product catalog','Filtros':'Filters','Categoría':'Category',
    'Proveedor':'Supplier','Filtrado':'Filtering','Disponibilidad':'Availability',
    'Material:':'Material:','Todos':'All','Acero':'Steel','Aluminio':'Aluminum',
    'Caucho':'Rubber','Cerámica':'Ceramic','Hierro fundido':'Cast iron',
    'Limpiar filtros':'Clear filters','Ver como celular':'View as mobile',
    'Vista de escritorio':'Desktop view','Buscar...':'Search...',
    'Buscar productos':'Search products','Carrito de compra':'Shopping cart',
    'Pantalla 1: Productos':'Screen 1: Products','Pantalla 2: Ficha de producto':'Screen 2: Product details',
    'Pantalla 4: Carrito de compra':'Screen 4: Shopping cart',
    'Volver al catálogo':'Back to catalog','Seguir comprando':'Continue shopping',
    'Nº Ref.':'Ref. No.','Marca':'Brand','Tiempo de entrega':'Delivery time',
    'Cant.':'Qty.','Disminuir cantidad':'Decrease quantity','Aumentar cantidad':'Increase quantity',
    'Agregar al carrito':'Add to cart','Nº de productos:':'Number of items:',
    'Nombre completo':'Full name','Correo para el seguimiento':'Email for tracking',
    'Finalizar pedido':'Place order','Vaciar carrito':'Empty cart',
    'Pedido registrado':'Order placed','Ver el estado de mi pedido':'Track my order',
    'Volver al catálogo':'Back to catalog','Pantalla 1 (Productos)':'Screen 1 (Products)',
    'Pantalla 2 (Ficha de producto)':'Screen 2 (Product details)',
    'Pantalla 4 (Carrito de compra)':'Screen 4 (Shopping cart)',
    'Agregar':'Add','Eliminar':'Remove','Cancelar':'Cancel','Aceptar':'Accept',
    'Comprar':'Shop','Encuentra el repuesto que tu vehículo necesita':'Find the spare part your vehicle needs','Explora el catálogo, compara referencias y consulta la disponibilidad antes de realizar tu pedido.':'Browse the catalog, compare part numbers, and check availability before placing your order.','Inventario consultable':'Inventory lookup','Entrega estimada':'Estimated delivery','Atención del taller':'Workshop support','Tu taller virtual':'Your virtual workshop','Compra fácil y segura':'Easy and secure shopping','CATÁLOGO LOS PITS':'LOS PITS CATALOG','Repuestos disponibles':'Available spare parts','Busca por nombre y utiliza los filtros para encontrar la pieza adecuada.':'Search by name and use the filters to find the right part.','Seguir mi pedido':'Track my order','Los precios y existencias se consultan desde el catálogo del sistema. El pedido queda registrado para confirmación del taller; no se realiza un cobro en línea.':'Prices and stock are retrieved from the system catalog. The order is registered for workshop confirmation; no online payment is processed.','Repuestos para tu vehículo':'Spare parts for your vehicle','Buscar por nombre, referencia o categoría...':'Search by name, part number, or category...','English':'English','Español':'Spanish'
  };
  var reverse = {};
  Object.keys(D).forEach(function (es) { reverse[D[es]] = es; });
  var lang = 'es';
  try {
    var saved = localStorage.getItem('lp_idioma');
    if (saved === 'en' || saved === 'es') lang = saved;
  } catch (e) {}

  function translateTextNode(node) {
    if (!node || !node.nodeValue || !node.nodeValue.trim()) return;
    var raw = node.nodeValue;
    var lead = (raw.match(/^\s*/) || [''])[0];
    var tail = (raw.match(/\s*$/) || [''])[0];
    var key = raw.trim();
    var value = lang === 'en' ? D[key] : reverse[key];
    if (value && value !== key) node.nodeValue = lead + value + tail;
  }
  function translateElement(root) {
    if (!root || root.nodeType !== 1 && root.nodeType !== 9) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE)$/i.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) translateTextNode(node);

    var attrs = ['placeholder','aria-label','title','alt'];
    root.querySelectorAll && root.querySelectorAll('*').forEach(function (el) {
      attrs.forEach(function (attr) {
        var value = el.getAttribute(attr);
        if (!value) return;
        var next = lang === 'en' ? D[value] : reverse[value];
        if (next) el.setAttribute(attr, next);
      });
    });
    if (root === document) {
      var title = document.title;
      var nextTitle = lang === 'en' ? D[title] : reverse[title];
      if (nextTitle) document.title = nextTitle;
    }
  }
  function apply() {
    document.documentElement.lang = lang;
    translateElement(document);
    var btn = document.getElementById('btn-idioma');
    if (btn) {
      btn.textContent = lang === 'es' ? 'English' : 'Español';
      btn.setAttribute('aria-label', lang === 'es' ? 'Change language to English' : 'Cambiar idioma a español');
      btn.setAttribute('title', btn.getAttribute('aria-label'));
    }
  }
  function iniciar() {
    apply();
    var observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === 'characterData') translateTextNode(record.target);
        record.addedNodes && record.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) translateElement(node);
          else if (node.nodeType === 3) translateTextNode(node);
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  document.addEventListener('click', function (event) {
    var btn = event.target.closest && event.target.closest('#btn-idioma');
    if (!btn) return;
    event.preventDefault();
    lang = lang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('lp_idioma', lang); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent('lp:idioma-cambiado', { detail: { idioma: lang } }));
  }, true);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar, { once: true });
  else iniciar();
})();