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
    'Comprar':'Shop','Encuentra el repuesto que tu vehículo necesita':'Find the spare part your vehicle needs','Explora el catálogo, compara referencias y consulta la disponibilidad antes de realizar tu pedido.':'Browse the catalog, compare part numbers, and check availability before placing your order.','Inventario consultable':'Inventory lookup','Entrega estimada':'Estimated delivery','Atención del taller':'Workshop support','Tu taller virtual':'Your virtual workshop','Compra fácil y segura':'Easy and secure shopping','CATÁLOGO LOS PITS':'LOS PITS CATALOG','Repuestos disponibles':'Available spare parts','Busca por nombre y utiliza los filtros para encontrar la pieza adecuada.':'Search by name and use the filters to find the right part.','Seguir mi pedido':'Track my order','Los precios y existencias se consultan desde el catálogo del sistema. El pedido queda registrado para confirmación del taller; no se realiza un cobro en línea.':'Prices and stock are retrieved from the system catalog. The order is registered for workshop confirmation; no online payment is processed.','Repuestos para tu vehículo':'Spare parts for your vehicle','Buscar por nombre, referencia o categoría...':'Search by name, part number, or category...','English':'English','Español':'Spanish',

    'El taller virtual por preferencia en donde podrás encontrar lo necesario para tu vehiculo de manera facil en nuestro amplio catalogo con tan solo presionar un botón.':'Your preferred virtual workshop, where you can find everything your vehicle needs in our extensive catalog with just one click.',
    'Grupo 2 -- Univalle / Ing. de Sistemas -- tallervirtual@gmail.com':'Group 2 -- Univalle / Systems Engineering -- tallervirtual@gmail.com',
    'Reducir las problematicas a la hora de obtener componentes de naturaleza automotriz mediante virtualización de procesos para un manejo sencillo y eficaz, tanto de uso profesional como personal.':'Reduce the difficulties of obtaining automotive components by virtualizing processes for simple and efficient professional and personal use.',
    'Se tiene previsto para el año 2028 proveer un prototipo funcional de gestión automotriz con el fin de satisfacer las necesidades del publico objetivo a la hora de confirmar, analizar, comparar y realizar transacciones en un entorno digital unificado de caracter intuitivo.':'By 2028, we plan to provide a functional automotive management prototype that meets the target audience’s needs for confirming, analyzing, comparing, and completing transactions in an intuitive, unified digital environment.',
    'Diseñar un taller automotiz virtual capaz de replicar las funciones de su contraparte física para la reducción de costos, simplificación y gestión de tareas respectivamente.':'Design a virtual automotive workshop that replicates the functions of a physical workshop to reduce costs and simplify task management.',
    '1. Identificar las principales problemáticas que surgen durante los horarios de atención de un taller convencional.':'1. Identify the main problems that arise during the operating hours of a conventional workshop.',
    'Se busca conocer los inconvenientes más comunes en el horario de atención de un taller: compras de repuestos por Whatsapp o en persona, facturas sueltas, repuestos que se acaban en pleno servicio, compras duplicadas y precios sin comparar. Con esto se define qué debe resolver el aplicativo.':'This identifies common workshop problems: purchasing parts through WhatsApp or in person, loose invoices, parts running out during service, duplicate purchases, and prices that have not been compared. These findings define what the application should solve.',
    '2. Transferir los roles propios del taller a un ambiente digital para su correcta funcionalidad mediante el ajuste de tareas y automatización.':'2. Transfer the workshop’s roles to a digital environment by adapting and automating tasks.',
    'Se pasan las tareas del taller (consultar inventario, comprar repuestos, comparar precios por proveedor y llevar el estado de los pedidos) a una plataforma digital, automatizando lo que hoy se hace a mano para ahorrar tiempo y reducir errores y costos.':'Workshop tasks (checking inventory, purchasing parts, comparing supplier prices, and tracking orders) are moved to a digital platform, automating manual work to save time and reduce errors and costs.',
    '3. Apropiar una arquitectura virtual para acoplarse con los requerimientos principales del cliente.':'3. Adopt a virtual architecture that meets the customer’s main requirements.',
    'Se define una estructura del sistema (inventario, compras, proveedores y reportes) que muestre al cliente los repuestos disponibles, los proveedores con mejores precios y el estado de su pedido, de acuerdo con sus necesidades principales.':'The system structure (inventory, purchases, suppliers, and reports) presents available parts, suppliers with better prices, and order status according to customers’ main needs.',
    'Despues de investigar, el publico objetivo a tener en cuenta durante el desarrollo se trata de clientes que poseen dificultades a la hora de desplazarse de un punto a otro para solicitar información y tratar gastos/costos de los elementos a comprar. En cuanto al personal perteneciente a un taller, se adjunto al desarrollo del aplicativo buscar cubrir la falta de detalles extras que comunmente no se dan durante una transacción (por ejemplo, precio de envio, comparación de precios por proveedor y número de contacto de estos mismos.)':'The target audience includes customers who have difficulty traveling between locations to request information and discuss the costs of items they wish to buy. For workshop staff, the application aims to provide transaction details that are often missing, such as shipping costs, supplier price comparisons, and supplier contact information.',
    'Se identifico que, en muchos talleres, la compra de repuestos se maneja de manera informal: comunmente por Whatsapp, facturas sueltas o simplemente en persona con el vendedor. Esto genera problemas como: la falta de repuestos en pleno servicio, compras duplicadas y precios sin comparar. Se ha notado que la falta de información pertinente durante el proceso dificulta aun más calcular con exactitud los gastos. Por ende, el aplicativo de gestión virtual se enfoca en brindar un apartado capaz de resolver estos inconvenientes sin la necesidad de buscar información por medios externos.':'In many workshops, spare-part purchases are handled informally through WhatsApp, loose invoices, or in-person transactions. This can lead to parts running out during service, duplicate purchases, and uncompetitive prices. Missing information also makes costs difficult to calculate. The virtual management application aims to address these issues in one place.',
    'Debido a que las principales necesidades del cliente se centran en la visibilidad de la información que garantiza el taller y la optimización de procesos, el aplicativo opta por hacer visible la cantidad de repuestos disponibles antes de realizar una compra, además, especificar los proveedores con mayor accesibilidad respecto a precios. Ya que la transparencia con el cliente es una necesidad primordial, también se esta implementando un sistema que permita rastrear el estado actual de un pedido una vez confirmado el pago.':'Because customers need clear information and efficient processes, the application displays spare-part stock before purchase and identifies suppliers with accessible prices. To improve transparency, an order-tracking system is also being implemented so customers can check an order’s current status after confirmation.',
    'Público objetivo, problemática principal y necesidades del cliente documentados (ver tarjetas de arriba).':'Target audience, main problem, and customer needs documented (see the cards above).',
    'Aplicar y documentar encuestas y entrevistas con resultados y conclusiones.':'Conduct and document surveys and interviews, including results and conclusions.',
    'Bocetos a mano de las Pantallas 1 (Productos), 2 (Ficha de producto) y 4 (Carrito de compra), y wireframe a color con paleta y tipografía justificadas.':'Hand-drawn sketches of Screen 1 (Products), Screen 2 (Product details), and Screen 4 (Shopping cart), plus a color wireframe with a justified palette and typography.',
    'Elaborar el sitemap y los wireframes de las pantallas restantes (por ejemplo, la Pantalla 3, pedidos y administración).':'Create the sitemap and wireframes for the remaining screens (for example, Screen 3, orders, and administration).',
    'Prototipo funcional con tres pantallas conectadas (catálogo, ficha de producto y carrito): búsqueda, filtros por categoría, proveedor, disponibilidad y material, paginación, cantidades, finalizar pedido simulado y vista con dimensiones de celular.':'Functional prototype with three connected screens (catalog, product details, and cart): search, category/supplier/availability/material filters, pagination, quantities, simulated checkout, and a mobile-sized view.',
    'Planear y ejecutar pruebas de usabilidad con usuarios reales y registrar hallazgos y mejoras.':'Plan and conduct usability tests with real users, recording findings and improvements.',
    'Sitio en HTML, CSS y JavaScript con Materialize, menú de accesibilidad (contraste, tamaño de texto, lectura en voz alta), foco visible y pruebas de contraste en WebAIM.':'HTML, CSS, and JavaScript website using Materialize, an accessibility menu (contrast, text size, read-aloud), visible focus, and WebAIM contrast checks.',
    'Verificar en distintos dispositivos y navegadores, y auditar con WCAG (por ejemplo, Lighthouse y WAVE).':'Verify on different devices and browsers, and perform a WCAG audit (for example, with Lighthouse and WAVE).',
    'Validación de datos del formulario de contacto en el cliente.':'Client-side validation of the contact form.',
    'Validar y sanear entradas, usar HTTPS, proteger datos de usuarios, optimizar imágenes y medir tiempos de carga.':'Validate and sanitize inputs, use HTTPS, protect user data, optimize images, and measure loading times.',
    'Diseñar registro e inicio de sesión, roles, y un panel con métricas clave (productos, pedidos, usuarios).':'Design registration and sign-in, roles, and a dashboard with key metrics (products, orders, users).',
    'Identidad de marca definida: logo, eslogan, paleta de colores y tipografía.':'Brand identity defined: logo, slogan, color palette, and typography.',
    'Definir segmentación, canales de promoción, plan de lanzamiento y modelo de sostenibilidad a largo plazo.':'Define audience segments, promotion channels, a launch plan, and a long-term sustainability model.',
    'Prototipo de catálogo, ficha de producto y carrito disponible en la sección Wireframe, con vista de celular; faltan las demás pantallas y las pruebas de usabilidad.':'A catalog, product-details, and cart prototype is available in the Wireframe section, including a mobile view; the remaining screens and usability tests are still outstanding.',
    'Se cuenta con la justificación de tipografía y color, las diapositivas de accesibilidad y los avances; faltan los resultados de investigación, pruebas de usabilidad e implementación técnica.':'Typography and color rationale, accessibility slides, and progress documentation are available; research results, usability tests, and technical implementation evidence remain outstanding.',
    'Sitio responsivo con accesibilidad; faltan seguridad, optimización y el panel de administración.':'Responsive and accessible website; security, optimization, and the administration panel remain outstanding.',
    'Solo se tiene la identidad de marca; falta el plan completo.':'Only the brand identity is currently available; the complete plan remains outstanding.',
    'Aplicar encuestas y entrevistas, y documentar los resultados (objetivo 1).':'Conduct surveys and interviews, and document the results (objective 1).',
    'Crear el sitemap y los wireframes de las pantallas restantes (objetivo 2).':'Create the sitemap and wireframes for the remaining screens (objective 2).',
    'La compra de repuestos automotrices puede implicar consultar varios proveedores, verificar manualmente la disponibilidad, comparar precios y confirmar los tiempos de entrega mediante llamadas, mensajes o visitas presenciales.':'Purchasing automotive spare parts can involve contacting several suppliers, manually checking availability, comparing prices, and confirming delivery times through calls, messages, or in-person visits.',
    'Cuando la información está dispersa, los compradores pueden perder tiempo, recibir información desactualizada, cometer errores al seleccionar referencias o tener dificultades para conocer el estado de sus pedidos.':'When information is scattered, buyers may waste time, receive outdated information, select incorrect part numbers, or struggle to check order status.',
    '¿Cómo podemos facilitar la búsqueda, comparación y adquisición de repuestos automotrices mediante una plataforma digital que permita consultar información clara, disponibilidad y seguimiento de pedidos?':'How can we make it easier to find, compare, and purchase automotive spare parts through a digital platform that provides clear information, availability, and order tracking?',
    'Comprender las necesidades de compradores de repuestos, talleres y administradores para diseñar una plataforma que simplifique el proceso de búsqueda, selección, compra y seguimiento de productos.':'Understand the needs of spare-parts buyers, workshops, and administrators to design a platform that simplifies product search, selection, purchase, and tracking.',
    'Para estructurar el estudio se utiliza un enfoque descriptivo, combinando técnicas cuantitativas y cualitativas.':'The study uses a descriptive approach that combines quantitative and qualitative techniques.',
    'Se recopiló un conjunto de 10 respuestas para analizar las necesidades de los posibles usuarios.':'A set of 10 responses was compiled to analyze the needs of potential users.',
    'El menú puede cambiarse entre español e inglés con el botón del pie de página; los precios usan formato colombiano y se muestra una referencia en dólares.':'The menu can be switched between Spanish and English using the footer button; prices use Colombian formatting and a reference in US dollars is displayed.',
    'Comisión pequeña por pedido confirmado a los proveedores y plan de suscripción opcional para talleres con reportes. No se muestran anuncios para no afectar la experiencia. Justificación: se cobra solo cuando el usuario recibe valor (pedido confirmado).':'A small commission is charged to suppliers for each confirmed order, with an optional subscription plan for workshops that need reports. No ads are shown, preserving the user experience. The model charges only when users receive value through a confirmed order.',
    'formulario de contacto, encuesta breve tras cada pedido entregado y revisión mensual.':'contact form, a short survey after each delivered order, and a monthly review.',
    'pruebas automáticas y pipeline en cada cambio, respaldo periódico del archivo de base de datos, actualización mensual de dependencias.':'automated tests and a pipeline for every change, periodic database-file backups, and monthly dependency updates.',
    'repetir pruebas de usabilidad cada trimestre y priorizar hallazgos en el tablero.':'repeat usability tests every quarter and prioritize findings on the board.',
    'Kanban con columnas «Por hacer · En progreso · En revisión (Pull Request) · Hecho» y límite de 2 tareas en progreso por persona. Enlace al tablero: https://trello.com/b/tzmUTVRC/los-pits-gestion-automotriz-online-%F0%9F%8F%8E%EF%B8%8F':'Kanban board with “To do · In progress · In review (Pull Request) · Done” columns and a limit of two tasks in progress per person. Board: https://trello.com/b/tzmUTVRC/los-pits-gestion-automotriz-online-%F0%9F%8F%8E%EF%B8%8F',
    'Autenticación de administrador con sesión firmada y vencimiento, límite de intentos, claves solo por variables de entorno, cabeceras de seguridad, escape de texto en el navegador, compresión gzip y caché de recursos estáticos. Los datos de contacto no se escriben en los registros.':'Administrator authentication with signed, expiring sessions; attempt limits; secrets stored only in environment variables; security headers; browser-side text escaping; gzip compression; and static-resource caching. Contact data is not written to logs.',
    'Explora el catálogo, compara referencias y consulta la disponibilidad antes de realizar tu pedido.':'Browse the catalog, compare part numbers, and check availability before placing your order.',
    'Busca por nombre y utiliza los filtros para encontrar la pieza adecuada.':'Search by name and use the filters to find the right part.',
    'Regístrate o inicia sesión para realizar la compra y consultar tus pedidos desde tu cuenta.':'Create an account or sign in to place an order and view your purchases.',
    'Todos tus pedidos asociados a tu cuenta, con su estado actualizado.':'All orders linked to your account, with their latest status.',
    '¿Quieres consultar tus pedidos sin volver a escribir códigos?':'Want to check your orders without entering codes again?',
    'Inicia sesión o crea tu cuenta al comprar':'Sign in or create an account when you shop',
    'Pedido guardado en el sistema. Aún no se realiza ningún cobro en línea: el taller te contactará para confirmar el pago.':'Your order has been saved. No online payment has been made; the workshop will contact you to confirm payment.',
    'Los precios y existencias se consultan desde el catálogo del sistema. El pedido queda registrado para confirmación del taller; no se realiza un cobro en línea.':'Prices and stock are retrieved from the system catalog. The order is registered for workshop confirmation; no online payment is processed.',
    'Asegúrate de que funcione bien en distintos tamaños de pantalla y orientaciones.':'Make sure it works well across different screen sizes and orientations.',
    'Ejemplos de sitios y plataformas accesibles':'Examples of accessible websites and platforms',
    'Aplicación de la paleta y la tipografía en la interfaz':'Applying the palette and typography to the interface',
    'Ejemplos de pruebas de contraste en WebAIM':'Examples of contrast tests in WebAIM',
    'El presente documento formaliza la selección y justificación de los criterios tipográficos implementados en la interfaz web del proyecto integrador, enfocado en el desarrollo de un prototipo digital para la gestión y virtualización de componentes automotrices. La propuesta visual busca equilibrar una estética profesional, moderna e intuitiva que facilite tanto el uso personal como profesional.':'This document formalizes the typography criteria implemented in the project interface, which focuses on a digital prototype for managing and virtualizing automotive components. The visual proposal balances a professional, modern, and intuitive appearance for both personal and professional use.',
    'Se seleccionaron dos familias tipográficas complementarias de Google Fonts:':'Two complementary Google Fonts families were selected:',
    'fuente geométrica de líneas firmes y limpias. Aporta identidad técnica e industrial, alineada con la naturaleza automotriz del sistema, y una jerarquía visual ordenada.':'A geometric typeface with clean, strong lines. It provides a technical, industrial identity aligned with the automotive nature of the system and creates a clear visual hierarchy.',
    'sans-serif humanista optimizada para pantallas. Ofrece buena lectura prolongada y evita la fatiga visual.':'A humanist sans-serif optimized for screens. It remains readable over long periods and helps prevent eye strain.',
    'ambas tipografías tienen una altura de la x amplia y aperturas generosas en caracteres clave, lo que evita confusiones en dispositivos móviles. La combinación de pesos distingue los elementos interactivos del contenido estático.':'Both typefaces have a generous x-height and open letterforms, reducing confusion on mobile devices. Their weight variations distinguish interactive elements from static content.',
    'el tamaño base de 16px cumple las directrices internacionales de accesibilidad web y permite leer sin hacer zoom.':'The 16px base size supports web accessibility guidance and allows users to read without zooming.',
    'Tu propio taller, al alcance de tu bolsillo.':'Your own workshop, within reach.'

  };
  // Motor estable: conserva siempre el texto original y traduce desde esa fuente.
  // Así no depende de invertir traducciones ni de volver a traducir texto ya cambiado.
  var originalText = new WeakMap();
  var originalAttrs = new WeakMap();
  var originalTitle = document.title;
  var lang = 'es';
  try {
    var saved = localStorage.getItem('lp_idioma');
    if (saved === 'en' || saved === 'es') lang = saved;
  } catch (e) {}

  function translated(source) {
    var key = String(source == null ? '' : source).trim();
    var value = D[key];
    if (!value) return source;
    var lead = (String(source).match(/^\\s*/) || [''])[0];
    var tail = (String(source).match(/\\s*$/) || [''])[0];
    return lead + value + tail;
  }

  function saveAttr(el, attr) {
    var values = originalAttrs.get(el);
    if (!values) { values = {}; originalAttrs.set(el, values); }
    if (!(attr in values)) values[attr] = el.getAttribute(attr);
    return values[attr];
  }

  function translateNode(node) {
    if (!node || !node.nodeValue || !node.nodeValue.trim()) return;
    if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    var source = originalText.get(node);
    var next = lang === 'en' ? translated(source) : source;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateElement(root) {
    if (!root) return;
    var doc = root.nodeType === 9 ? root : root.ownerDocument;
    if (!doc) return;
    var walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentElement;
        if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|CODE|PRE)$/i.test(p.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) translateNode(node);

    var elements = [];
    if (root.nodeType === 1) elements.push(root);
    if (root.querySelectorAll) elements = elements.concat(Array.from(root.querySelectorAll('*')));
    var attrs = ['placeholder', 'aria-label', 'title', 'alt'];
    elements.forEach(function (el) {
      attrs.forEach(function (attr) {
        if (!el.hasAttribute(attr)) return;
        var source = saveAttr(el, attr);
        if (source == null) return;
        var next = lang === 'en' ? translated(source) : source;
        if (el.getAttribute(attr) !== next) el.setAttribute(attr, next);
      });
    });
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    translateElement(document);
    document.title = lang === 'en' ? translated(originalTitle) : originalTitle;
    var btn = document.getElementById('btn-idioma');
    if (btn) {
      btn.textContent = lang === 'es' ? 'English' : 'Español';
      btn.setAttribute('aria-label', lang === 'es' ? 'Change language to English' : 'Cambiar idioma a español');
      btn.setAttribute('title', lang === 'es' ? 'Change language to English' : 'Cambiar idioma a español');
    }
    document.documentElement.setAttribute('data-language', lang);
  }

  function setLanguage(next) {
    if (next !== 'es' && next !== 'en') return;
    lang = next;
    try { localStorage.setItem('lp_idioma', lang); } catch (e) {}
    applyLanguage();
    document.dispatchEvent(new CustomEvent('lp:idioma-cambiado', { detail: { idioma: lang } }));
  }

  function init() {
    applyLanguage();
    // Traduce componentes que se agreguen después (catálogo, pedidos y panel).
    var observer = new MutationObserver(function (records) {
      records.forEach(function (record) {
        if (record.type === 'characterData') translateNode(record.target);
        record.addedNodes && record.addedNodes.forEach(function (added) {
          if (added.nodeType === 1) translateElement(added);
          else if (added.nodeType === 3) translateNode(added);
        });
      });
    });
    if (document.body) observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    // Listener directo al botón; además del listener delegado como respaldo.
    var button = document.getElementById('btn-idioma');
    if (button) button.addEventListener('click', function (event) {
      event.preventDefault();
      setLanguage(lang === 'es' ? 'en' : 'es');
    });
  }

  // Respaldo delegado por si el pie de página se renderiza después.
  document.addEventListener('click', function (event) {
    var target = event.target;
    var button = target && target.closest ? target.closest('#btn-idioma') : null;
    if (!button) return;
    if (button.dataset.lpBound === '1') return;
    event.preventDefault();
    setLanguage(lang === 'es' ? 'en' : 'es');
  }, true);

  window.LP_I18N = {
    setLanguage: setLanguage,
    getLanguage: function () { return lang; },
    translate: translateElement
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
