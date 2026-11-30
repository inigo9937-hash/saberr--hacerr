/* ==========================================================================
   Compartir para crear · Conocimiento del bot «Asistente» (Atención al Usuario)
   --------------------------------------------------------------------------
   Guías paso a paso basadas en las funciones reales de la web, buenas
   prácticas de atención al usuario en foros (autoservicio, ayuda entre
   iguales, escucha activa, empatía, escalado a una persona) y orientación
   para el equipo que gestiona la comunidad.
   - TEMAS: k = palabras clave (minúsculas, sin tildes).
     r = respuesta (texto plano). Marcadores que se rellenan al responder:
       {{PERFIL}} {{CUENTA}} {{CUENTA_CORTA}} {{DATOS}} {{EMAIL}} {{ESTADO}}
       {{PERDIDOS}} {{DENUNCIA}} {{SINRESPUESTA}}  (los rellena usuariosReply()
       en index.html según el modo local/compartido)
   Para ampliar el bot basta con añadir entradas a TEMAS.
   ========================================================================== */
window.SYH_USUARIOS = (function(){

  const TEMAS = [
    {id:"inicio", titulo:"Primeros pasos en Compartir para crear",
     k:["empezar","primeros pasos","soy nuevo","soy nueva","nuevo aqui","nueva aqui","que es esta web","que es saber y hacer","que es compartir para crear","para que sirve","como funciona","bienvenida","que puedo hacer","no se por donde empezar","tutorial","guia"],
     r:"Compartir para crear es un foro donde profesionales de Educación, Salud, Inclusión y Nutrición se ayudan entre sí: unos aportan conocimiento (teoría, evidencia) y otros práctica (experiencia real).\n\n"+
       "Primeros pasos:\n"+
       "1) Explora sin registrarte: lee el 🗣️ Foro, las 💼 Ofertas y las 📰 Noticias.\n"+
       "2) Crea tu perfil con el botón 👤 Mi perfil (arriba a la derecha) para poder participar.\n"+
       "3) Busca si tu duda ya está resuelta con el buscador 🔍 y los filtros.\n"+
       "4) Si no la encuentras, pulsa «+ Publicar problema».\n"+
       "5) Ayuda tú también: responde en los hilos donde puedas aportar.\n\n"+
       "En 🏢 Departamentos hay 14 bots especializados (normas, inclusión, empleo, búsqueda…). Si no sabes a cuál preguntar, empieza por el 🧭 Coordinador: te dirige al bot adecuado. Y si necesitas a una persona, escribe desde ✉️ Contacto.\n\n"+
       "Usar la web es gratis."},

    {id:"perfil", titulo:"Crear o editar tu perfil",
     k:["perfil","mi perfil","crear perfil","editar perfil","cambiar perfil","cambiar nombre","mi nombre","especialidad","sector","presentacion","bio","que puedo aportar","aportar","registrarme","registro","darme de alta","apodo"],
     r:"{{PERFIL}}\n\n"+
       "Campos del perfil:\n"+
       "• Nombre o apodo (obligatorio): puedes usar un apodo, por ejemplo «Profe Ana».\n"+
       "• Sector (obligatorio): Educación, Salud, Inclusión, Nutrición u Otro.\n"+
       "• Especialidad (obligatoria): elige una de la lista o escribe la tuya.\n"+
       "• Breve presentación (opcional): ayuda a que la comunidad te conozca.\n"+
       "• ¿Qué puedes aportar? (opcional): marca en qué temas puedes ayudar.\n\n"+
       "Para cambiar algo, vuelve a pulsar 👤 Mi perfil, edita y guarda."},

    {id:"cuenta", titulo:"Cuenta, inicio de sesión y contraseña",
     k:["cuenta","iniciar sesion","inicio de sesion","entrar","login","acceder","contrasena","password","clave","olvidado","no puedo entrar","cerrar sesion","salir","logout","email de confirmacion","confirmar correo","verificar"],
     r:"{{CUENTA}}"},

    {id:"publicar", titulo:"Cómo publicar un problema o una pregunta",
     k:["publicar","publico","publicar un problema","nueva pregunta","hacer una pregunta","preguntar","crear tema","crear hilo","abrir hilo","nuevo tema","plantear","escribir en el foro","como pregunto"],
     r:"1) Ve a la pestaña 🗣️ Foro de colaboración.\n"+
       "2) Pulsa «+ Publicar problema». Si aún no tienes perfil, la web te lo pedirá primero.\n"+
       "3) Escribe un título concreto, por ejemplo «Apoyo a alumno con diabetes tipo 1 en Educación Física».\n"+
       "4) En la descripción, cuenta el contexto, qué has probado y qué necesitas de los demás.\n"+
       "5) Elige el sector y la prioridad (alta, media o baja).\n"+
       "6) Pulsa «Publicar».\n\n"+
       "Antes de publicarse, la web revisa el texto. Si ve algo delicado (insultos, datos personales, un caso identificable…), te avisa para que puedas corregirlo.\n\n"+
       "Consejo: pregúntame «cómo hago una buena pregunta» para recibir respuestas mejores y más rápidas."},

    {id:"buenapregunta", titulo:"Cómo hacer una buena pregunta",
     k:["buena pregunta","preguntar bien","mejor pregunta","no me responden","nadie me responde","nadie contesta","sin respuestas","consejos para preguntar","como redacto","redactar","titulo"],
     r:"Las preguntas claras reciben más y mejores respuestas:\n"+
       "1) Busca antes: puede que ya esté resuelta (🔍 buscador o el bot Buscador).\n"+
       "2) Usa un título concreto: «Pictogramas para transiciones en alumno con TEA de 6-8 años» funciona mejor que «Ayuda urgente».\n"+
       "3) Da contexto: etapa, tipo de centro o servicio y recursos disponibles.\n"+
       "4) Cuenta qué has probado y qué resultado tuvo.\n"+
       "5) Di qué necesitas: ideas, evidencia, materiales, experiencias…\n"+
       "6) Anonimiza los casos: sin nombres, centro ni datos que identifiquen a nadie.\n"+
       "7) Elige bien el sector y la prioridad.\n"+
       "8) Vuelve al hilo, responde a las dudas que te planteen y agradece la ayuda.\n"+
       "9) Cuando se resuelva, márcalo como «Resuelto ✅»: así ayudas a quien busque lo mismo después.\n\n"+
       "Si a los pocos días nadie ha respondido, añade más detalles o escríbenos desde ✉️ Contacto y te ayudamos a moverla."},

    {id:"responder", titulo:"Cómo responder y colaborar",
     k:["responder","respuesta","respuestas","contestar","colaborar","ayudar","comentar","conocimiento o practica","conocimiento","practica","tipo de respuesta","aportar respuesta"],
     r:"1) Abre el problema pulsando sobre él en el 🗣️ Foro.\n"+
       "2) Abajo, en «Responder y colaborar», elige el tipo de respuesta:\n"+
       "   📚 Conocimiento: teoría, evidencia, normativa, guías.\n"+
       "   🛠 Práctica: tu experiencia real y qué resultado te dio.\n"+
       "3) Escribe tu respuesta y pulsa «Publicar respuesta».\n\n"+
       "Una buena respuesta:\n"+
       "• Empieza reconociendo la situación: «Entiendo lo que cuentas, a nosotros nos pasó algo parecido…».\n"+
       "• Va al grano, con pasos concretos.\n"+
       "• Cita fuentes si das datos.\n"+
       "• Respeta otros enfoques: se puede discrepar sin descalificar.\n\n"+
       "Las respuestas cuentan para tu reputación en la comunidad (pregunta al bot de Reputación y Reconocimiento)."},

    {id:"estado", titulo:"Marcar un problema como resuelto",
     k:["resuelto","resolver","marcar","estado","en curso","abierto","cerrar","cerrar hilo","cerrar problema","solucionado","ya esta resuelto","cambiar estado"],
     r:"Cada problema tiene un estado: Abierto, En curso o Resuelto ✅.\n\n"+
       "Para cambiarlo:\n"+
       "1) Abre tu publicación.\n"+
       "2) Debajo del texto verás tres botones: «Abierto», «En curso» y «Resuelto ✅».\n"+
       "3) Pulsa el que corresponda.\n\n"+
       "{{ESTADO}}\n\n"+
       "¿Por qué marcarlo? Cerrar el ciclo ayuda a otras personas a encontrar soluciones probadas (pueden filtrar por «Resuelto») y es una forma de agradecer a quien te ayudó."},

    {id:"buscar", titulo:"Buscar y filtrar",
     k:["buscar","busco","busca","como busco","buscar un tema","encontrar un tema","busqueda","buscador","encontrar","filtrar","filtro","filtros","no encuentro","donde esta","localizar"],
     r:"En cada sección hay un buscador 🔍 y filtros:\n"+
       "• 🗣️ Foro: busca por título o texto. Filtra por sector y por estado (Abierto, En curso, Resuelto).\n"+
       "• 💼 Ofertas: busca por título, centro o ubicación. Filtra por sector y modalidad (presencial, remoto, híbrido).\n"+
       "• 📰 Noticias: busca por título o texto y filtra por sector.\n\n"+
       "Para buscar en toda la web a la vez, usa el bot 🔍 Buscador (en 🏢 Departamentos): te devuelve publicaciones, ofertas, noticias y sugerencias con enlace directo.\n\n"+
       "Si no encuentras nada, prueba con palabras más generales, por ejemplo «TEA» en lugar de «trastorno del espectro autista grado 1»."},

    {id:"ofertas", titulo:"Ofertas de empleo: ver y publicar",
     k:["oferta","ofertas","empleo","trabajo","buscar trabajo","publicar oferta","publicar una oferta","publico una oferta","poner una oferta","anunciar una oferta","subir una oferta","vacante","candidatura","inscribirme","postular","contratar"],
     r:"Ver ofertas:\n"+
       "1) Pestaña 💼 Ofertas de empleo.\n"+
       "2) Filtra por sector o modalidad, o busca por centro o ubicación.\n"+
       "3) Pulsa una oferta para ver los detalles y el contacto. La candidatura se envía directamente a quien publica la oferta.\n\n"+
       "Publicar una oferta:\n"+
       "1) Pulsa «+ Publicar oferta».\n"+
       "2) Rellena el puesto, el centro, la ubicación, el sector, la modalidad, el tipo de contrato, el salario (recomendado), la descripción y el correo de contacto.\n"+
       "3) Marca la casilla que confirma que la oferta es real y legal, y publica.\n\n"+
       "Recuerda: sin requisitos discriminatorios (edad, sexo, aspecto…). Te lo explican los bots de Empleo y de Moderación. Desconfía de las ofertas que piden dinero o datos bancarios, y denúncialas."},

    {id:"noticias", titulo:"Noticias del sector",
     k:["noticia","noticias","actualidad","novedades","rss","fuentes","actualizar noticias","no se actualizan","periodico"],
     r:"La pestaña 📰 Noticias reúne la actualidad de los últimos 30 días de medios y entidades de Educación, Salud, Inclusión y Nutrición.\n\n"+
       "• Se actualizan solas cada día.\n"+
       "• Filtra por sector o busca por palabras.\n"+
       "• Pulsa una noticia para ver el resumen y el enlace a la fuente original.\n"+
       "• El botón «↻ Actualizar noticias» vuelve a cargarlas.\n\n"+
       "Si ves noticias antiguas, recarga la página (Ctrl + F5 en el ordenador o desliza hacia abajo en el móvil)."},

    {id:"departamentos", titulo:"Los departamentos y sus bots",
     k:["departamento","departamentos","bots","bot","asistentes","quien me ayuda","que bots hay","chat","chatbot","coordinador"],
     r:"En la pestaña 🏢 Departamentos hay 14 bots, cada uno especializado:\n"+
       "• 🧭 Coordinador de Bots: si no sabes a quién preguntar, te dirige al bot adecuado y revisa cada 3 meses las fuentes de todos.\n"+
       "• 🛡️ Moderación y Normativa: normas, leyes, denuncias. También revisa un texto antes de publicarlo.\n"+
       "• 🤝 Atención al Usuario (soy yo): cómo usar la web.\n"+
       "• ♿ Inclusión y Accesibilidad: DUA, adaptaciones, TDAH, TEA… con biblioteca de documentos.\n"+
       "• 📰 Noticias y Actualización.\n"+
       "• 💼 Empleo y Oportunidades: orientación laboral, CV, entrevistas.\n"+
       "• 📚 Conocimiento y Práctica.\n"+
       "• 📣 Marketing y Difusión: comunicación, redes, prensa. Revisa tus posts.\n"+
       "• 🧹 Limpieza y Mantenimiento: cookies, caché, datos.\n"+
       "• 🔒 Seguridad y Protección.\n"+
       "• 🔍 Búsqueda de Contenido: busca en toda la web.\n"+
       "• 🏅 Reputación y Reconocimiento: tus aportaciones.\n"+
       "• 📊 Análisis y Estadísticas.\n"+
       "• 📋 Asesor de Publicación: lista de comprobación antes de publicar.\n\n"+
       "En cada chat puedes escribir, usar los botones rápidos o pulsar 🎤 para hablar. Las respuestas tienen el botón 🔊 Leer."},

    {id:"sugerencias", titulo:"Sugerencias: proponer y votar mejoras",
     k:["sugerencia","sugerencias","proponer","propuesta","idea","ideas","mejora","mejorar la web","votar","voto","feedback","opinion sobre la web","echo de menos","me gustaria que"],
     r:"Tu opinión nos ayuda a mejorar la web:\n"+
       "1) Pestaña 💡 Sugerencias → «+ Nueva sugerencia».\n"+
       "2) Escribe un título corto, elige la categoría y explica qué propones y por qué mejoraría la web.\n"+
       "3) Pulsa «Enviar sugerencia».\n\n"+
       "Puedes votar las sugerencias de otras personas: las más votadas se priorizan. Cada sugerencia muestra su estado, para que veas en qué punto está.\n\n"+
       "El equipo revisa todas las sugerencias: así detectamos qué falla y qué echáis de menos."},

    {id:"contacto", titulo:"Hablar con una persona del equipo",
     k:["contacto","contactar","hablar con una persona","persona real","humano","equipo","soporte","escribiros","correo","email","queja formal","atencion personal","no me sirve el bot","no me ayudas"],
     r:"Si los bots no resuelven tu duda, te atiende una persona:\n"+
       "1) Ve a la pestaña ✉️ Contacto.\n"+
       "2) Escribe tu nombre o apodo, tu correo (para poder responderte), el asunto y el mensaje.\n"+
       "3) Pulsa «Enviar mensaje».\n\n"+
       "También puedes escribir directamente a {{EMAIL}}.\n\n"+
       "Para que te ayudemos antes, cuenta:\n"+
       "• qué intentabas hacer;\n"+
       "• qué ha pasado (el mensaje de error, si lo hay);\n"+
       "• desde qué dispositivo y navegador entras.\n"+
       "Responderemos lo antes posible."},

    {id:"accesibilidad", titulo:"Herramientas de accesibilidad",
     k:["accesibilidad","accesible","letra","tamano","texto grande","agrandar","ver mejor","contraste","alto contraste","lectura facil","animaciones","daltonismo","baja vision","ciego","dislexia web","leer en voz alta","escuchar","barra"],
     r:"Abajo de la pantalla tienes una barra con herramientas:\n"+
       "• A+ y A-: aumentan o reducen el tamaño del texto.\n"+
       "• 📖: modo lectura fácil (texto más espaciado y claro).\n"+
       "• 🔲: alto contraste.\n"+
       "• ⏸: reduce las animaciones.\n"+
       "• 🔊: lee en voz alta el contenido de la página.\n\n"+
       "Además:\n"+
       "• Cada publicación, respuesta y mensaje de bot tiene un botón 🔊 para escucharlo.\n"+
       "• En los chats puedes dictar con el botón 🎤.\n"+
       "• La web se maneja con teclado (Tab y Enter) y funciona con lectores de pantalla.\n\n"+
       "¿Encuentras alguna barrera? Cuéntanoslo en 💡 Sugerencias o en ✉️ Contacto."},

    {id:"voz", titulo:"Micrófono y lectura en voz alta",
     k:["voz","microfono","hablar","dictar","dictado","no me escucha","no funciona el microfono","audio","altavoz","no se oye","no suena"],
     r:"🎤 Dictar en los chats: pulsa el micrófono, habla y el texto aparecerá escrito.\n"+
       "🔊 Escuchar: pulsa el altavoz en cualquier publicación o mensaje, o el 🔊 de la barra inferior para leer la página.\n\n"+
       "Si no funciona:\n"+
       "1) Usa un navegador compatible (Chrome o Edge funcionan mejor para dictar).\n"+
       "2) Cuando el navegador lo pregunte, permite el acceso al micrófono. Si lo denegaste, pulsa el candado 🔒 junto a la dirección web → Micrófono → Permitir.\n"+
       "3) Comprueba que el volumen está activado y que no hay otro programa usando el micrófono.\n"+
       "4) Recarga la página."},

    {id:"datos", titulo:"Tus datos y tu privacidad",
     k:["datos","mis datos","privacidad","que guardais","que datos","exportar","descargar mis datos","borrar mis datos","eliminar cuenta","borrar cuenta","darme de baja","baja","rgpd","se ve mi email","visible","es publico","sera publico"],
     r:"{{DATOS}}\n\n"+
       "Las normas completas y la información de privacidad están en «📜 Normas y términos de uso», al final de la página."},

    {id:"problemas", titulo:"Solución de problemas técnicos",
     k:["no funciona","no carga","error","fallo","bug","se ha roto","va lento","lento","no se ve","pantalla en blanco","se ve rara","se ve mal","no puedo publicar","no aparece","no se guarda","desaparecido","he perdido","problema tecnico","no va"],
     r:"Prueba estos pasos, en orden:\n"+
       "1) Recarga la página: Ctrl + F5 en el ordenador; en el móvil, cierra la pestaña y vuelve a abrirla.\n"+
       "2) Comprueba tu conexión a internet.\n"+
       "3) Actualiza el navegador o prueba con otro (Chrome, Edge, Firefox o Safari).\n"+
       "4) Si la web se ve antigua o rara, limpia la caché. Te lo explica paso a paso el bot 🧹 Limpieza y Mantenimiento.\n"+
       "5) Si no puedes publicar, comprueba que has creado tu perfil (👤 Mi perfil){{CUENTA_CORTA}}.\n\n"+
       "{{PERDIDOS}}\n\n"+
       "¿Sigue sin funcionar? Escríbenos desde ✉️ Contacto contando qué hacías, qué mensaje aparece y tu dispositivo y navegador."},

    {id:"movil", titulo:"Usar la web en el móvil",
     k:["movil","telefono movil","smartphone","tablet","android","iphone","app","aplicacion","instalar","pantalla de inicio","acceso directo"],
     r:"La web se adapta al móvil: no hace falta instalar nada.\n\n"+
       "Para tenerla a mano, como si fuera una app:\n"+
       "• Android (Chrome): menú ⋮ → «Añadir a pantalla de inicio».\n"+
       "• iPhone (Safari): botón Compartir □↑ → «Añadir a pantalla de inicio».\n\n"+
       "En el móvil, las pestañas se deslizan hacia los lados y la barra de accesibilidad está abajo."},

    {id:"normas", titulo:"Normas y buen uso",
     k:["normas","reglas","norma","que se puede","que no se puede","netiqueta","netiquette","convivencia","buen uso","comportamiento","terminos","condiciones"],
     r:"Lo esencial:\n"+
       "• Respeto: critica ideas, no personas.\n"+
       "• Nada de odio, amenazas ni acoso.\n"+
       "• Sin datos personales de nadie, y los casos siempre anonimizados.\n"+
       "• Información veraz, con fuentes.\n"+
       "• Sin spam ni publicidad.\n"+
       "• Cada tema en su sector.\n"+
       "• No escribas todo en MAYÚSCULAS: equivale a gritar.\n\n"+
       "Las normas completas están en «📜 Normas y términos de uso», al final de la página. Para dudas concretas, el bot 🛡️ Moderación te las explica con ejemplos y puede revisar tu texto antes de publicarlo."},

    {id:"denunciar", titulo:"Ver algo inapropiado",
     k:["denunciar","denuncia","reportar","inapropiado","ofensivo","me han insultado","insulto","acoso","spam en el foro","contenido ilegal"],
     r:"Siento que te hayas encontrado con eso.\n\n"+
       "{{DENUNCIA}}\n\n"+
       "Si es urgente (amenazas o peligro para alguien), llama además al 112. El bot 🛡️ Moderación te explica qué se considera infracción y qué pasa después."},

    {id:"sinrespuesta", titulo:"Problemas que esperan respuesta",
     k:["sin respuesta","sin responder","esperan respuesta","quiero ayudar","puedo ayudar","ayudar a otros","que puedo responder","hilos abiertos","pendientes"],
     r:"{{SINRESPUESTA}}"},

    {id:"comunidad", titulo:"Buenas prácticas para gestionar la comunidad (equipo)",
     k:["gestionar la comunidad","gestiono la comunidad","gestionar el foro","gestiono el foro","dinamizar","dinamizar el foro","dinamizar la comunidad","atender a los usuarios","gestionar usuarios","community manager","gestion de comunidad","atencion al cliente","atencion al usuario","soporte","autoservicio","peer to peer","entre iguales","ticket","tickets","omnicanal","omnicanalidad","rapport","fidelizacion","social listening","escucha social","metricas","kpi","tiempo de respuesta","agente","agentes","equipo de soporte"],
     r:"Claves de la atención al usuario en foros, aplicadas a Compartir para crear:\n\n"+
       "1) Autoservicio primero: la mayoría de las personas prefiere resolver por su cuenta. Aquí lo cubren el buscador, los hilos resueltos y los bots.\n"+
       "2) Ayuda entre iguales: la comunidad responde las dudas habituales y el equipo se centra en los casos complejos. Hay que animar a responder y a marcar los hilos como «Resuelto».\n"+
       "3) Intervenir a tiempo: revisar a diario los hilos sin respuesta (pregúntame «sin respuesta»). Si pasan 48-72 horas sin ayuda, aportar algo o invitar a alguien experto.\n"+
       "4) Un único punto de contacto: el formulario ✉️ Contacto llega al mismo correo que las denuncias y reclamaciones. Lleva un registro sencillo (fecha, tema, estado) para no perder el hilo y no hacer repetir a nadie su problema.\n"+
       "5) Empatía y reconocimiento (rapport): agradecer las aportaciones, responder en positivo a puntos de vista distintos y destacar a quien más ayuda (bot de Reputación).\n"+
       "6) Escucha activa: las 💡 Sugerencias, las quejas y las preguntas que se repiten indican qué mejorar. Revísalas cada mes y responde qué se ha hecho.\n"+
       "7) Normas claras y transparencia: normas visibles, un canal de denuncia y decisiones explicadas.\n"+
       "8) Medir: número de hilos sin respuesta, tiempo hasta la primera respuesta, porcentaje de hilos resueltos y sugerencias atendidas. El bot de Análisis y Estadísticas da parte de estos datos.\n\n"+
       "Cuando las personas sienten que se las escucha en un entorno seguro, participan más y vuelven."},

    {id:"queja", titulo:"Estoy molesto o algo no me ha gustado",
     k:["enfadado","enfadada","harto","harta","molesto","molesta","fatal","horrible","una porqueria","no me gusta","decepcionado","decepcionada","queja","quejarme","mal servicio","indignado"],
     r:"Siento mucho que tu experiencia no esté siendo buena 🙏. Gracias por decirlo: nos ayuda a mejorar.\n\n"+
       "Cuéntame en una frase qué ha pasado y te digo cómo solucionarlo. Si prefieres que te atienda una persona del equipo, escribe desde ✉️ Contacto (o a {{EMAIL}}) explicando el problema: lo revisaremos personalmente.\n\n"+
       "Si es una idea para mejorar la web, déjala en 💡 Sugerencias para que otras personas puedan votarla."}
  ];

  return {TEMAS};
})();
