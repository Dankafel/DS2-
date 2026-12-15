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
    'Seguimiento de mi pedido':'My order tracking',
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
    'Pedido registrado':'Order placed','Ver el estado de mi pedido':'View my order status',
    'Volver al catálogo':'Back to catalog','Pantalla 1 (Productos)':'Screen 1 (Products)',
    'Pantalla 2 (Ficha de producto)':'Screen 2 (Product details)',
    'Pantalla 4 (Carrito de compra)':'Screen 4 (Shopping cart)',
    'Agregar':'Add','Eliminar':'Remove','Cancelar':'Cancel','Aceptar':'Accept',
    'Comprar':'Shop','Encuentra el repuesto que tu vehículo necesita':'Find the spare part your vehicle needs','Explora el catálogo, compara referencias y consulta la disponibilidad antes de realizar tu pedido.':'Browse the catalog, compare part numbers, and check availability before placing your order.','Inventario consultable':'Inventory lookup','Entrega estimada':'Estimated delivery','Atención del taller':'Workshop support','Tu taller virtual':'Your virtual workshop','Compra fácil y segura':'Easy and secure shopping','CATÁLOGO LOS PITS':'LOS PITS CATALOG','Repuestos disponibles':'Available spare parts','Busca por nombre y utiliza los filtros para encontrar la pieza adecuada.':'Search by name and use the filters to find the right part.','Seguir mi pedido':'Track my order','Los precios y existencias se consultan desde el catálogo del sistema. El pedido queda registrado para confirmación del taller; no se realiza un cobro en línea.':'Prices and stock are retrieved from the system catalog. The order is registered for workshop confirmation; no online payment is processed.','Repuestos para tu vehículo':'Spare parts for your vehicle','Buscar por nombre, referencia o categoría...':'Search by name, part number, or category...',
    // Inicio y pie de página
    '"El taller virtual por preferencia en donde podrás encontrar lo necesario para tu vehiculo de manera facil en nuestro amplio catalogo con tan solo presionar un botón."':'“The preferred virtual workshop where you will find everything your vehicle needs, easily, in our wide catalog, with just the press of a button.”',
    'Grupo 2 -- Univalle / Ing. de Sistemas -- tallervirtual@gmail.com':'Group 2 -- Univalle / Systems Engineering -- tallervirtual@gmail.com',
    // Menú de accesibilidad (se crea desde accesibilidad.js)
    'Menú de accesibilidad (CTRL+U)':'Accessibility menu (CTRL+U)','Abrir menú de accesibilidad (Ctrl+U)':'Open accessibility menu (Ctrl+U)',
    'Cerrar menú de accesibilidad':'Close accessibility menu','Leer página':'Read page','Detener lectura':'Stop reading',
    'Contraste +':'Contrast +','Contraste inteligente':'Smart contrast','Agrandar texto':'Enlarge text',
    'Espaciado de texto':'Text spacing','Ocultar imágenes':'Hide images','Apto para dislexia':'Dyslexia-friendly',
    'Cursor grande':'Large cursor','Información':'Information','Estructura de la página':'Page structure',
    'Altura de la línea':'Line height','Texto alineado':'Aligned text','Restablecer todo':'Reset all',
    '¿Cómo funciona?':'How does it work?','Atajos:':'Shortcuts:',
    'Pulsa una opción para activarla o desactivarla. Las opciones con barras (texto, altura de línea y alineación) cambian de nivel cada vez que las pulsas.':'Press an option to turn it on or off. Options with bars (text, line height, and alignment) change level each time you press them.',
    'Tus ajustes se guardan en este navegador y se mantienen al cambiar de página.':'Your settings are saved in this browser and kept when you change pages.',
    'Ctrl+U abre o cierra este menú y Esc lo cierra.':'Ctrl+U opens or closes this menu and Esc closes it.',
    'desactivado':'off','activado':'on','leyendo, pulsa para detener':'reading, press to stop','oculta':'hidden',
    'izquierda':'left','centro':'center','derecha':'right','justificado':'justified',
    // Nosotros
    'Reducir las problematicas a la hora de obtener componentes de naturaleza automotriz mediante virtualización de procesos para un manejo sencillo y eficaz, tanto de uso profesional como personal.':'Reduce the problems involved in obtaining automotive components through process virtualization, for simple and efficient handling, for both professional and personal use.',
    'Se tiene previsto para el año 2028 proveer un prototipo funcional de gestión automotriz con el fin de satisfacer las necesidades del publico objetivo a la hora de confirmar, analizar, comparar y realizar transacciones en un entorno digital unificado de caracter intuitivo.':'By 2028, we plan to deliver a functional automotive management prototype that meets the needs of the target audience when confirming, analyzing, comparing, and carrying out transactions in a unified, intuitive digital environment.',
    // Objetivos
    'Diseñar un taller automotiz virtual capaz de replicar las funciones de su contraparte física para la reducción de costos, simplificación y gestión de tareas respectivamente.':'Design a virtual automotive workshop able to replicate the functions of its physical counterpart, reducing costs and simplifying and managing tasks respectively.',
    '1. Identificar las principales problemáticas que surgen durante los horarios de atención de un taller convencional.':'1. Identify the main problems that arise during opening hours at a conventional workshop.',
    'Se busca conocer los inconvenientes más comunes en el horario de atención de un taller: compras de repuestos por Whatsapp o en persona, facturas sueltas, repuestos que se acaban en pleno servicio, compras duplicadas y precios sin comparar. Con esto se define qué debe resolver el aplicativo.':'The goal is to learn the most common issues during a workshop’s opening hours: spare-part purchases by WhatsApp or in person, loose invoices, parts running out in the middle of a job, duplicate purchases, and prices that are not compared. This defines what the application must solve.',
    '2. Transferir los roles propios del taller a un ambiente digital para su correcta funcionalidad mediante el ajuste de tareas y automatización.':'2. Transfer the workshop’s own roles to a digital environment for correct operation through task adjustment and automation.',
    'Se pasan las tareas del taller (consultar inventario, comprar repuestos, comparar precios por proveedor y llevar el estado de los pedidos) a una plataforma digital, automatizando lo que hoy se hace a mano para ahorrar tiempo y reducir errores y costos.':'The workshop’s tasks (checking inventory, buying parts, comparing prices by supplier, and tracking order status) are moved to a digital platform, automating what is done by hand today to save time and reduce errors and costs.',
    '3. Apropiar una arquitectura virtual para acoplarse con los requerimientos principales del cliente.':'3. Adopt a virtual architecture that fits the client’s main requirements.',
    'Se define una estructura del sistema (inventario, compras, proveedores y reportes) que muestre al cliente los repuestos disponibles, los proveedores con mejores precios y el estado de su pedido, de acuerdo con sus necesidades principales.':'A system structure is defined (inventory, purchasing, suppliers, and reports) that shows the customer the available parts, the suppliers with the best prices, and the status of their order, according to their main needs.',
    // Wireframe
    'Del boceto al prototipo funcional: el catálogo (Pantalla 1), la ficha de producto (Pantalla 2) y el carrito de compra (Pantalla 4) ya están conectados entre sí. Abajo están los bocetos originales y, a continuación, el prototipo con productos de prueba para la sustentación.':'From sketch to functional prototype: the catalog (Screen 1), the product page (Screen 2), and the shopping cart (Screen 4) are now connected. Below are the original sketches, followed by the prototype with test products for the presentation.',
    'Define el logo, la barra de búsqueda y el carrito en la parte superior; a la izquierda las categorías y los filtros; en el centro la cuadrícula de productos con su botón de detalle; y abajo la paginación.':'Defines the logo, search bar, and cart at the top; categories and filters on the left; the product grid with its detail button in the center; and pagination at the bottom.',
    'Muestra la imagen del producto y sus datos (nombre, número de referencia, precio, marca, material, disponibilidad y tiempo de entrega), con el campo de cantidad y el botón para agregar al carrito.':'Shows the product image and its details (name, part number, price, brand, material, availability, and delivery time), with the quantity field and the add-to-cart button.',
    'Lista cada producto del carrito con su imagen, nombre, referencia, cantidad y precio, e indica el número de productos, el total y el botón para finalizar el pedido.':'Lists each cart product with its image, name, reference, quantity, and price, and shows the number of items, the total, and the button to place the order.',
    'Prueba el flujo completo: busca y filtra productos (incluido el filtro por proveedor), abre una ficha, agrega al carrito, cambia cantidades y finaliza el pedido. El botón de abajo muestra la aplicación con dimensiones de celular.':'Try the full flow: search and filter products (including the supplier filter), open a product page, add to cart, change quantities, and place the order. The button below shows the app at mobile dimensions.',
    'Pedido guardado en el sistema. Aún no se realiza ningún cobro en línea: el taller te contactará para confirmar el pago.':'Order saved in the system. No online payment has been made yet: the workshop will contact you to confirm payment.',
    'Suspensión':'Suspension','Eléctrico':'Electrical','Carrocería':'Bodywork',
    'Pág. 1':'Pg. 1','Pág. 2':'Pg. 2','Página 1 de 2':'Page 1 of 2',
    // Comprar y Mi pedido
    'LOS PITS · REPUESTOS AUTOMOTRICES':'LOS PITS · AUTO PARTS','No pudimos cargar el catálogo.':'We could not load the catalog.',
    'Tu cuenta de Los Pits':'Your Los Pits account',
    'Regístrate o inicia sesión para realizar la compra y consultar tus pedidos desde tu cuenta.':'Sign up or sign in to place your order and check your orders from your account.',
    'Correo electrónico':'Email address','Contraseña (mínimo 8 caracteres)':'Password (minimum 8 characters)',
    'Todos tus pedidos asociados a tu cuenta, con su estado actualizado.':'All your orders linked to your account, with their updated status.',
    '¿Quieres consultar tus pedidos sin volver a escribir códigos?':'Want to check your orders without typing codes again?',
    'Inicia sesión o crea tu cuenta al comprar':'Sign in or create your account when you shop',
    'Activar sonido y notificaciones':'Enable sound and notifications',
    'Mis pedidos':'My orders','Cargando tus pedidos…':'Loading your orders…',
    'Accesorios':'Accessories','Error al cargar.':'Loading error.','Reintentar':'Retry',
    'Crear cuenta':'Create account','Ya tengo cuenta':'I already have an account',
    'Motor':'Engine','Freno':'Brake','Bocetos':'Sketches','Prototipo funcional':'Functional prototype',
    'Grupo':'Group',
    // Avances
    'Despues de investigar, el publico objetivo a tener en cuenta durante el desarrollo se trata de clientes que poseen dificultades a la hora de desplazarse de un punto a otro para solicitar información y tratar gastos/costos de los elementos a comprar. En cuanto al personal perteneciente a un taller, se adjunto al desarrollo del aplicativo buscar cubrir la falta de detalles extras que comunmente no se dan durante una transacción (por ejemplo, precio de envio, comparación de precios por proveedor y número de contacto de estos mismos.)':'After researching, the target audience to consider during development is made up of customers who have difficulty traveling from place to place to request information and discuss the expenses/costs of the items to buy. As for workshop staff, the development of the application aims to cover the lack of extra details that are not usually provided during a transaction (for example, shipping price, price comparison by supplier, and the suppliers’ contact numbers).',
    'Se identifico que, en muchos talleres, la compra de repuestos se maneja de manera informal: comunmente por Whatsapp, facturas sueltas o simplemente en persona con el vendedor. Esto genera problemas como: la falta de repuestos en pleno servicio, compras duplicadas y precios sin comparar. Se ha notado que la falta de información pertinente durante el proceso dificulta aun más calcular con exactitud los gastos. Por ende, el aplicativo de gestión virtual se enfoca en brindar un apartado capaz de resolver estos inconvenientes sin la necesidad de buscar información por medios externos.':'It was identified that, in many workshops, spare-part purchasing is handled informally: commonly through WhatsApp, loose invoices, or simply in person with the seller. This causes problems such as parts running out in the middle of a job, duplicate purchases, and prices that are not compared. It has been noticed that the lack of relevant information during the process makes it even harder to calculate expenses accurately. Therefore, the virtual management application focuses on providing a section able to solve these issues without having to look for information through external means.',
    'Debido a que las principales necesidades del cliente se centran en la visibilidad de la información que garantiza el taller y la optimización de procesos, el aplicativo opta por hacer visible la cantidad de repuestos disponibles antes de realizar una compra, además, especificar los proveedores con mayor accesibilidad respecto a precios. Ya que la transparencia con el cliente es una necesidad primordial, también se esta implementando un sistema que permita rastrear el estado actual de un pedido una vez confirmado el pago.':'Since the customer’s main needs center on the visibility of the information the workshop guarantees and on process optimization, the application chooses to show the number of available parts before a purchase is made and also to specify the suppliers with the best price accessibility. Since transparency with the customer is a primary need, a system is also being implemented to track the current status of an order once payment is confirmed.',
    'Objetivo 1: Investigación de usuarios [EN PROGRESO]':'Goal 1: User research [IN PROGRESS]',
    'Público objetivo, problemática principal y necesidades del cliente documentados (ver tarjetas de arriba).':'Target audience, main problem, and customer needs documented (see the cards above).',
    'Aplicar y documentar encuestas y entrevistas con resultados y conclusiones.':'Run and document surveys and interviews with results and conclusions.',
    'Objetivo 2: Arquitectura de información [EN PROGRESO]':'Goal 2: Information architecture [IN PROGRESS]',
    'Bocetos a mano de las Pantallas 1 (Productos), 2 (Ficha de producto) y 4 (Carrito de compra), y wireframe a color con paleta y tipografía justificadas.':'Hand-drawn sketches of Screens 1 (Products), 2 (Product details), and 4 (Shopping cart), and a color wireframe with a justified palette and typography.',
    'Elaborar el sitemap y los wireframes de las pantallas restantes (por ejemplo, la Pantalla 3, pedidos y administración).':'Create the sitemap and the wireframes for the remaining screens (for example, Screen 3, orders, and administration).',
    'Objetivo 3: Prototipo interactivo y pruebas de usabilidad [EN PROGRESO]':'Goal 3: Interactive prototype and usability testing [IN PROGRESS]',
    'Prototipo funcional con tres pantallas conectadas (catálogo, ficha de producto y carrito): búsqueda, filtros por categoría, proveedor, disponibilidad y material, paginación, cantidades, finalizar pedido simulado y vista con dimensiones de celular.':'Functional prototype with three connected screens (catalog, product page, and cart): search, filters by category, supplier, availability, and material, pagination, quantities, simulated order checkout, and a mobile-size view.',
    'Planear y ejecutar pruebas de usabilidad con usuarios reales y registrar hallazgos y mejoras.':'Plan and run usability tests with real users and record findings and improvements.',
    'Objetivo 4: Implementación web, diseño responsivo y accesibilidad [EN PROGRESO]':'Goal 4: Web implementation, responsive design, and accessibility [IN PROGRESS]',
    'Sitio en HTML, CSS y JavaScript con Materialize, menú de accesibilidad (contraste, tamaño de texto, lectura en voz alta), foco visible y pruebas de contraste en WebAIM.':'Site in HTML, CSS, and JavaScript with Materialize, accessibility menu (contrast, text size, read aloud), visible focus, and contrast tests in WebAIM.',
    'Verificar en distintos dispositivos y navegadores, y auditar con WCAG (por ejemplo, Lighthouse y WAVE).':'Verify on different devices and browsers, and audit against WCAG (for example, Lighthouse and WAVE).',
    'Objetivo 5: Seguridad básica y rendimiento [POR INICIAR]':'Goal 5: Basic security and performance [NOT STARTED]',
    'Validación de datos del formulario de contacto en el cliente.':'Client-side validation of the contact form data.',
    'Validar y sanear entradas, usar HTTPS, proteger datos de usuarios, optimizar imágenes y medir tiempos de carga.':'Validate and sanitize inputs, use HTTPS, protect user data, optimize images, and measure load times.',
    'Objetivo 6: Gestión de usuarios y panel de administración [POR INICIAR]':'Goal 6: User management and administration panel [NOT STARTED]',
    'Aún sin avance.':'No progress yet.',
    'Diseñar registro e inicio de sesión, roles, y un panel con métricas clave (productos, pedidos, usuarios).':'Design sign-up and sign-in, roles, and a panel with key metrics (products, orders, users).',
    'Objetivo 7: Estrategia de marketing y sostenibilidad [POR INICIAR]':'Goal 7: Marketing and sustainability strategy [NOT STARTED]',
    'Identidad de marca definida: logo, eslogan, paleta de colores y tipografía.':'Brand identity defined: logo, slogan, color palette, and typography.',
    'Definir segmentación, canales de promoción, plan de lanzamiento y modelo de sostenibilidad a largo plazo.':'Define segmentation, promotion channels, launch plan, and a long-term sustainability model.',
    'Avance: 0%':'Progress: 0%','Avance: 10%':'Progress: 10%','Avance: 50%':'Progress: 50%','Avance: 55%':'Progress: 55%','Avance: 65%':'Progress: 65%','Avance: 70%':'Progress: 70%',
    'Prototipo interactivo funcional':'Functional interactive prototype','Reporte detallado':'Detailed report',
    'Prototipo de catálogo, ficha de producto y carrito disponible en la sección Wireframe, con vista de celular; faltan las demás pantallas y las pruebas de usabilidad.':'Catalog, product page, and cart prototype available in the Wireframe section, with a mobile view; the remaining screens and the usability tests are still missing.',
    'Se cuenta con la justificación de tipografía y color, las diapositivas de accesibilidad y los avances; faltan los resultados de investigación, pruebas de usabilidad e implementación técnica.':'The typography and color rationale, the accessibility slides, and the progress report are done; the research results, usability tests, and technical implementation are still missing.',
    'Aplicación web funcional y optimizada':'Functional and optimized web application',
    'Sitio responsivo con accesibilidad; faltan seguridad, optimización y el panel de administración.':'Responsive site with accessibility; security, optimization, and the administration panel are still missing.',
    'Plan de marketing y sostenibilidad':'Marketing and sustainability plan',
    'Solo se tiene la identidad de marca; falta el plan completo.':'Only the brand identity exists; the full plan is still missing.',
    'Aplicar encuestas y entrevistas, y documentar los resultados (objetivo 1).':'Run surveys and interviews, and document the results (goal 1).',
    'Crear el sitemap y los wireframes de las pantallas restantes (objetivo 2).':'Create the sitemap and the wireframes for the remaining screens (goal 2).',
    'Realizar pruebas de usabilidad con usuarios reales sobre el prototipo (objetivo 3).':'Run usability tests with real users on the prototype (goal 3).',
    'Revisar compatibilidad entre navegadores y auditar accesibilidad (objetivo 4).':'Check cross-browser compatibility and audit accessibility (goal 4).',
    'Aplicar medidas de seguridad y optimizar el rendimiento (objetivo 5).':'Apply security measures and optimize performance (goal 5).',
    'Construir la gestión de usuarios y el panel de administración (objetivo 6).':'Build user management and the administration panel (goal 6).',
    'Redactar el plan de marketing y sostenibilidad (objetivo 7).':'Write the marketing and sustainability plan (goal 7).',
    // Justificación
    'El presente documento formaliza la selección y justificación de los criterios tipográficos implementados en la interfaz web del proyecto integrador, enfocado en el desarrollo de un prototipo digital para la gestión y virtualización de componentes automotrices. La propuesta visual busca equilibrar una estética profesional, moderna e intuitiva que facilite tanto el uso personal como profesional.':'This document formalizes the selection and justification of the typographic criteria implemented in the web interface of the integrative project, focused on developing a digital prototype for the management and virtualization of automotive components. The visual proposal seeks to balance a professional, modern, and intuitive look that makes both personal and professional use easier.',
    'Se seleccionaron dos familias tipográficas complementarias de Google Fonts:':'Two complementary type families from Google Fonts were selected:',
    'SemiBold (600) y Bold (700).':'SemiBold (600) and Bold (700).',
    'encabezados (H1 a H4), logotipo de la barra de navegación y títulos de tarjetas.':'headings (H1 to H4), navigation bar logo, and card titles.',
    'fuente geométrica de líneas firmes y limpias. Aporta identidad técnica e industrial, alineada con la naturaleza automotriz del sistema, y una jerarquía visual ordenada.':'geometric typeface with firm, clean lines. It provides a technical, industrial identity aligned with the automotive nature of the system, and an orderly visual hierarchy.',
    'Regular (400) y SemiBold (600).':'Regular (400) and SemiBold (600).',
    'texto de cuerpo, párrafos, etiquetas de formularios, botones y pie de página.':'body text, paragraphs, form labels, buttons, and footer.',
    'sans-serif humanista optimizada para pantallas. Ofrece buena lectura prolongada y evita la fatiga visual.':'humanist sans-serif optimized for screens. It offers good long-form readability and avoids eye strain.',
    'Nivel':'Level','Etiqueta / clase':'Tag / class','Tipografía':'Typeface','Tamaño':'Size','Interlineado':'Line spacing','Uso principal':'Main use',
    'Títulos principales de página':'Main page titles','Subtítulos de sección':'Section subtitles','Títulos de tarjetas y módulos':'Card and module titles',
    'Cuerpo de texto y formularios':'Body text and forms','Divisiones internas':'Internal divisions','Notas al pie y datos institucionales':'Footnotes and institutional data',
    'ambas tipografías tienen una altura de la x amplia y aperturas generosas en caracteres clave, lo que evita confusiones en dispositivos móviles. La combinación de pesos distingue los elementos interactivos del contenido estático.':'both typefaces have a large x-height and generous openings on key characters, which avoids confusion on mobile devices. The combination of weights distinguishes interactive elements from static content.',
    'el tamaño base de 16px cumple las directrices internacionales de accesibilidad web y permite leer sin hacer zoom.':'the 16px base size meets international web accessibility guidelines and allows reading without zooming.',
    'la tipografía contrasta bien con la paleta institucional roja (':'the typography contrasts well with the red institutional palette (',
    'de Materialize) y los fondos neutros, y mantiene una interfaz limpia y sin ruido visual.':'from Materialize) and neutral backgrounds, and keeps the interface clean and free of visual noise.',
    'Esta paleta de colores fue definida con la naturaleza de un garaje automotriz en mente, teniendo en cuenta el aspecto de uno físico trasladado a un espacio virtual para recrear esta misma experiencia en el usuario una vez que este familiarizado con el ambiente digital. El color rojo a parte de asemejarse a las cajas de herramientas que se utilizan en estos lugares, también refleja velocidad y potencia en este caso, colores como el negro reflejando precisión y fineza ademas del gris siendo el perfecto representante de los repuestos con los que se manejan diariamente.':'This color palette was defined with the nature of an automotive garage in mind, taking into account the look of a physical one moved into a virtual space to recreate that same experience for the user once they are familiar with the digital environment. Besides resembling the toolboxes used in these places, red also reflects speed and power; in this case, colors such as black reflect precision and finesse, and gray is the perfect representative of the parts handled every day.',
    'Se utilizo para elementos de identidad e interacción como la barra de navegación, los enlaces del menú, el banner y el pie de página. El contraste del texto blanco sobre este color es de 5,6:1.':'Used for identity and interaction elements such as the navigation bar, menu links, the banner, and the footer. The contrast of white text on this color is 5.6:1.',
    'Se utilizo para textos como encabezados, cuerpo y etiquetas sobre tarjetas blancas, y para botones y recuadros que hacen resaltar el texto blanco. El contraste sobre blanco es de 21:1':'Used for text such as headings, body, and labels on white cards, and for buttons and boxes that make white text stand out. The contrast on white is 21:1',
    'Se utilizo como fondo general del sitio, evocando el metal de los repuestos. El texto blanco sobre este color tiene un contraste de 6,6:1.':'Used as the site’s general background, evoking the metal of the parts. White text on this color has a contrast of 6.6:1.',
    'Se utilizo para tarjetas y paneles, y como color del texto sobre fondos oscuros (rojo, negro y gris). El contraste contra el negro es de 21:1.':'Used for cards and panels, and as the text color on dark backgrounds (red, black, and gray). The contrast against black is 21:1.',
    'Aplicación de la paleta y la tipografía en la interfaz':'Application of the palette and typography in the interface',
    'Ejemplos de pruebas de contraste en WebAIM':'Examples of contrast tests in WebAIM',
    '"Tu propio taller, al alcance de tu bolsillo."':'“Your own workshop, within reach.”',
    // Estrategia
    'WhatsApp Business (catálogo y atención), Instagram y Facebook (casos de reparación y ofertas), Google Business Profile y SEO local, alianzas con talleres y proveedores.':'WhatsApp Business (catalog and support), Instagram and Facebook (repair cases and offers), Google Business Profile and local SEO, partnerships with workshops and suppliers.',
    'Comisión pequeña por pedido confirmado a los proveedores y plan de suscripción opcional para talleres con reportes. No se muestran anuncios para no afectar la experiencia. Justificación: se cobra solo cuando el usuario recibe valor (pedido confirmado).':'Small commission per confirmed order charged to suppliers and an optional subscription plan for workshops with reports. No ads are shown so as not to affect the experience. Rationale: users are charged only when they receive value (confirmed order).',
    'formulario de contacto, encuesta breve tras cada pedido entregado y revisión mensual.':'contact form, short survey after each delivered order, and monthly review.',
    'pruebas automáticas y pipeline en cada cambio, respaldo periódico del archivo de base de datos, actualización mensual de dependencias.':'automated tests and a pipeline on every change, periodic backup of the database file, monthly dependency updates.',
    'repetir pruebas de usabilidad cada trimestre y priorizar hallazgos en el tablero.':'repeat usability tests every quarter and prioritize findings on the board.',
    'Panel (pedidos) y analítica':'Dashboard (orders) and analytics','Pedidos por correo':'Orders by email',
    'Kanban con columnas «Por hacer · En progreso · En revisión (Pull Request) · Hecho» y límite de 2 tareas en progreso por persona. Enlace al tablero: https://trello.com/b/tzmUTVRC/los-pits-gestion-automotriz-online-%F0%9F%8F%8E%EF%B8%8F':'Kanban with columns “To do · In progress · In review (Pull Request) · Done” and a limit of 2 tasks in progress per person. Board link: https://trello.com/b/tzmUTVRC/los-pits-gestion-automotriz-online-%F0%9F%8F%8E%EF%B8%8F',
    'Autenticación de administrador con sesión firmada y vencimiento, límite de intentos, claves solo por variables de entorno, cabeceras de seguridad, escape de texto en el navegador, compresión gzip y caché de recursos estáticos. Los datos de contacto no se escriben en los registros.':'Administrator authentication with signed, expiring sessions, attempt limits, keys only through environment variables, security headers, text escaping in the browser, gzip compression, and caching of static resources. Contact data is not written to the logs.',
    'El menú puede cambiarse entre español e inglés con el botón del pie de página; los precios usan formato colombiano y se muestra una referencia en dólares.':'The menu can be switched between Spanish and English with the footer button; prices use Colombian format and a dollar reference is shown.',
    // Investigación: encabezados y resumen
    '01 · Problema':'01 · Problem','02 · Metodología':'02 · Methodology','03 · Encuesta':'03 · Survey','04 · Entrevistas':'04 · Interviews',
    '05 · Personas':'05 · Personas','06 · Competencia':'06 · Competition','07 · Empatía':'07 · Empathy','08 · Recorrido':'08 · Journey',
    '09 · Arquitectura':'09 · Architecture','10 · Usabilidad':'10 · Usability','11 · Hallazgos':'11 · Findings','12 · Mejoras':'12 · Improvements',
    '10 participantes':'10 participants','4 perfiles':'4 profiles','4 arquetipos':'4 archetypes','5 usuarios':'5 users',
    'Investigación, análisis y evaluación de experiencia de usuario para el proyecto Los Pits - Gestión Automotriz Online.':'User experience research, analysis, and evaluation for the Los Pits project - Online Automotive Management.',
    'La compra de repuestos automotrices puede implicar consultar varios proveedores, verificar manualmente la disponibilidad, comparar precios y confirmar los tiempos de entrega mediante llamadas, mensajes o visitas presenciales.':'Buying automotive spare parts can involve checking with several suppliers, manually verifying availability, comparing prices, and confirming delivery times through calls, messages, or in-person visits.',
    'Cuando la información está dispersa, los compradores pueden perder tiempo, recibir información desactualizada, cometer errores al seleccionar referencias o tener dificultades para conocer el estado de sus pedidos.':'When information is scattered, buyers can waste time, receive outdated information, make mistakes when selecting part numbers, or have difficulty knowing the status of their orders.',
    '¿Cómo podemos facilitar la búsqueda, comparación y adquisición de repuestos automotrices mediante una plataforma digital que permita consultar información clara, disponibilidad y seguimiento de pedidos?':'How can we make it easier to search for, compare, and acquire automotive spare parts through a digital platform that provides clear information, availability, and order tracking?',
    'Comprender las necesidades de compradores de repuestos, talleres y administradores para diseñar una plataforma que simplifique el proceso de búsqueda, selección, compra y seguimiento de productos.':'Understand the needs of spare-part buyers, workshops, and administrators in order to design a platform that simplifies the process of searching for, selecting, buying, and tracking products.',
    'Identificar las dificultades frecuentes durante la búsqueda de repuestos.':'Identify common difficulties when searching for spare parts.',
    'Conocer los criterios utilizados para comparar proveedores.':'Learn the criteria used to compare suppliers.',
    'Identificar qué información necesita un comprador antes de realizar un pedido.':'Identify what information a buyer needs before placing an order.',
    'Reconocer las necesidades de seguimiento y control de inventario.':'Recognize tracking and inventory control needs.',
    'Evaluar la facilidad de uso del flujo de compra propuesto.':'Evaluate the ease of use of the proposed purchase flow.',
    'Proponer mejoras de diseño basadas en los hallazgos.':'Propose design improvements based on the findings.',
    'Para estructurar el estudio se utiliza un enfoque descriptivo, combinando técnicas cuantitativas y cualitativas.':'The study is structured with a descriptive approach, combining quantitative and qualitative techniques.',
    'Identificar tendencias y necesidades.':'Identify trends and needs.','Frecuencias y porcentajes.':'Frequencies and percentages.',
    'Comprender experiencias y dificultades.':'Understand experiences and difficulties.','Necesidades y motivaciones.':'Needs and motivations.',
    'Representar grupos de usuarios.':'Represent user groups.','Perfiles y escenarios de uso.':'Profiles and usage scenarios.',
    '3 tipos de alternativas':'3 types of alternatives','Comparar soluciones existentes.':'Compare existing solutions.',
    'Oportunidades de diferenciación.':'Differentiation opportunities.','Evaluar el flujo de compra.':'Evaluate the purchase flow.',
    'Éxito, tiempo y dificultades.':'Success, time, and difficulties.','5 participantes.':'5 participants.',
    // Investigación: encuesta
    'Se recopiló un conjunto de 10 respuestas para analizar las necesidades de los posibles usuarios.':'A set of 10 responses was collected to analyze the needs of potential users.',
    'Tamaño de muestra:':'Sample size:','Tipo de preguntas:':'Question types:','selección única y múltiple.':'single and multiple choice.','10 respuestas.':'10 responses.',
    '¿Dónde suele comprar repuestos?':'Where do you usually buy spare parts?','Tienda física':'Physical store','Página web':'Website',
    '¿Tiene dificultades para conocer la disponibilidad?':'Do you have difficulty knowing availability?',
    '¿Compara proveedores antes de comprar?':'Do you compare suppliers before buying?',
    '¿Ha experimentado retrasos en sus pedidos?':'Have you experienced delays in your orders?',
    '¿Considera importante hacer seguimiento?':'Do you consider tracking important?',
    '¿Es importante conocer el stock antes de comprar?':'Is it important to know the stock before buying?',
    '¿Usaría una plataforma como Los Pits?':'Would you use a platform like Los Pits?',
    'Sí':'Yes','Tal vez':'Maybe','Respuestas':'Responses',
    'En esta pregunta de selección múltiple, los participantes podían elegir varias características.':'In this multiple-choice question, participants could choose several features.',
    'Característica':'Feature','Porcentaje de participantes':'Percentage of participants',
    'Disponibilidad de inventario':'Inventory availability','Comparación de proveedores':'Supplier comparison','Seguimiento del pedido':'Order tracking',
    'Descripción clara del producto':'Clear product description','Facilidad para realizar pedidos':'Ease of placing orders',
    '9 de 10':'9 of 10','8 de 10':'8 of 10','7 de 10':'7 of 10','6 de 10':'6 of 10',
    'El 70 % utiliza WhatsApp como canal habitual de compra.':'70% use WhatsApp as their usual purchasing channel.',
    'El 80 % presenta dificultades para conocer la disponibilidad de los productos.':'80% have difficulty knowing product availability.',
    'El 90 % compara proveedores antes de realizar una compra.':'90% compare suppliers before making a purchase.',
    'El 80 % considera importante consultar el estado de los pedidos.':'80% consider it important to check order status.',
    'La disponibilidad de inventario es la característica con mayor valoración.':'Inventory availability is the highest-rated feature.',
    'la plataforma debería priorizar la consulta de inventario, la comparación de productos y proveedores, y el seguimiento del pedido.':'the platform should prioritize inventory lookup, product and supplier comparison, and order tracking.',
    // Investigación: entrevistas
    'Se entrevistaron cuatro perfiles para representar diferentes situaciones de uso y sintetizar sus necesidades y dificultades.':'Four profiles were interviewed to represent different usage situations and summarize their needs and difficulties.',
    'Entrevista 1: Carlos - Dueño de taller':'Interview 1: Carlos - Workshop owner',
    'Entrevista 2: Marta - Encargada de compras':'Interview 2: Marta - Purchasing manager',
    'Entrevista 3: Andrés - Propietario de vehículo':'Interview 3: Andrés - Vehicle owner',
    'Entrevista 4: Laura - Administradora':'Interview 4: Laura - Administrator',
    'Edad referencial:':'Reference age:','Contexto:':'Context:','Necesidad principal:':'Main need:','Dificultad identificada:':'Identified difficulty:',
    'Necesidad funcional:':'Functional need:','Oportunidad de diseño:':'Design opportunity:',
    '42 años.':'42 years old.','35 años.':'35 years old.','29 años.':'29 years old.','38 años.':'38 years old.',
    'administra un taller automotriz y compra repuestos frecuentemente.':'runs an automotive workshop and buys spare parts frequently.',
    'conseguir repuestos rápidamente.':'get spare parts quickly.',
    'consultar la disponibilidad en distintos proveedores consume tiempo.':'checking availability with different suppliers takes time.',
    'buscar productos, consultar stock y realizar pedidos.':'search for products, check stock, and place orders.',
    'catálogo con filtros sencillos y disponibilidad visible.':'catalog with simple filters and visible availability.',
    'gestiona las compras y cotizaciones de un taller.':'manages a workshop’s purchases and quotes.',
    'comparar precios y proveedores.':'compare prices and suppliers.',
    'la información de las cotizaciones queda dispersa en conversaciones.':'quote information ends up scattered across conversations.',
    'consultar características, precios y datos de proveedores.':'check features, prices, and supplier details.',
    'fichas de producto completas y resultados fáciles de comparar.':'complete product pages and results that are easy to compare.',
    'compra repuestos ocasionalmente y no tiene conocimientos técnicos avanzados.':'buys spare parts occasionally and has no advanced technical knowledge.',
    'entender qué producto necesita y cuánto cuesta.':'understand which product they need and how much it costs.',
    'algunas descripciones técnicas son difíciles de comprender.':'some technical descriptions are hard to understand.',
    'descripciones sencillas, fotografías y precios visibles.':'simple descriptions, photos, and visible prices.',
    'lenguaje claro, información organizada y confirmación de compra.':'clear language, organized information, and purchase confirmation.',
    'administra pedidos e inventario de una empresa de repuestos.':'manages orders and inventory for a spare-parts company.',
    'mantener organizada la operación.':'keep operations organized.',
    'actualizar inventario y revisar pedidos manualmente puede generar inconsistencias.':'updating inventory and reviewing orders manually can create inconsistencies.',
    'gestionar productos, consultar pedidos y actualizar existencias.':'manage products, check orders, and update stock.',
    'panel administrativo con estados y controles de inventario.':'administrative panel with statuses and inventory controls.',
    'Necesidad':'Need','Consultar disponibilidad':'Check availability','Administrar inventario':'Manage inventory','Alta':'High','Media':'Medium',
    'Carlos, Marta y Andrés':'Carlos, Marta, and Andrés','Comparar precios y proveedores':'Compare prices and suppliers','Carlos y Marta':'Carlos and Marta',
    'Comprender las características del producto':'Understand product features','Andrés y Marta':'Andrés and Marta','Consultar estados de pedidos':'Check order statuses',
    // Investigación: personas
    'Los siguientes perfiles representan arquetipos construidos a partir de las necesidades identificadas en la investigación.':'The following profiles represent archetypes built from the needs identified in the research.',
    'Persona 1: Carlos':'Persona 1: Carlos','Persona 2: Marta':'Persona 2: Marta','Persona 3: Andrés':'Persona 3: Andrés','Persona 4: Laura':'Persona 4: Laura',
    'Perfil:':'Profile:','Objetivo:':'Goal:','Frustración:':'Frustration:','Motivación:':'Motivation:','Funcionalidad prioritaria:':'Priority feature:',
    'dueño de taller.':'workshop owner.','conseguir repuestos rápidamente para atender a sus clientes.':'get spare parts quickly to serve their customers.',
    'perder tiempo consultando varios proveedores.':'wasting time checking several suppliers.','rapidez y disponibilidad.':'speed and availability.',
    'búsqueda y filtros de catálogo.':'catalog search and filters.',
    'encargada de compras.':'purchasing manager.','encontrar la mejor alternativa entre diferentes proveedores.':'find the best option among different suppliers.',
    'tener precios y cotizaciones dispersos.':'having scattered prices and quotes.','ahorro y organización.':'savings and organization.','comparación y seguimiento.':'comparison and tracking.',
    'propietario de vehículo.':'vehicle owner.','encontrar el repuesto adecuado sin complicaciones.':'find the right part without complications.',
    'no comprender las descripciones técnicas.':'not understanding the technical descriptions.','confianza y claridad.':'trust and clarity.','fichas detalladas y proceso sencillo.':'detailed product pages and a simple process.',
    'administradora de plataforma.':'platform administrator.','mantener el inventario y los pedidos organizados.':'keep inventory and orders organized.',
    'errores al actualizar información manualmente.':'errors when updating information manually.','control y eficiencia operativa.':'control and operational efficiency.','panel administrativo.':'administrative panel.',
    // Investigación: competencia y empatía
    'Se comparan tres tipos de alternativas que una persona puede utilizar para conseguir repuestos, identificando oportunidades de mejora para Los Pits.':'Three types of alternatives a person can use to get spare parts are compared, identifying improvement opportunities for Los Pits.',
    'Marketplaces generales':'General marketplaces','Amplia variedad de productos y vendedores.':'Wide variety of products and sellers.',
    'La compatibilidad y disponibilidad pueden variar según el vendedor.':'Compatibility and availability can vary by seller.',
    'Organizar la búsqueda por categorías y características automotrices.':'Organize the search by automotive categories and features.',
    'Tiendas especializadas en autopartes':'Specialized auto parts stores','Catálogo enfocado y conocimiento del sector.':'Focused catalog and industry knowledge.',
    'La experiencia y las herramientas de seguimiento dependen de cada tienda.':'The experience and tracking tools depend on each store.',
    'Ofrecer una experiencia de compra unificada.':'Offer a unified shopping experience.',
    'WhatsApp y catálogos PDF':'WhatsApp and PDF catalogs','Comunicación directa y atención personalizada.':'Direct communication and personalized service.',
    'La información puede quedar dispersa y requerir confirmaciones manuales.':'Information can end up scattered and require manual confirmations.',
    'Centralizar catálogo, pedidos y estados.':'Centralize catalog, orders, and statuses.',
    'Catálogo especializado en repuestos automotrices.':'Catalog specialized in automotive spare parts.','Información de disponibilidad visible.':'Visible availability information.',
    'Filtros para facilitar la búsqueda.':'Filters to make searching easier.','Información organizada de proveedores.':'Organized supplier information.',
    'Proceso de pedido sencillo.':'Simple ordering process.','Consulta del estado del pedido.':'Order status lookup.','Administración centralizada de inventario.':'Centralized inventory management.',
    'Se utiliza como referencia el perfil de Carlos, dueño de taller, para representar sus necesidades durante la compra de repuestos.':'Carlos’s profile, a workshop owner, is used as a reference to represent his needs when buying spare parts.',
    'Le preocupa pedir una referencia equivocada.':'He worries about ordering the wrong part number.',
    'Necesita atender a sus clientes a tiempo.':'He needs to serve his customers on time.','Busca proveedores confiables.':'He looks for reliable suppliers.','Compara varias cotizaciones.':'He compares several quotes.',
    'Catálogos de distintos proveedores.':'Catalogs from different suppliers.','Precios y referencias diferentes.':'Different prices and part numbers.',
    'Información de inventario que debe confirmar.':'Inventory information he must confirm.','Consulta repuestos por mensajería.':'Asks about parts by messaging.',
    'Confirma disponibilidad antes de comprar.':'Confirms availability before buying.','Recomendaciones de otros talleres.':'Recommendations from other workshops.',
    'Opiniones de clientes sobre tiempos de entrega.':'Customer opinions about delivery times.','Comentarios sobre proveedores.':'Comments about suppliers.',
    'Esfuerzos y frustraciones':'Efforts and frustrations','Consultar muchos proveedores.':'Checking many suppliers.','Encontrar productos desde un solo catálogo.':'Finding products from a single catalog.',
    'No conocer el stock.':'Not knowing the stock.','Consultar disponibilidad antes de pedir.':'Checking availability before ordering.',
    'Desconocer el estado del pedido.':'Not knowing the order status.','Consultar el seguimiento.':'Checking the tracking.',
    'Confundirse con referencias.':'Getting confused by part numbers.','Contar con descripciones claras.':'Having clear descriptions.',
    // Investigación: recorrido y arquitectura
    'Escenario: Carlos necesita comprar pastillas de freno para atender un vehículo en su taller.':'Scenario: Carlos needs to buy brake pads to service a vehicle at his workshop.',
    '1. Necesidad':'1. Need','2. Búsqueda':'2. Search','3. Comparación':'3. Comparison','4. Compra':'4. Purchase','5. Seguimiento':'5. Tracking',
    'Identifica el repuesto que requiere.':'Identifies the part he needs.','No conoce todas las referencias.':'He does not know all the part numbers.','Categorías y descripciones claras.':'Clear categories and descriptions.',
    'Explora el catálogo.':'Browses the catalog.','Demasiados productos.':'Too many products.','Buscador y filtros.':'Search bar and filters.',
    'Revisa precio y proveedor.':'Reviews price and supplier.','Información poco organizada.':'Poorly organized information.','Fichas de producto completas.':'Complete product pages.',
    'Agrega el producto y registra el pedido.':'Adds the product and registers the order.','Dudas al confirmar.':'Doubts when confirming.','Resumen y confirmación visual.':'Summary and visual confirmation.',
    'Consulta el estado del pedido.':'Checks the order status.','No sabe si fue confirmado.':'He does not know if it was confirmed.','Consulta mediante código y correo.':'Lookup by code and email.',
    'La estructura propuesta para Los Pits es la siguiente:':'The proposed structure for Los Pits is as follows:',
    'presentación y acceso a las funcionalidades.':'presentation and access to the features.','Categorías de repuestos.':'Spare-part categories.','Búsqueda y filtros.':'Search and filters.',
    'Ficha del producto.':'Product page.','Información del proveedor.':'Supplier information.','Formulario de pedido.':'Order form.','Confirmación.':'Confirmation.',
    'consulta de estado y seguimiento.':'status lookup and tracking.','Panel de métricas.':'Metrics panel.','Gestión de pedidos.':'Order management.',
    'Gestión de productos e inventario.':'Product and inventory management.','Nosotros, objetivos, avances, investigación y contacto.':'About us, goals, progress, research, and contact.',
    // Investigación: usabilidad
    'Se diseñó un escenario de prueba para evaluar si una persona puede encontrar un producto, identificar un proveedor, agregarlo al carrito y completar el registro del pedido.':'A test scenario was designed to evaluate whether a person can find a product, identify a supplier, add it to the cart, and complete the order registration.',
    'Evaluar la facilidad de navegación, comprensión de la información y claridad del proceso de compra.':'Evaluate ease of navigation, understanding of the information, and clarity of the purchase process.',
    'Encuentra unas pastillas de freno de un proveedor concreto, verifica la información del producto, agrégalas al carrito y finaliza el registro del pedido.':'Find brake pads from a specific supplier, check the product information, add them to the cart, and complete the order registration.',
    'El mismo escenario para todos.':'The same scenario for everyone.','Un dispositivo de navegación de escritorio como referencia.':'A desktop browsing device as a reference.',
    'Registro de tiempo y resultado de la tarea.':'Recording of time and task outcome.','Identificación de dificultades y oportunidades de mejora.':'Identification of difficulties and improvement opportunities.',
    'Completada':'Completed','Parcial':'Partial','Hallazgo':'Finding','Seguimiento':'Tracking','Carrito':'Cart','Formulario':'Form',
    'No identificó el filtro de proveedor al primer intento.':'Did not find the supplier filter on the first try.','Hacer más visible el filtro.':'Make the filter more visible.',
    'Dudó sobre si el producto se había agregado.':'Was unsure whether the product had been added.','Mostrar confirmación y contador del carrito.':'Show a confirmation and a cart counter.',
    'No se identificaron obstáculos importantes.':'No major obstacles were identified.','Mantener la estructura de navegación.':'Keep the navigation structure.',
    'No encontró fácilmente el proveedor solicitado.':'Did not easily find the requested supplier.','Destacar proveedor en filtros y resultados.':'Highlight the supplier in filters and results.',
    'Tuvo dudas al completar el formulario.':'Had doubts when completing the form.','Agregar instrucciones y ejemplos.':'Add instructions and examples.',
    '4 de 5 tareas completadas.':'4 of 5 tasks completed.','Calculado sobre las cinco sesiones.':'Calculated over the five sessions.','1 de 5':'1 of 5',
    'El participante no completó todo el flujo.':'The participant did not complete the full flow.','Filtros, carrito, proveedor y formulario.':'Filters, cart, supplier, and form.',
    'Cuatro de los cinco participantes completaron la tarea. El principal obstáculo estuvo relacionado con la identificación del proveedor y los filtros de búsqueda. También se identificaron dudas durante la confirmación del carrito y el diligenciamiento del formulario.':'Four of the five participants completed the task. The main obstacle was related to identifying the supplier and the search filters. Doubts were also identified during cart confirmation and form completion.',
    'El 80 % refleja el desempeño observado en las cinco sesiones de evaluación y orienta los ajustes prioritarios del flujo.':'The 80% reflects the performance observed across the five evaluation sessions and guides the priority adjustments to the flow.',
    'Evidencia de las sesiones':'Session evidence',
    'Registro manuscrito de la prueba de usabilidad con los cinco participantes: tiempo, dificultad observada y mejora propuesta por cada uno, y las tres prioridades resultantes.':'Handwritten record of the usability test with the five participants: time, observed difficulty, and improvement proposed by each, and the three resulting priorities.',
    // Investigación: hallazgos y mejoras
    'Dificultad para conocer el stock.':'Difficulty knowing the stock.','8 de 10 respuestas.':'8 of 10 responses.','Puede generar consultas adicionales y pérdida de tiempo.':'Can lead to extra inquiries and lost time.',
    'Necesidad de comparar proveedores.':'Need to compare suppliers.','9 de 10 respuestas.':'9 of 10 responses.','Puede dificultar la decisión de compra.':'Can make the purchase decision harder.',
    'Necesidad de seguimiento.':'Need for tracking.','Puede generar incertidumbre después de comprar.':'Can create uncertainty after purchase.',
    'Observaciones U1 y U4.':'Observations U1 and U4.','Mayor tiempo para encontrar productos.':'More time needed to find products.',
    'Confirmación del carrito poco evidente.':'Cart confirmation is not obvious.','Observación U2.':'Observation U2.',
    'Dudas sobre el registro de productos.':'Doubts about registering products.','Observación U5.':'Observation U5.','Errores o abandono del proceso.':'Errors or abandonment of the process.',
    'Resultados.':'Results.','Carrito.':'Cart.','Filtros poco visibles.':'Hard-to-see filters.','Formulario poco orientativo.':'Form with little guidance.',
    'Filtros de búsqueda':'Search filters','Ubicar filtros de proveedor y categoría en una zona visible.':'Place supplier and category filters in a visible area.',
    'El usuario puede identificar y utilizar los filtros sin ayuda.':'The user can identify and use the filters without help.',
    'Mostrar claramente el estado del inventario.':'Clearly show the inventory status.','La disponibilidad se distingue en los resultados y fichas.':'Availability is clearly distinguished in the results and product pages.',
    'Información del producto':'Product information','Organizar referencia, descripción, precio y proveedor.':'Organize part number, description, price, and supplier.',
    'La información principal se encuentra fácilmente.':'The main information is easy to find.',
    'Mostrar confirmación visual al agregar productos.':'Show visual confirmation when adding products.','El usuario reconoce que el producto fue agregado.':'The user recognizes that the product was added.',
    'Incluir etiquetas, instrucciones y validaciones claras.':'Include clear labels, instructions, and validations.','Los campos indican qué información debe ingresar.':'The fields indicate what information to enter.',
    'Mostrar estados comprensibles del pedido.':'Show understandable order statuses.','El usuario puede consultar el estado mediante los datos requeridos.':'The user can check the status using the required details.',
    'El sitio incluye barra de accesibilidad (tamaño de texto y contraste), etiquetas asociadas a cada campo, mensajes de error con':'The site includes an accessibility bar (text size and contrast), labels associated with each field, error messages with',
    ', navegación por teclado, tablas con encabezados y botones con nombre accesible. La revisión con':', keyboard navigation, tables with headers, and buttons with accessible names. The review with',
    '(modo celular, mediana de 3 corridas) reportó accesibilidad entre 95 y 100 en las seis páginas principales, buenas prácticas 100, SEO 100 y rendimiento entre 93 y 98 después de optimizar imágenes y fuentes. Los reportes y detalles de medición están en':'(mobile mode, median of 3 runs) reported accessibility between 95 and 100 on the six main pages, best practices 100, SEO 100, and performance between 93 and 98 after optimizing images and fonts. The reports and measurement details are in'
  };
  // Quita saltos de línea y espacios repetidos para que los párrafos del HTML coincidan
  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  var ES2EN = {}, EN2ES = {};
  Object.keys(D).forEach(function (es) {
    ES2EN[norm(es)] = D[es];
    EN2ES[norm(D[es])] = norm(es);
  });
  function buscar(texto) { return (lang === 'en' ? ES2EN : EN2ES)[norm(texto)]; }
  var lang = 'es';
  try {
    var saved = localStorage.getItem('lp_idioma');
    if (saved === 'en' || saved === 'es') lang = saved;
  } catch (e) {}

  function translateTextNode(node) {
    if (!node || !node.nodeValue || !node.nodeValue.trim()) return;
    // El botón de idioma maneja su propio texto en apply()
    if (node.parentElement && node.parentElement.closest('#btn-idioma')) return;
    var raw = node.nodeValue;
    var lead = (raw.match(/^\s*/) || [''])[0];
    var tail = (raw.match(/\s*$/) || [''])[0];
    var value = buscar(raw);
    if (value && value !== norm(raw)) node.nodeValue = lead + value + tail;
  }
  var ATRIBUTOS = ['placeholder', 'aria-label', 'title', 'alt'];
  // Traduce un atributo; acepta etiquetas con estado como "Leer página, desactivado"
  function traducirAtributo(el, attr) {
    if (el.id === 'btn-idioma') return;
    var valor = el.getAttribute(attr);
    if (!valor) return;
    var nuevo = buscar(valor);
    if (!nuevo && valor.indexOf(', ') > -1) {
      var cambio = false;
      nuevo = valor.split(', ').map(function (p) {
        var t = buscar(p);
        if (!t && lang === 'en') {
          var m = p.match(/^nivel (\d) de (\d)$/);   // "nivel 2 de 3"
          if (m) t = 'level ' + m[1] + ' of ' + m[2];
        }
        if (t) cambio = true;
        return t || p;
      }).join(', ');
      if (!cambio) nuevo = null;
    }
    if (nuevo && nuevo !== valor) el.setAttribute(attr, nuevo);
  }
  // Traduce el título "Página | Los Pits" respetando el sufijo
  function traducirTitulo() {
    var partes = document.title.split(' | ');
    var traducidas = partes.map(function (p) { return buscar(p) || p; });
    var nuevo = traducidas.join(' | ');
    if (nuevo !== document.title) document.title = nuevo;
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

    if (root.nodeType === 1) ATRIBUTOS.forEach(function (a) { traducirAtributo(root, a); });
    root.querySelectorAll && root.querySelectorAll('*').forEach(function (el) {
      ATRIBUTOS.forEach(function (a) { traducirAtributo(el, a); });
    });
    if (root === document) {
      traducirTitulo();
      // Descripción de la página para buscadores y vista previa
      var meta = document.querySelector('meta[name="description"]');
      if (meta) { var d = buscar(meta.getAttribute('content') || ''); if (d) meta.setAttribute('content', d); }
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
    // Otros scripts reescriben aria-label en español; también se vigilan los atributos
    var observer2 = new MutationObserver(function (records) {
      records.forEach(function (r) { traducirAtributo(r.target, r.attributeName); });
    });
    observer2.observe(document.body, { attributes: true, subtree: true, attributeFilter: ATRIBUTOS });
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