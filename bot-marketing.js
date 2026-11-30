/* ==========================================================================
   Compartir para crear · Conocimiento del bot «Leo el Difusor»
   (Marketing y Difusión: comunicación, difusión y transferencia)
   --------------------------------------------------------------------------
   Basado en el material aportado por el equipo (marco conceptual, plan de
   comunicación, canales digitales, marketing cultural) y en fuentes
   verificadas (SEPIE, Comisión Europea, BOE).
   - TEMAS: k = palabras clave (minúsculas, sin tildes); r = respuesta;
     ley = ids de FUENTES que se citan al final.
     Marcador que rellena marketingReply() en index.html:
       {{WEB}}  enlace oficial de Compartir para crear
   - revisarPost(texto): revisa una publicación para redes antes de
     difundirla (longitud por red, gancho, llamada a la acción, hashtags
     accesibles, emojis, mayúsculas, financiación UE, imágenes de menores).
   Para ampliar el bot basta con añadir entradas a TEMAS.
   ========================================================================== */
window.SYH_MARKETING = (function(){

  const FUENTES = {
    sepie:{t:"SEPIE: «Cómo comunicar tu proyecto» (guía Erasmus+)",url:"http://sepie.es/doc/comunicacion/publicaciones/2022/como_comunicar_tu_proyecto_es.pdf"},
    eprp:{t:"Plataforma de Resultados de los Proyectos Erasmus+",url:"https://erasmus-plus.ec.europa.eu/projects"},
    ciencia:{t:"Ley 14/2011 de la Ciencia, art. 37: ciencia abierta",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2011-9617"},
    lssi:{t:"LSSI, art. 21: correos promocionales solo con consentimiento",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758"},
    lopd:{t:"LOPDGDD, art. 7: consentimiento de menores (14 años)",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673"},
    imagen:{t:"LO 1/1982, derecho a la propia imagen",url:"https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196"},
    lpi:{t:"Ley de Propiedad Intelectual",url:"https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930"},
    orcid:{t:"ORCID: identificador único para investigadores",url:"https://orcid.org/"},
    zenodo:{t:"Zenodo: repositorio abierto de la UE para publicaciones y datos",url:"https://zenodo.org/"},
    arasaac:{t:"ARASAAC: pictogramas para comunicación accesible",url:"https://arasaac.org/"}
  };

  const PLAN = [
    {n:"¿Qué comunicar?",d:"El mensaje principal y la propuesta de valor diferenciadora."},
    {n:"¿A quién?",d:"La segmentación de audiencias: público interno, comunidad próxima, especialistas, financiadores, ciudadanía."},
    {n:"¿Para qué?",d:"Objetivos cuantificables: visibilidad, participación, adopción de resultados, reputación."},
    {n:"¿Por qué canales y cuándo?",d:"La combinación de medios online y offline y el calendario de ejecución."},
    {n:"¿Cómo lo mediremos?",d:"Métricas cuantitativas y cualitativas para ajustar el plan de forma continua."}
  ];

  const TEMAS = [
    /* ---------------- MARCO CONCEPTUAL ---------------- */
    {id:"conceptos", titulo:"Comunicación, difusión y transferencia: diferencias", ley:["sepie"],
     k:["diferencia","diferencias","comunicacion y difusion","comunicacion difusion","conceptos","marco conceptual","niveles","que es difundir","dissemination","diseminacion","explotacion","aprovechamiento","transferencia","cde"],
     r:"Son tres niveles complementarios en la gestión de proyectos (europeos, culturales, científicos o sociales):\n\n📢 Comunicación\n• Qué: la acción y los avances del proyecto, durante todo su ciclo de vida.\n• A quién: una audiencia amplia, con lenguaje divulgativo.\n• Para qué: dar a conocer los valores y el impacto.\n\n📚 Difusión (dissemination)\n• Qué: los resultados validados, durante o al final del proyecto.\n• A quién: audiencias especializadas (comunidad científica, industria, administración, profesionales).\n• Para qué: que el conocimiento se use y se reaproveche.\n\n🔄 Transferencia de conocimiento e innovación\n• Qué: el proceso dinámico y multidireccional que conecta los resultados con el tejido productivo y la sociedad.\n• Para qué: convertirlos en productos, servicios, políticas públicas o soluciones con impacto socioeconómico.\n\nEn los programas europeos este tercer nivel se llama «aprovechamiento» o «explotación» de resultados (exploitation).\n\nRegla rápida: comunicación = «mira lo que hacemos»; difusión = «aquí tienes lo que hemos aprendido, úsalo»; transferencia = «lo aplicamos juntos para cambiar algo»."},

    {id:"comunicacion", titulo:"Comunicación de un proyecto",
     k:["comunicacion","comunicar","comunicar un proyecto","divulgar","divulgacion","dar a conocer","visibilidad","visibilizar","publico general","ciudadania"],
     r:"La comunicación acompaña al proyecto desde el primer día. Se dirige al gran público y busca que se conozcan su propósito, sus valores y su impacto.\n\nClaves:\n1) Empieza pronto: anuncia el arranque y cuenta el «porqué», no solo el «qué».\n2) Usa lenguaje divulgativo: sin siglas ni tecnicismos. Si una persona de 14 años no lo entiende, simplifícalo.\n3) Cuenta historias con personas: quién participa, a quién ayuda, qué cambia.\n4) Ten un ritmo constante: mejor una publicación útil a la semana que diez en un día y luego nada.\n5) Muestra el proceso (entre bastidores, hitos, aprendizajes), no solo el resultado final.\n\nPara empezar con orden, pregúntame por el «plan de comunicación»."},

    {id:"difusion", titulo:"Difusión de resultados (dissemination)", ley:["eprp","ciencia"],
     k:["difusion","difusion de resultados","difundir resultados","resultados","compartir resultados","audiencias especializadas","reaprovechar","reutilizar resultados","publicar resultados"],
     r:"La difusión pone los resultados validados al alcance de quien puede usarlos: comunidad científica, profesionales, empresas y administración.\n\nCómo hacerlo bien:\n1) Identifica qué resultados son útiles para otros: guías, metodologías, materiales, datos, informes, herramientas.\n2) Empaquétalos para cada audiencia:\n• Artículo o informe técnico para especialistas.\n• Guía práctica o webinar para profesionales.\n• Resumen de políticas (policy brief) de 2 páginas para la administración.\n3) Hazlos encontrables y reutilizables: repositorios en acceso abierto, licencias Creative Commons y un identificador permanente (DOI).\n4) Llévalos a donde está tu audiencia: congresos, jornadas, asociaciones profesionales, redes académicas… y también aquí, en el 🗣️ Foro de Compartir para crear.\n5) Mide el uso: descargas, citas, adopciones, peticiones de colaboración.\n\nSi tu proyecto es Erasmus+, Europa Creativa o del Cuerpo Europeo de Solidaridad, súbelo también a su Plataforma de Resultados, que es gratuita."},

    {id:"transferencia", titulo:"Transferencia de conocimiento e innovación",
     k:["transferencia","transferencia de conocimiento","transferir","transfiero","transferir resultados","a empresas","con empresas","innovacion","impacto socioeconomico","tejido productivo","universidad empresa","otri","spin off","patente","aplicar resultados","impacto social"],
     r:"La transferencia es el paso de «saber» a «hacer»: conectar los resultados con quien puede convertirlos en productos, servicios, políticas públicas o soluciones con impacto real.\n\nEs multidireccional: no solo va de la investigación a la sociedad; las necesidades de profesionales y empresas también orientan lo que se investiga.\n\nVías habituales:\n• Colaboración con empresas, centros educativos o sanitarios: proyectos conjuntos, pilotos, contratos.\n• Formación de profesionales con los nuevos métodos.\n• Recomendaciones para la administración (policy briefs, participación en planes).\n• Licencias, patentes o empresas derivadas (spin-off), a través de la OTRI de tu universidad o centro.\n• Comunidades de práctica donde se prueba y adapta lo aprendido.\n\n💡 Compartir para crear nació justo para esto: unir conocimiento (teoría y evidencia) y práctica (experiencia). Publica tus resultados en el 🗣️ Foro y pide a profesionales que los prueben y te den su opinión."},

    {id:"europeos", titulo:"Comunicación en proyectos europeos (Erasmus+, Horizonte Europa, FSE+…)", ley:["sepie","eprp"],
     k:["europeo","europeos","proyecto europeo","erasmus","erasmus+","horizonte europa","horizon","feder","fse","fondos europeos","union europea","ue","emblema","logo europeo","cofinanciado","financiado por la union europea","sepie","plan de difusion","justificar difusion"],
     r:"En los proyectos con fondos europeos, la comunicación y la difusión son obligaciones del convenio de subvención, y se justifican.\n\n✅ Imprescindible:\n1) Emblema de la UE + la frase «Financiado por la Unión Europea» o «Cofinanciado por la Unión Europea», según el caso. Escrita sin abreviar, junto al emblema, en todos los materiales: web, redes, carteles, presentaciones, publicaciones.\n2) No escribas el nombre del programa (por ejemplo «Erasmus+») pegado al emblema ni dentro de la frase de financiación.\n3) Plan de comunicación y difusión desde el inicio, con responsables, públicos, canales, calendario e indicadores.\n4) Resultados en la Plataforma de Resultados del programa (Erasmus+, Europa Creativa, Cuerpo Europeo de Solidaridad).\n5) Guarda evidencias: capturas, enlaces, fotos de los eventos, listas de asistencia y estadísticas. Las necesitarás en el informe final.\n\nEn Horizonte Europa, además, las publicaciones científicas deben estar en acceso abierto. En los fondos FEDER y FSE+ suele exigirse también un cartel visible (mínimo A3) y una descripción del proyecto en la web.\n\n⚠️ Las reglas exactas dependen de cada convocatoria: revisa siempre tu convenio y la guía del programa."},

    /* ---------------- PLAN ---------------- */
    {id:"plan", titulo:"Cómo diseñar un plan de comunicación",
     k:["plan de comunicacion","plan de marketing","plan estrategico","estrategia de comunicacion","plan de difusion","plantilla","disenar un plan","hacer un plan","planificar","planificacion","estrategia"],
     r:"Un plan evita que la comunicación sea un conjunto de acciones sueltas. Responde a 5 preguntas:\n\n{{PLAN}}\n\n📝 Plantilla rápida (cópiala y rellénala):\n• Proyecto y contexto (2 líneas):\n• Mensaje principal (1 frase):\n• Públicos (3 como máximo, por prioridad):\n• Objetivo por público (con número y fecha):\n• Canales por público:\n• Acciones y calendario (mes a mes):\n• Responsable de cada acción:\n• Indicadores y forma de medirlos:\n• Presupuesto y recursos:\n\nPregúntame por cualquier paso: «mensaje», «audiencias», «objetivos», «canales» o «métricas»."},

    {id:"mensaje", titulo:"Mensaje principal y propuesta de valor",
     k:["mensaje","mensaje principal","mensaje clave","propuesta de valor","que comunicar","claim","lema","eslogan","slogan","fundamentacion","diferenciador","elevator pitch"],
     r:"El mensaje principal responde en una sola frase a: ¿qué hacemos, para quién y qué cambia gracias a ello?\n\nFórmula: Ayudamos a [público] a [lograr algo] mediante [qué hacemos], a diferencia de [alternativa habitual].\n\nEjemplo: «Ayudamos a docentes y sanitarios a resolver casos reales de inclusión compartiendo evidencia y experiencia en un mismo foro».\n\nComprueba que:\n✅ Se entiende sin contexto.\n✅ Habla del beneficio para el público, no de ti.\n✅ Es diferente: ¿qué ofreces que otros no?\n✅ Lo puedes decir en voz alta en 10 segundos.\n\nDespués, crea 2 o 3 mensajes secundarios (pruebas, datos, testimonios) y adapta el tono a cada público."},

    {id:"audiencias", titulo:"Segmentación de audiencias (a quién dirigirse)",
     k:["audiencia","audiencias","publico","publicos","publico objetivo","target","segmentacion","segmentar","a quien","stakeholders","grupos de interes","mapa de publicos","buyer persona","persona"],
     r:"No existe «el público en general». Cada grupo tiene necesidades y canales distintos.\n\nPúblicos típicos de un proyecto:\n• 🏠 Interno: equipo, socios, voluntariado. Que sean los primeros embajadores.\n• 📍 Comunidad próxima: familias, vecindario, centros de la zona.\n• 🎓 Especialistas: investigadores, profesionales del sector, asociaciones.\n• 💶 Financiadores e instituciones: administración, fundaciones, patrocinadores.\n• 🌍 Ciudadanía y medios.\n\nPara cada público, rellena una ficha:\n1) ¿Qué necesita o le preocupa?\n2) ¿Qué quiero que piense, sienta o haga?\n3) ¿Qué mensaje le convence?\n4) ¿Dónde se informa (canales)?\n5) ¿Quién puede hacer de prescriptor?\n\nPrioriza 2 o 3 públicos: es mejor llegar bien a pocos que mal a todos."},

    {id:"objetivos", titulo:"Objetivos e indicadores de comunicación",
     k:["objetivos","objetivo","metas","kpi","kpis","cuantificables","smart","para que","indicadores","metricas objetivo"],
     r:"Los objetivos deben ser cuantificables y realistas (SMART: específicos, medibles, alcanzables, relevantes y con fecha).\n\nEjemplos según la meta:\n• Visibilidad: «Llegar a 5.000 personas en LinkedIn entre marzo y junio».\n• Participación: «Conseguir 60 inscripciones a la jornada del 15 de mayo».\n• Adopción de resultados: «Que 10 centros descarguen y prueben la guía antes de diciembre».\n• Reputación: «Aparecer en 3 medios regionales durante el proyecto».\n• Comunidad: «Conseguir 200 suscripciones al boletín en 6 meses».\n\nCada objetivo necesita su indicador, cómo se medirá (herramienta), el valor de partida y la meta. Pregúntame por las «métricas»."},

    {id:"canales", titulo:"Canales y calendario de comunicación",
     k:["canales","canal","medios","calendario","calendario editorial","cronograma","online","offline","mix de medios","donde comunicar","frecuencia","cuando publicar","cuando publicar en redes","cada cuanto publicar","planificar publicaciones"],
     r:"Combina canales online y offline según dónde esté cada público:\n\n🌐 Online: web o blog, redes sociales, boletín (newsletter), redes académicas, webinars, foros profesionales (como Compartir para crear).\n🏛️ Offline: jornadas, congresos, presentaciones en centros, cartelería, medios locales, reuniones con asociaciones, el «cuerpo a cuerpo».\n\nCalendario editorial:\n1) Marca los hitos del proyecto (arranque, eventos, resultados, cierre) y fechas clave del sector (días internacionales, inicio de curso).\n2) Asigna a cada semana: tema, formato, canal, responsable y estado.\n3) Usa la regla 80/20: 80 % de contenido útil para tu público y 20 % sobre ti.\n4) Deja hueco para la actualidad.\n\nFrecuencia orientativa: LinkedIn 2-3 veces por semana, Instagram 3-4, boletín mensual y blog quincenal. Es mejor la constancia que el volumen."},

    {id:"metricas", titulo:"Evaluación y métricas",
     k:["metricas","medir","evaluar","evaluacion","control","resultados de la campana","alcance","impresiones","engagement","interaccion","tasa de apertura","ctr","clics","trafico","analitica","estadisticas","encuesta de satisfaccion","seguimiento"],
     r:"Mide para aprender y ajustar el plan, no solo para justificar.\n\n📊 Cuantitativas:\n• Alcance: personas distintas que vieron el contenido. Impresiones: veces que se mostró.\n• Interacción (engagement): (reacciones + comentarios + compartidos) ÷ alcance × 100.\n• Clics y tráfico web: visitas, páginas, origen del tráfico.\n• Boletín: tasa de apertura y de clics.\n• Eventos: inscripciones frente a asistencia real.\n• Difusión: descargas, citas, menciones en medios.\n\n💬 Cualitativas: encuestas de satisfacción, valoraciones, comentarios, entrevistas breves, casos de uso de vuestros resultados.\n\nRutina recomendada: revisión mensual rápida (qué funcionó y qué no), ajuste del calendario e informe trimestral. Compara siempre con tu punto de partida y con tus objetivos, no con las cifras de grandes cuentas."},

    /* ---------------- CANALES DIGITALES ---------------- */
    {id:"redes", titulo:"Redes sociales: qué funciona en cada una",
     k:["redes sociales","redes","social media","instagram","facebook","tiktok","x","twitter","linkedin","youtube","bluesky","whatsapp","telegram","threads","publicar en redes","community manager"],
     r:"Cada red tiene su público y su lenguaje:\n\n• 💼 LinkedIn: profesionales e instituciones. Logros, aprendizajes y resultados. Texto con buen gancho en la primera línea, documentos en carrusel y etiquetas a socios.\n• 📸 Instagram: público amplio y joven. Fotos y vídeos verticales (reels), carruseles e historias. Ideal para humanizar el proyecto.\n• 🎵 TikTok: vídeo vertical corto y espontáneo; tendencias, «antes y después», «un día en…».\n• 🐦 X / Bluesky: actualidad, periodistas y comunidad científica. Mensajes breves y hilos.\n• 👥 Facebook: comunidad local, familias, asociaciones y eventos.\n• 💬 WhatsApp y Telegram: canales y grupos para avisos directos.\n• ▶️ YouTube: vídeos explicativos, webinars grabados.\n\nConsejos comunes:\n1) Elige 2 o 3 redes donde esté tu público. No hace falta estar en todas.\n2) Adapta el formato a cada red: no copies y pegues lo mismo.\n3) Responde a los comentarios: las redes son conversación.\n4) Hazlo accesible: texto alternativo, subtítulos y hashtags en «CamelCase».\n\n🔎 Puedo revisar una publicación. Escribe «Revisa mi post:» seguido del texto."},

    {id:"contenidos", titulo:"Ideas y formatos de contenido",
     k:["contenido","contenidos","ideas de contenido","formatos","que publicar","storytelling","historias","infografia","video","videos","reel","reels","carrusel","fotos","podcast","testimonios","copy","copywriting"],
     r:"Formatos que funcionan:\n• 🎥 Vídeo corto (30-60 s): el problema, qué hacemos y el resultado. Con subtítulos.\n• 🖼️ Infografía o carrusel: un dato o proceso en 5-7 pasos.\n• 🗣️ Testimonios: personas participantes contando qué cambió (con su consentimiento).\n• 🔍 Entre bastidores: el equipo trabajando, errores y aprendizajes.\n• 📊 Dato del mes con su fuente.\n• ❓ Preguntas y encuestas para generar conversación.\n• 📅 Cuenta atrás y crónicas de eventos.\n\nEstructura de un buen texto (gancho, historia y llamada a la acción):\n1) Primera línea que atrape: una pregunta, un dato sorprendente o una frase concreta.\n2) Desarrollo breve: una idea por publicación.\n3) Llamada a la acción: «Descarga la guía», «Cuéntanos tu experiencia», «Inscríbete».\n\nStorytelling: un personaje (persona usuaria o profesional), un reto, lo que hizo con el proyecto y el cambio. Las historias se recuerdan; las cifras solas, no."},

    {id:"academicas", titulo:"Redes académicas y visibilidad científica", ley:["orcid","zenodo","ciencia"],
     k:["academica","academicas","redes academicas","google scholar","scholar","researchgate","orcid","citas","citacion","altmetrics","altmetricas","altimetricas","visibilidad cientifica","perfil investigador","publicaciones cientificas","articulo","articulos","doi"],
     r:"Para aumentar la visibilidad científica y la probabilidad de que te citen:\n\n1) 🆔 ORCID: identificador único y gratuito que une todas tus publicaciones. Ponlo en cada artículo y en tus perfiles.\n2) 🎓 Google Scholar: crea tu perfil público y revisa que todas tus publicaciones estén bien asignadas.\n3) 🔬 ResearchGate y Academia.edu: comparte versiones permitidas, responde preguntas y sigue a colegas.\n4) 💼 LinkedIn: cuenta cada publicación en lenguaje divulgativo, con un resumen de 3 ideas y un gráfico.\n5) 🔓 Acceso abierto: deposita la versión aceptada en el repositorio de tu institución o en Zenodo (pregúntame «acceso abierto»).\n6) 📈 Altmétricas (altmetrics): miden la atención en redes, medios, blogs y gestores de referencias. Complementan a las citas.\n\nConsejos: comparte también los datos y los materiales (con DOI), presenta en congresos con un póster con código QR y escribe un resumen en lenguaje claro para profesionales y medios."},

    {id:"acceso", titulo:"Acceso abierto (Open Access) y ciencia abierta", ley:["ciencia","zenodo"],
     k:["acceso abierto","publicar en acceso abierto","open access","ciencia abierta","repositorio","repositorios","depositar","creative commons","licencia","licencias","preprint","datos abiertos"],
     r:"El acceso abierto hace que cualquier persona pueda leer y reutilizar los resultados. Aumenta las lecturas, las citas y el impacto.\n\nEn España, la Ley de la Ciencia (art. 37) establece que el personal investigador del sector público, o financiado mayoritariamente con fondos públicos, que publique en revistas científicas debe depositar la versión final aceptada y los datos asociados en un repositorio de acceso abierto, de forma simultánea a la publicación. Los proyectos con financiación mayoritariamente pública deben cumplir las obligaciones de acceso abierto de su convocatoria.\n\nCómo hacerlo:\n1) Antes de firmar con la revista, revisa su política de autoarchivo y conserva los derechos necesarios.\n2) Deposita en el repositorio de tu universidad u hospital, o en uno temático o en Zenodo.\n3) Usa licencias Creative Commons (CC BY es la más abierta) para guías, materiales y datos.\n4) Comparte el enlace del repositorio, que es permanente, en tus redes y en el Foro."},

    {id:"prensa", titulo:"Prensa: notas y ruedas de prensa",
     k:["prensa","nota de prensa","comunicado","comunicado de prensa","rueda de prensa","periodistas","medios de comunicacion","gabinete de prensa","entrevista en medios","salir en la prensa","dossier de prensa","embargo"],
     r:"La relación con periodistas multiplica el alcance y da autoridad al proyecto.\n\n📰 Nota de prensa (1 página):\n1) Titular informativo y concreto, con verbo y dato: «Un proyecto vasco reduce un 30 % el abandono deportivo de chicas adolescentes».\n2) Entradilla con las 5 preguntas: qué, quién, cuándo, dónde y por qué.\n3) Desarrollo en pirámide invertida: lo más importante primero.\n4) Una cita de una persona responsable o participante.\n5) Datos de contacto (persona, teléfono, correo) y enlace a fotos y recursos.\n\nEnvíala por correo personalizado (no en copia masiva) por la mañana, con el texto dentro del correo y no solo en adjunto.\n\n🎤 Rueda de prensa: solo si hay una noticia relevante. Que dure 30 minutos como máximo, con dossier, portavoces preparados, imágenes atractivas y una hora que permita llegar a los informativos.\n\n🤝 Relación continua: crea una lista de periodistas del sector y de tu zona, ofréceles datos y fuentes expertas aunque no sea para hablar de ti, y responde rápido."},

    {id:"propios", titulo:"Medios propios: web, blog y boletín", ley:["lssi","lopd"],
     k:["blog","web","pagina web","newsletter","boletin","boletines","email marketing","mailing","correo masivo","suscriptores","suscripcion","medios propios","lista de correo","mailchimp"],
     r:"Los medios propios son tuyos: no dependen de los algoritmos de las redes.\n\n🌐 Web o blog:\n• Qué es el proyecto, quién lo hace, sus resultados y su contacto.\n• Publica artículos útiles (guías, casos, aprendizajes) que respondan a lo que tu público busca en Google.\n• Cada artículo puede convertirse en 3-5 publicaciones para redes.\n\n✉️ Boletín (newsletter):\n• Periodicidad fija (mensual) y asunto claro.\n• 3-4 contenidos como máximo, con enlace a la web.\n• Mide aperturas y clics.\n\n⚖️ Legal: para enviar correos promocionales necesitas el consentimiento previo y expreso de cada persona (LSSI, art. 21 y RGPD). Usa un formulario con casilla sin marcar, informa de para qué usarás el correo y ofrece en cada envío un enlace para darse de baja. Nunca pongas los correos en «Para» o «CC»: usa una herramienta de envío o «CCO»."},

    /* ---------------- MARKETING CULTURAL ---------------- */
    {id:"cultural", titulo:"Marketing cultural y gestión de la experiencia",
     k:["marketing cultural","cultura","cultural","sector cultural","industrias creativas","experiencia","gestion de la experiencia","xs","7+7","7 mas 7","marketing mix","variables","publicos culturales","fidelizar publicos","festival","museo","teatro","biblioteca"],
     r:"En la cultura, el marketing va más allá de vender entradas: busca crear vínculos emocionales y compromisos a largo plazo con los públicos.\n\nModelo instrumental y de relación (7+7):\n• 7 variables instrumentales: servicio (la propuesta cultural), precio, distribución (dónde y cuándo), personas, proceso (la experiencia de principio a fin), entorno físico y comunicación.\n• 7 relaciones con actores clave: públicos, centros educativos, entidades públicas, entidades privadas y patrocinadores, medios, creadores y comunidad local.\n\nGestión de la experiencia:\n1) Diseña el recorrido completo: antes (información, compra fácil), durante (acogida, accesibilidad, ambiente) y después (agradecimiento, encuesta, invitación a volver).\n2) Escucha: encuestas breves y comentarios, y actúa sobre ellos.\n3) Convierte a las personas asistentes en prescriptoras: invítalas a compartir y a traer a alguien.\n4) Crea comunidad: amistades del proyecto, voluntariado, actividades para socios."},

    {id:"branding", titulo:"Marca e identidad visual (branding)",
     k:["branding","marca","identidad visual","identidad","logo","logotipo","imagen de marca","colores","tipografia","manual de marca","valores","prescriptores","boca a boca","reputacion"],
     r:"Una marca sólida es una promesa que se cumple: facilita que la gente viva una experiencia positiva y te recomiende de boca en boca.\n\nPasos:\n1) Define los valores (3 como máximo) y la personalidad: ¿cercana, experta, valiente?\n2) Nombre y lema fáciles de recordar y de pronunciar.\n3) Identidad visual: logotipo en varias versiones (color, una tinta, horizontal), 2 o 3 colores con buen contraste y 1 o 2 tipografías legibles.\n4) Un manual de marca sencillo y plantillas (redes, presentaciones, carteles) para que todo el equipo lo use igual.\n5) Coherencia: lo que dices y lo que haces deben coincidir. La reputación se construye con hechos.\n\nSi el proyecto tiene financiación pública o europea, reserva espacio para los logos obligatorios y respeta sus normas.\n\n💡 En Compartir para crear, la marca es la insignia azul de nodos conectados y el lema «El foro donde el conocimiento y la práctica colaboran»."},

    {id:"rural", titulo:"Comunicación en el medio rural y comunitario",
     k:["rural","medio rural","pueblo","pueblos","comunitario","comunidad local","vecinos","vecindario","barrio","participacion","participacion comunitaria","cuerpo a cuerpo","proximidad","boca oreja"],
     r:"En el medio rural o en proyectos comunitarios hay que ir a buscar a los públicos allí donde están.\n\n🤝 Cuerpo a cuerpo:\n• Presentaciones en el bar, la plaza, el mercado, la parroquia, la escuela o el centro de salud.\n• Carteles en los comercios, el bando municipal, la radio y la revista local.\n• Personas clave como aliadas: alcaldía, asociaciones, AMPA, profesorado, personal sanitario.\n\n🙋 Participación activa:\n• Invita a los vecinos y vecinas a decidir y a hacer, no solo a asistir: mesas de ideas, comisiones, voluntariado.\n• Cuenta historias con caras conocidas del pueblo.\n• Devuelve los resultados a la comunidad con una fiesta, una exposición o una reunión abierta.\n\n📱 Lo digital como complemento: grupos de WhatsApp y Facebook del pueblo. Ten en cuenta la brecha digital y no dejes fuera a las personas mayores.\n\nEl objetivo es que la comunidad haga suyo el proyecto: cuando dicen «nuestro proyecto», lo has conseguido."},

    /* ---------------- ACCESIBILIDAD Y LEGAL ---------------- */
    {id:"accesible", titulo:"Comunicación accesible e inclusiva", ley:["arasaac"],
     k:["accesible","accesibilidad","hago accesible","hacer accesible","video accesible","accesible un video","inclusiva","inclusivo","lectura facil","texto alternativo","alt","subtitulos","contraste","camelcase","hashtags accesibles","lenguaje inclusivo","lenguaje claro","pictogramas","lengua de signos","discapacidad"],
     r:"Una comunicación accesible llega a más personas y es una obligación para las entidades públicas.\n\n✅ Lista rápida:\n1) Texto alternativo en las imágenes: describe lo importante en 1 o 2 frases.\n2) Subtítulos en todos los vídeos, y transcripción en los audios y pódcast.\n3) Hashtags en «CamelCase» (#SaberYHacer, no #saberyhacer) para que los lectores de pantalla los lean bien.\n4) Emojis con moderación y al final: el lector de pantalla los lee uno a uno.\n5) Buen contraste de color y letra de 12 puntos o más en documentos y carteles. No pongas texto importante solo dentro de imágenes.\n6) Lenguaje claro: frases cortas, sin siglas sin explicar. Para algunos públicos, lectura fácil con pictogramas (ARASAAC).\n7) Lenguaje inclusivo y no estereotipado: «personas con discapacidad», no «discapacitados».\n8) En los eventos: espacios accesibles, intérprete de lengua de signos si se pide y bucle magnético.\n\nEl bot ♿ Asesor de Inclusión tiene más recursos."},

    {id:"imagen", titulo:"Fotos, derechos de imagen y protección de datos", ley:["imagen","lopd","lpi"],
     k:["foto","fotos","fotografias","derecho de imagen","derechos de imagen","consentimiento","autorizacion","menores","ninos","alumnos","alumnado","pacientes","publicar fotos","imagenes","musica","derechos de autor","copyright","banco de imagenes"],
     r:"Antes de publicar fotos o vídeos:\n\n👤 Personas identificables: necesitas su consentimiento para difundir su imagen (LO 1/1982 y RGPD). Pídelo por escrito, indicando dónde se publicará y para qué.\n\n🧒 Menores: por debajo de 14 años, el consentimiento lo dan madres, padres o tutores; desde los 14, la propia persona menor (LOPDGDD, art. 7). Aun con permiso, prioriza fotos en las que no se reconozcan caras (de espaldas, manos, plano general) y nunca publiques nombres, centro y curso a la vez.\n\n🏥 Pacientes y personas en situación vulnerable: máxima prudencia y nunca datos de salud identificables.\n\n🎵 Imágenes, música y textos de otros: necesitas permiso o una licencia (Ley de Propiedad Intelectual). Usa bancos libres (Creative Commons, dominio público) y cita la autoría.\n\n💡 Ten un modelo de autorización de imagen para tus actividades y guarda los consentimientos firmados."},

    {id:"crisis", titulo:"Comentarios negativos y crisis de reputación",
     k:["comentarios negativos","critica","criticas","criticando","nos critican","critican","nos estan criticando","crisis","crisis de reputacion","reputacion online","troll","trolls","mala resena","queja publica","polemica","haters"],
     r:"Ante comentarios negativos o una crisis:\n\n1) No respondas en caliente. Respira, entiende qué pasa y si hay parte de razón.\n2) Distingue:\n• Crítica legítima: agradece, responde con datos y explica qué vas a hacer.\n• Duda o error: corrige con amabilidad.\n• Troll o insulto: no entres al trapo. Aplica las normas de la red o del foro (ocultar, denunciar).\n3) Responde en público con brevedad y lleva los detalles a un canal privado.\n4) Si te equivocaste, pide disculpas sin excusas y explica la solución.\n5) En una crisis seria: un único portavoz, un mensaje coordinado, actualizaciones periódicas y un registro de todo.\n\nPrevención: escucha activa (alertas con el nombre del proyecto), normas de participación claras y una comunidad fuerte que te conozca."},

    /* ---------------- COMPARTIR PARA CREAR ---------------- */
    {id:"syh", titulo:"Qué es Compartir para crear",
     k:["que es saber y hacer","que es compartir para crear","compartir para crear","saber y hacer","esta web","de que se trata","que es esta web","explicame la web"],
     r:"🌟 Compartir para crear es un foro colaborativo y gratuito donde profesionales de Educación, Salud, Inclusión y Nutrición comparten conocimiento (teoría y evidencia) y práctica (experiencia y resultados).\n\nOfrece:\n• 🗣️ Foro para plantear casos y problemas reales y resolverlos entre sectores.\n• 💼 Ofertas de empleo del sector.\n• 📰 Noticias que se actualizan cada día.\n• 🏢 Bots especializados en inclusión, empleo, moderación, difusión…\n\nEnlace: {{WEB}}\nLema: «El foro donde el conocimiento y la práctica colaboran»."},

    {id:"atraer", titulo:"Cómo atraer especialistas a Compartir para crear",
     k:["atraer","atraer especialistas","especialistas","miembros","captar","captacion","nuevos usuarios","hacer crecer","crecer","comunidad","invitar","dinamizar"],
     r:"Las personas se unen a una comunidad cuando ven algo útil para ellas. Muestra beneficios concretos según el sector:\n\n• 🏫 Educación: «¿Tienes un caso de aula difícil? Aquí lo resuelves con otros docentes, orientación, salud e inclusión».\n• 🏥 Salud: «Comparte tu experiencia clínica con docentes y familias, y conoce cómo se aplica fuera de la consulta».\n• ♿ Inclusión: «Encuentra evidencia y prácticas que funcionan, y profesionales de otros ámbitos para coordinarte».\n• 🥗 Nutrición: «Lleva la evidencia a comedores escolares, centros y familias».\n\nAcciones:\n1) Siembra el foro con 5-10 preguntas buenas y con respuestas antes de invitar.\n2) Invita de uno en uno, con un mensaje personal, a perfiles clave que puedan animar.\n3) Preséntalo en asociaciones, colegios profesionales, CEP, servicios de salud y universidades.\n4) Comparte cada semana un caso resuelto del foro (anonimizado) en redes.\n5) Agradece y destaca las mejores aportaciones."},

    {id:"difundirweb", titulo:"Ideas para difundir Compartir para crear",
     k:["difundir la web","difundir saber y hacer","difundir compartir para crear","promocionar la web","dar a conocer la web","compartir la web","ideas para difundir","donde promocionar","promocionar","promocion","publicidad"],
     r:"Plan de difusión en 4 semanas:\n\n• Semana 1: el equipo y las personas cercanas comparten el enlace con un mensaje personal (WhatsApp, correo, LinkedIn).\n• Semana 2: un mensaje por sector en LinkedIn y Facebook (pregúntame «atraer especialistas» para ver los textos), con una imagen de la web y el lema.\n• Semana 3: correos a asociaciones, colegios profesionales, centros educativos y de salud, ofreciendo una presentación breve.\n• Semana 4: primer «caso resuelto del foro» en redes y una invitación a participar.\n\n📲 Mensaje listo para copiar:\n«¿Te dedicas a la Educación, la Salud, la Inclusión o la Nutrición? En Compartir para crear compartimos casos reales y los resolvemos juntando evidencia y experiencia. Es gratuito: {{WEB}}»\n\nSiempre con el enlace oficial y sin enviar correos masivos a personas que no lo han pedido (pregúntame «boletín»)."},

    {id:"revisar", titulo:"Revisar una publicación antes de difundirla",
     k:["revisa mi post","revisar post","revisar un post","revisar una publicacion","revisa mi texto","revisar publicacion","revisa mi publicacion","revisar un texto","revisar mi texto","esta bien mi post","corregir post"],
     r:"Escribe «Revisa mi post:» seguido del texto. Por ejemplo:\n\nRevisa mi post: ¿Sabías que 1 de cada 4 adolescentes no hace actividad física? Presentamos nuestra guía gratuita…\n\nRevisaré la longitud por red, el gancho, la llamada a la acción, los hashtags accesibles, los emojis y las mayúsculas, la mención a la financiación europea, las fotos de menores y los posibles problemas de respeto o de datos personales."},

    {id:"gracias", titulo:"De nada",
     k:["gracias","muchas gracias","genial","perfecto","vale","ok","encantado"],
     r:"¡De nada! 📣 Recuerda: una buena difusión combina estrategia y corazón. Cuando quieras, revisamos tu plan o tu próxima publicación."}
  ];

  /* ---------------- Revisión de publicaciones ---------------- */
  function revisarPost(texto){
    const raw=String(texto||"").trim();
    const out=[]; let ok=[];
    const len=[...raw].length;
    const lineas=raw.split(/\n+/).filter(Boolean);
    const primera=(lineas[0]||"");
    // Longitud por red
    out.push("📏 Longitud: "+len+" caracteres. "+(len<=280?"Cabe en X/Bluesky (280-300).":"No cabe en X (280): resúmelo o conviértelo en hilo.")+
      (len>210?" En LinkedIn solo se ven unos 210 caracteres antes de «ver más»: lo importante, arriba.":"")+
      (len>125?" En Instagram se ven unos 125 antes de «más».":""));
    // Gancho
    const pl=[...primera].length;
    if(/^(hola|buenos dias|buenas|os presentamos|queremos compartir|hoy queremos)/i.test(primera)) out.push("🪝 Gancho: empiezas con una fórmula de saludo o presentación. Prueba con una pregunta, un dato o una frase concreta: «¿Sabías que…?», «1 de cada 4…».");
    else if(pl>140) out.push("🪝 Gancho: la primera frase es larga ("+pl+" caracteres). Acórtala para que atrape a la primera.");
    else if(/\?|(^|\D)\d{1,4}(\D|$)/.test(primera.replace(/(\+34)?[\s.-]?[6789](?:[\s.-]?\d){8}/g,""))) ok.push("buen gancho (pregunta o dato al principio)");
    else out.push("🪝 Gancho: valora abrir con una pregunta o un dato que despierte interés.");
    // CTA
    const cta=/(descarga|descubre|inscr[ií]bete|ap[uú]ntate|participa|comparte|visita|lee |l[eé]elo|[uú]nete|reg[ií]strate|m[aá]s info|consulta|escr[ií]benos|cu[eé]ntanos|pregunta|enlace|link|https?:\/\/|ap[uú]ntate|reserva|mira |ver m[aá]s|haz clic|entra en)/i.test(raw);
    if(cta) ok.push("tiene llamada a la acción"); else out.push("👉 Llamada a la acción: no dices qué quieres que haga la gente. Añade una: «Descarga la guía», «Cuéntanos tu experiencia», «Inscríbete aquí: enlace».");
    // Hashtags
    const tags=raw.match(/#[\wÀ-ÿñÑ]+/g)||[];
    if(tags.length>5) out.push("#️⃣ Hashtags: usas "+tags.length+". Con 2-5 relevantes es suficiente; más resta credibilidad y alcance (en LinkedIn, 3-5).");
    const malos=tags.filter(h=>h.length>9&&h.slice(1)===h.slice(1).toLowerCase()&&!/\d/.test(h));
    if(malos.length) out.push("♿ Hashtags accesibles: escribe "+malos.slice(0,3).join(", ")+" en «CamelCase» (cada palabra con mayúscula, por ejemplo #SaberYHacer) para que los lectores de pantalla los lean bien.");
    else if(tags.length) ok.push("hashtags legibles");
    // Emojis
    const emojis=(raw.match(/\p{Extended_Pictographic}/gu)||[]).length;
    if(emojis>6) out.push("😀 Emojis: hay "+emojis+". El lector de pantalla los lee uno a uno: deja 2-4 y no los uses para sustituir palabras.");
    // Mayúsculas
    const pals=raw.split(/\s+/).filter(w=>/[A-ZÁÉÍÓÚÑ]{4,}/.test(w));
    if(pals.length>=3) out.push("🔠 Mayúsculas: hay varias palabras en MAYÚSCULAS ("+pals.slice(0,3).join(", ")+"). En redes se interpreta como gritar y dificulta la lectura.");
    // Enlace
    if(!/https?:\/\/|www\.|\.(es|com|org|eus|eu)\b/i.test(raw)&&/(enlace|link|web|guia|gu[ií]a|descarga|inscr)/i.test(raw)) out.push("🔗 Enlace: mencionas una web, una guía o una inscripción, pero no veo el enlace. Añádelo (en Instagram, «enlace en la bio»).");
    // Financiación UE
    if(/(erasmus|horizonte europa|horizon|feder|fse|fondos europeos|uni[oó]n europea|europa creativa)/i.test(raw)&&!/(cofinanciado|financiado) por la uni[oó]n europea/i.test(raw)) out.push("🇪🇺 Financiación europea: si el proyecto tiene fondos de la UE, incluye el emblema y la frase «Financiado por la Unión Europea» o «Cofinanciado por la Unión Europea», según corresponda.");
    // Imágenes y menores
    if(/(foto|imagen|v[ií]deo|video|reel|grabaci)/i.test(raw)){
      out.push("🖼️ Imagen o vídeo: añade texto alternativo a las imágenes y subtítulos a los vídeos."+(/(ni[nñ]os|ni[nñ]as|alumn|menores|chavales|adolescentes|beb[eé]s|escolares|chicos|chicas)/i.test(raw)?" Si aparecen menores, comprueba que tienes la autorización de sus familias (o la suya, desde los 14 años) y evita que se reconozcan caras.":""));
    }
    // Longitud mínima
    if(len<40) out.push("➕ Es muy breve. Añade contexto: qué, para quién y por qué importa.");
    const n=out.length-1; // el primero es la longitud (informativo)
    const cab=n===0?"🌟 ¡Publicación lista para difundir!":n<=2?"👍 Buena base. Algunos ajustes:":"🛠️ Puedes mejorarla bastante:";
    return cab+(ok.length?"\n\n✅ Bien: "+ok.join(" · ")+".":"")+"\n\n"+out.join("\n\n");
  }

  return {FUENTES, PLAN, TEMAS, revisarPost};
})();
