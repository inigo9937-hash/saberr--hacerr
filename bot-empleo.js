/* ==========================================================================
   Compartir para crear · Conocimiento del bot «Director de Empleo»
   (Empleo y Oportunidades · Orientación laboral y búsqueda de empleo)
   --------------------------------------------------------------------------
   Basado en el material aportado por el equipo (modelo de orientación,
   Itinerario Personalizado de Inserción, IA, coaching, empleo con apoyo y
   dinámicas de empleabilidad) y en la normativa verificada en el BOE.
   - TEMAS: k = palabras clave (minúsculas, sin tildes); r = respuesta.
     Marcadores que rellena empleoReply() en index.html:
       {{OFERTAS}}  frase con el número de ofertas publicadas ahora en la web
       {{EMAIL}}    correo de contacto del equipo
   - revisarPresentacion(texto): aplica «Prohibido decir soy» y los 4 ejes
     de la propuesta de valor a una presentación profesional.
   - revisarObjetivo(texto): comprueba si un objetivo es SMART.
   Para ampliar el bot basta con añadir entradas a TEMAS.
   ========================================================================== */
window.SYH_EMPLEO = (function(){

  const LEYES = {
    empleo:{t:"Ley 3/2023, de 28 de febrero, de Empleo (arts. 56-58: perfil, tutorización e itinerario)",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365"},
    apoyo:{t:"Real Decreto 870/2007, programa de empleo con apoyo",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2007-13588"},
    lgd:{t:"RDL 1/2013, Ley General de derechos de las personas con discapacidad (art. 42: cuota del 2 %)",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2013-12632"},
    agencias:{t:"RD 1796/2010, agencias de colocación",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2010-20151"},
    igualdad:{t:"Ley 15/2022, integral para la igualdad de trato y la no discriminación",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2022-11589"},
    lopd:{t:"LOPDGDD, protección de datos personales",url:"https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673"},
    lanbide:{t:"Lanbide – Servicio Vasco de Empleo",url:"https://www.lanbide.euskadi.eus/"},
    sepe:{t:"SEPE – Servicio Público de Empleo Estatal",url:"https://www.sepe.es/"},
    europass:{t:"Europass – CV y carta de presentación europeos",url:"https://europass.europa.eu/es"}
  };

  const FASES = [
    {n:"Recepción y acogida",d:"Primer contacto para recoger las inquietudes de la persona, con conversación libre y entrevista pautada."},
    {n:"Análisis de información y diagnóstico",d:"Evaluar el currículum, las habilidades y las barreras para definir un objetivo profesional realista."},
    {n:"Definición del plan de acción",d:"Diseño consensuado con formación, entrenamiento en competencias y estrategias de búsqueda activa."},
    {n:"Desarrollo y acompañamiento",d:"Ejecutar las actividades con tutoría: prospección con empresas, adaptación de candidaturas y redefinición del plan si hace falta."},
    {n:"Finalización y seguimiento",d:"Evaluar los logros tras conseguir un contrato o cumplir los hitos de empleabilidad fijados."}
  ];

  const DINAMICAS = [
    {n:"Anatomía de una oferta de empleo",id:"anatomia"},
    {n:"Prohibido decir «soy»",id:"prohibidosoy"},
    {n:"La entrevista STAR",id:"star"},
    {n:"El ejercicio del minuto",id:"minuto"},
    {n:"Construcción de la propuesta de valor",id:"propuesta"}
  ];

  const TEMAS = [
    /* ---------------- MODELO Y MARCO ---------------- */
    {id:"orientacion", titulo:"Modelo de orientación laboral: los 3 pilares", ley:["empleo"],
     k:["orientacion laboral","orientacion profesional","modelo de orientacion","pilares","marco normativo","normativa de orientacion","ley de empleo","servicios garantizados","orientador","orientadora","orientadores","tutor de empleo","que es la orientacion"],
     r:"La orientación profesional es un acompañamiento continuo a lo largo de las transiciones laborales: de los estudios al empleo, entre empleos o tras un periodo de desempleo.\n\nLa Ley 3/2023 de Empleo (art. 56) garantiza a toda persona demandante tres servicios:\n\n1) 👤 Perfil individualizado: un diagnóstico inicial de competencias, formación, experiencia, disponibilidad y necesidades. También tiene en cuenta la edad, la situación familiar, el territorio y la interseccionalidad.\n2) 🗺️ Itinerario o plan personalizado: actuaciones de formación y de búsqueda activa, acordadas con la persona. Se formaliza en un «acuerdo de actividad».\n3) 🧑‍🏫 Tutorización individual: una persona tutora de referencia asesora y hace seguimiento continuado, presencial o a distancia. La ley exige que sea libre de sesgos de género, edad, origen o discapacidad.\n\nEn Euskadi estos servicios los presta Lanbide, directamente o a través de entidades colaboradoras.\n\nPregúntame por «las 5 fases del itinerario» para ver cómo se aplica."},

    {id:"ipi", titulo:"Itinerario Personalizado de Inserción (IPI): las 5 fases", ley:["empleo"],
     k:["itinerario","ipi","ipil","itinerario personalizado","itinerario de insercion","fases","5 fases","cinco fases","fases del itinerario","metodologia","proceso de insercion","plan personalizado","insercion laboral","insercion sociolaboral"],
     r:"El Itinerario Personalizado de Inserción Laboral es una herramienta flexible y centrada en la persona. Organiza la intervención en 5 fases:\n\n{{FASES}}\n\nNo es lineal: si cambia la situación de la persona (salud, cuidados, una oferta que no encaja), se vuelve al diagnóstico o se redefine el plan.\n\nPregúntame por cualquier fase (por ejemplo «fase de acogida» o «diagnóstico») y te doy pautas y herramientas concretas."},

    {id:"acogida", titulo:"Fase 1 · Recepción y acogida",
     k:["acogida","recepcion","primera entrevista","primer contacto","primera sesion","entrevista inicial","entrevista pautada","vinculo","alianza"],
     r:"Objetivo: crear vínculo y recoger las inquietudes de la persona.\n\nPautas:\n1) Empieza con conversación libre: «¿Qué te trae por aquí? ¿Qué te gustaría conseguir?».\n2) Explica qué es el servicio, cuánto dura, qué se espera de cada parte y que la información es confidencial.\n3) Pasa después a una entrevista pautada: datos básicos, formación, experiencia, situación actual y expectativas.\n4) Escucha activa: parafrasea, no juzgues, toma nota de sus palabras.\n5) Acaba con un primer compromiso pequeño y una fecha para la siguiente sesión.\n\n💡 Si la persona viene derivada (servicios sociales, salud mental), pide permiso para coordinarte con quien la deriva."},

    {id:"diagnostico", titulo:"Fase 2 · Análisis y diagnóstico de empleabilidad",
     k:["diagnostico","analisis","perfil","perfilado","empleabilidad","evaluar","evaluacion inicial","competencias","barreras","dafo","objetivo profesional","balance de competencias","fortalezas"],
     r:"Objetivo: definir un objetivo profesional realista.\n\nQué analizar:\n• Formación y experiencia, incluida la no formal: voluntariado, cuidados, prácticas.\n• Competencias técnicas y transversales: comunicación, trabajo en equipo, digitales.\n• Disponibilidad: horarios, movilidad, carné, conciliación.\n• Barreras: brecha digital, idioma, salud, cargas familiares, tiempo en desempleo, discriminación.\n• Intereses, valores y expectativas salariales.\n• Mercado local: qué sectores contratan en su zona.\n\nHerramientas útiles: entrevista en profundidad, balance de competencias, DAFO personal y cuestionarios de intereses.\n\nResultado: uno o dos objetivos profesionales («auxiliar de comedor escolar en Bilbao, media jornada») y la lista de competencias que hay que reforzar."},

    {id:"plan", titulo:"Fase 3 · Definición del plan de acción", ley:["empleo"],
     k:["plan de accion","definir el plan","acuerdo de actividad","compromiso de actividad","plan de trabajo","consensuado","acciones formativas","formacion para el empleo","compromisos"],
     r:"Objetivo: acordar qué se va a hacer, quién lo hace y cuándo.\n\nUn buen plan incluye:\n1) Itinerario formativo: cursos, certificados de profesionalidad, acreditación de la experiencia.\n2) Entrenamiento en competencias: entrevista, digitales, habilidades sociales.\n3) Búsqueda activa: canales, número de candidaturas por semana, red de contactos.\n4) Apoyos y recursos: conciliación, transporte, servicios sociales.\n5) Calendario con hitos y fechas de revisión.\n\n✍️ Que sea consensuado: la persona debe sentir el plan como suyo. Formula cada acción como objetivo SMART (pregúntame «objetivos SMART»).\n\nEn los servicios públicos el plan se formaliza en un acuerdo de actividad. La persona se compromete a colaborar y a hacer las acciones acordadas, salvo causa justificada (Ley 3/2023, art. 58)."},

    {id:"acompanamiento", titulo:"Fase 4 · Desarrollo y acompañamiento",
     k:["acompanamiento","desarrollo","tutoria","tutorias","seguimiento de acciones","prospeccion","prospeccion empresarial","intermediacion","empresas colaboradoras","redefinir","adaptar candidatura"],
     r:"Objetivo: poner el plan en marcha con apoyo y ajustarlo.\n\nTareas de la persona orientadora:\n• Tutorías periódicas para revisar avances, dificultades y motivación.\n• Prospección con empresas: identificar vacantes y necesidades, presentar candidaturas y concertar prácticas.\n• Adaptar el CV y la carta a cada oferta (pregúntame «currículum»).\n• Preparar las entrevistas y hacer el análisis después de cada una.\n• Redefinir el plan si algo no funciona. No es un fracaso: es parte del proceso.\n\n💡 Registra cada contacto y cada acción: te ayuda a ver el progreso y a justificar el itinerario."},

    {id:"seguimiento", titulo:"Fase 5 · Finalización y seguimiento",
     k:["finalizacion","cierre","seguimiento","post insercion","mantenimiento del empleo","indicadores","evaluar resultados","hitos","logros","despues del contrato"],
     r:"Objetivo: evaluar lo conseguido y sostener el empleo.\n\n1) Evalúa con la persona: qué objetivos se cumplieron, qué aprendió, qué le ayudó.\n2) Si hay contrato, haz seguimiento a 1, 3 y 6 meses: adaptación, relación con el equipo, dudas sobre la nómina o el contrato.\n3) Si no hay contrato pero se cumplieron hitos (formación acabada, más entrevistas, CV listo), reconócelo y decide si se cierra o se abre una nueva etapa.\n\nIndicadores útiles: inserción a 6 meses, calidad del empleo (duración, jornada), mejora de competencias y satisfacción de la persona."},

    /* ---------------- IA Y TECNOLOGÍA ---------------- */
    {id:"ia", titulo:"Inteligencia artificial en la orientación laboral", ley:["lopd"],
     k:["ia","inteligencia artificial","chatgpt","chat gpt","gemini","copilot","herramientas digitales","tecnologia","futurepath","simular trayectorias","prompt","prompts"],
     r:"La IA es un apoyo para agilizar tareas. No sustituye el criterio técnico ni el vínculo humano.\n\nUsos útiles:\n• Adaptar un CV a una oferta concreta.\n• Redactar una carta de presentación.\n• Preparar argumentos y simular entrevistas.\n• Explorar profesiones y trayectorias. Algunas plataformas, como FuturePath AI, simulan historias profesionales futuras en texto, audio o vídeo.\n\nEjemplos de instrucciones:\n• «Adapta este CV a esta oferta destacando las competencias que pide. No inventes experiencia.»\n• «Hazme 5 preguntas de entrevista por competencias para auxiliar de enfermería y corrige mis respuestas con el método STAR.»\n\n⚠️ Precauciones:\n1) No pegues datos personales de las personas que atiendes (nombre, DNI, salud) en herramientas externas sin su consentimiento: es un tema de protección de datos.\n2) Revisa siempre el resultado: la IA se equivoca e inventa.\n3) El texto final debe sonar a la persona, no a una plantilla."},

    {id:"accesible", titulo:"Orientación online accesible e inclusiva",
     k:["online","virtual","a distancia","telematica","videollamada","sesion online","mapa de accesibilidad","orientacion digital","brecha digital","teleformacion"],
     r:"Para que una sesión online sea accesible, ten en cuenta tres criterios:\n\n💻 Tecnológicos: una plataforma sencilla, sin instalar nada si se puede, compatible con el móvil. Activa los subtítulos y prueba antes la conexión con la persona.\n📚 Pedagógicos: sesiones cortas con pausas, objetivos claros al principio, materiales enviados antes en formato accesible (PDF etiquetado, letra grande) y pocas tareas a la vez.\n🗣️ Lingüísticos: lenguaje claro o lectura fácil, evitar tecnicismos, apoyo visual (pictogramas) y opción de intérprete de lengua de signos o de otro idioma.\n\nHay guías, como el «Mapa de Accesibilidad», que ayudan a revisar estos criterios. Si hay brecha digital, ofrece siempre una alternativa presencial o telefónica.\n\nEl bot ♿ Asesor de Inclusión tiene más recursos sobre accesibilidad."},

    /* ---------------- COACHING E INCLUSIÓN ---------------- */
    {id:"coaching", titulo:"Coaching laboral",
     k:["coaching","coach","preguntas poderosas","empoderamiento","autodeterminacion","motivacion","proactividad"],
     r:"El coaching laboral promueve la autodeterminación: la persona descubre sus recursos y decide sus pasos.\n\nHerramientas clave:\n1) 🎯 Objetivos SMART (pregúntame «SMART»).\n2) ❓ Preguntas poderosas, abiertas y orientadas a la acción:\n• «¿Qué quieres conseguir exactamente?»\n• «¿Qué has hecho otras veces que te funcionó?»\n• «Si no hubiera obstáculos, ¿qué harías?»\n• «¿Qué pequeño paso puedes dar esta semana?»\n• «Del 1 al 10, ¿cuánto te comprometes? ¿Qué te haría subir un punto?»\n3) 🪞 Escucha activa y feedback concreto, sobre conductas y no sobre la persona.\n4) Celebrar los avances, por pequeños que sean.\n\nCon personas con discapacidad intelectual o en riesgo de exclusión, adapta el lenguaje, usa apoyos visuales y trabaja con metas muy concretas y cercanas."},

    {id:"smart", titulo:"Objetivos SMART",
     k:["smart","objetivo smart","objetivos smart","fijar objetivos","metas","objetivos","especifico","medible","alcanzable","relevante","temporal"],
     r:"Un objetivo SMART es:\n• S (específico): qué exactamente.\n• M (medible): cómo sabré que lo he logrado.\n• A (alcanzable): realista con mis recursos.\n• R (relevante): me acerca a mi objetivo profesional.\n• T (temporal): con fecha.\n\n❌ «Buscar trabajo.»\n✅ «Enviar 5 candidaturas adaptadas a ofertas de monitor de comedor en Bizkaia cada semana durante marzo.»\n\n🔎 Puedo revisar el tuyo. Escribe:\nRevisa mi objetivo: (tu objetivo)"},

    {id:"vulnerables", titulo:"Orientación con colectivos vulnerables",
     k:["vulnerable","vulnerables","exclusion","riesgo de exclusion","colectivos","discapacidad intelectual","resiliencia","autoestima","frustracion","larga duracion","parado de larga duracion","migrantes","personas migrantes","victimas","sinhogar","renta de garantia","rgi","ingreso minimo"],
     r:"Con personas en riesgo de exclusión o con discapacidad intelectual, el enfoque debe ser integral: no solo empleo, también lo emocional y lo social.\n\nClaves:\n1) Trabaja la resiliencia, la autoestima y la gestión de la frustración, sobre todo tras experiencias laborales fallidas. Revisad juntos qué pasó, sin culpas, y qué se aprendió.\n2) Pon metas pequeñas y alcanzables para recuperar la sensación de logro.\n3) Haz visibles las competencias ocultas: cuidados, voluntariado, oficios informales.\n4) Usa apoyos visuales, lectura fácil y tiempos más largos.\n5) Coordínate con servicios sociales, salud y entidades del tercer sector (pregúntame «coordinación»).\n6) Valora el empleo con apoyo cuando la persona lo necesite (pregúntame «empleo con apoyo»).\n\nLa Ley de Empleo considera colectivos prioritarios, entre otros, a las personas con discapacidad, a las desempleadas de larga duración, a las mayores de 45 años y a las jóvenes con baja cualificación."},

    {id:"apoyo", titulo:"Empleo con apoyo y preparador laboral", ley:["apoyo","lgd"],
     k:["empleo con apoyo","preparador laboral","preparadora laboral","job coach","rd 870","870/2007","apoyo en el puesto","mediacion con la empresa","adaptacion del puesto","centro especial de empleo","cee"],
     r:"El empleo con apoyo es un conjunto de acciones de orientación y acompañamiento individualizado en el propio puesto de trabajo, en una empresa ordinaria (RD 870/2007).\n\nEl preparador o preparadora laboral:\n• Elabora un programa de adaptación al puesto.\n• Media entre la persona trabajadora, la empresa y sus compañeros y compañeras.\n• Enseña las tareas del puesto, con adaptaciones metodológicas (secuencias, pictogramas, anticipación).\n• Apoya las habilidades sociales y la integración en el equipo.\n• Retira los apoyos poco a poco, a medida que la persona gana autonomía.\n\nQuién puede acceder al programa público (art. 3):\n• Personas con parálisis cerebral, trastorno de la salud mental, discapacidad intelectual o TEA con un grado de discapacidad igual o superior al 33 %.\n• Personas con discapacidad física o sensorial con un grado igual o superior al 65 %, y personas sordas o con discapacidad auditiva con un grado igual o superior al 33 %.\n\nLos proyectos duran de 6 meses a 1 año, prorrogables hasta 2 años más (art. 5).\n\nRecuerda que las empresas con 50 o más trabajadores deben reservar al menos el 2 % de la plantilla a personas con discapacidad (LGD, art. 42)."},

    {id:"coordinacion", titulo:"Coordinación con servicios sociales y otros profesionales", ley:["lopd"],
     k:["coordinacion","coordinar","servicios sociales","trabajo social","trabajadora social","derivacion","derivar","red","trabajo en red","interprofesional","holistico","entorno familiar"],
     r:"Para responder de forma integral a la persona y a su entorno, coordínate con servicios sociales, salud, educación y el tercer sector.\n\nBuenas prácticas:\n1) Pide el consentimiento de la persona antes de compartir información, y comparte solo lo necesario (protección de datos).\n2) Acordad una persona de referencia en cada servicio y un canal de contacto.\n3) Haced un plan común, con objetivos compartidos, para que la persona no reciba mensajes contradictorios.\n4) Haced reuniones de seguimiento periódicas o cuando surja un cambio importante: vivienda, salud, cuidados.\n5) Respetad los roles: orientación trabaja la empleabilidad; servicios sociales, las necesidades básicas y familiares.\n\n💡 En el 🗣️ Foro puedes preguntar a profesionales de otros sectores cómo se coordinan en su territorio. Hazlo sin datos de personas reales."},

    /* ---------------- DINÁMICAS ---------------- */
    {id:"dinamicas", titulo:"Dinámicas para talleres de empleabilidad",
     k:["dinamicas","dinamica","taller","talleres","actividades","actividad grupal","ejercicios","juegos","sesion grupal","formacion grupal","ideas para taller"],
     r:"Los talleres funcionan mejor cuando combinan la teoría con la práctica activa. Cinco dinámicas probadas:\n\n{{DINAMICAS}}\n\nPregúntame por cualquiera (por ejemplo «dinámica STAR» o «prohibido decir soy») y te doy los pasos, la duración y una variante accesible.\n\nSecuencia recomendada para un taller de 3 sesiones: 1) Anatomía de una oferta + Propuesta de valor · 2) Prohibido decir «soy» + STAR · 3) El ejercicio del minuto."},

    {id:"anatomia", titulo:"Dinámica · Anatomía de una oferta de empleo",
     k:["anatomia","dinamica anatomia","anatomia de una oferta","analizar ofertas","descifrar","leer una oferta","requisitos de la oferta","analizar una oferta"],
     r:"Objetivo: aprender a descifrar lo que busca quien recluta y conectarlo con las propias evidencias.\n⏱️ 45-60 min · 👥 Grupos de 3-4 · 📄 Ofertas reales impresas, rotuladores de 3 colores.\n\nPasos:\n1) Cada grupo recibe 2 o 3 ofertas reales del sector de sus participantes.\n2) Subrayan en un color los requisitos imprescindibles, en otro los deseables y en otro las «pistas ocultas» (cultura de empresa, palabras que se repiten).\n3) Traducen cada requisito a una pregunta: «trabajo en equipo» → «¿cuándo has trabajado en equipo y qué lograste?».\n4) Cada persona escribe una evidencia propia para 3 requisitos.\n5) Puesta en común: ¿qué palabras clave hay que usar en el CV y en la carta?\n\n♿ Variante accesible: ofertas en lectura fácil, con pictogramas para cada tipo de requisito."},

    {id:"prohibidosoy", titulo:"Dinámica · Prohibido decir «soy»",
     k:["prohibido decir soy","dinamica prohibido","prohibido soy","soy responsable","adjetivos","evidencias","demostrar competencias","soy organizado"],
     r:"Objetivo: sustituir los adjetivos abstractos por evidencias concretas.\n⏱️ 30-40 min · 👥 Parejas.\n\nPasos:\n1) Cada persona elige 3 cualidades que diría en una entrevista («soy responsable, organizada, resolutiva»).\n2) Regla: está prohibido decir «soy» seguido de un adjetivo. Si se dice, la pareja levanta la mano.\n3) En su lugar, hay que contar una situación real del pasado: «En el comedor escolar organicé los turnos de 120 alumnos y redujimos las esperas a la mitad».\n4) La pareja pregunta: «¿qué hiciste tú exactamente?» y «¿qué resultado hubo?».\n5) Se cambian los roles. Al final cada persona escribe sus 3 evidencias.\n\n🔎 Puedo revisar tu presentación con esta regla. Escribe:\nRevisa mi presentación: (tu texto)"},

    {id:"star", titulo:"Dinámica · La entrevista STAR",
     k:["star","dinamica star","entrevista star","metodo star","tecnica star","entrevista por competencias","preguntas por competencias","situacion tarea accion resultado","entrevista conductual"],
     r:"STAR sirve para responder preguntas por competencias («Cuéntame una vez que…») en 4 pasos:\n\n• S (Situación): contexto breve, dónde y cuándo.\n• T (Tarea): qué te tocaba resolver.\n• A (Acción): qué hiciste TÚ. Es la parte más larga, en primera persona.\n• R (Resultado): qué se consiguió, con datos si es posible, y qué aprendiste.\n\nEjemplo («Cuéntame un conflicto con un compañero»):\nS: En mi anterior centro de día, dos auxiliares chocaban por los turnos.\nT: Como coordinadora, tenía que evitar que afectara a los usuarios.\nA: Hablé con cada uno por separado, propuse un cuadrante rotativo y lo revisamos al mes.\nR: Desaparecieron las quejas y el cuadrante se adoptó en todo el centro.\n\nDinámica (45 min, tríos): una persona pregunta, otra responde con STAR y la tercera marca en una plantilla si aparecen las 4 letras. Se rota."},

    {id:"minuto", titulo:"Dinámica · El ejercicio del minuto",
     k:["ejercicio del minuto","dinamica del minuto","minuto","rueda","improvisar","fluidez","asertiva","comunicacion asertiva","preguntas al azar","hablar en publico"],
     r:"Objetivo: ganar fluidez y comunicación asertiva respondiendo sin preparación.\n⏱️ 30-45 min · 👥 En rueda · 📄 Tarjetas con preguntas de entrevista.\n\nPasos:\n1) Se prepara un montón de tarjetas: «Háblame de ti», «¿Por qué quieres este puesto?», «¿Cuál es tu mayor error?», «¿Dónde te ves en 3 años?»…\n2) Por turnos, cada persona toma una tarjeta al azar y responde durante al menos 1 minuto completo (alguien cronometra).\n3) Estructura sugerida: idea principal → ejemplo concreto → cierre conectado con el puesto.\n4) El grupo da feedback con la regla «1 cosa que funcionó + 1 cosa a mejorar».\n5) Segunda ronda con otra tarjeta, para notar la mejora.\n\n♿ Variante: empezar con 30 segundos, permitir una tarjeta de apoyo con palabras clave o pictogramas y practicar antes en parejas."},

    {id:"propuesta", titulo:"Dinámica · La propuesta de valor (presentación profesional)",
     k:["propuesta de valor","dinamica propuesta de valor","presentacion profesional","pitch","elevator pitch","hablame de ti","presentarme","como presentarme","marca personal","quien soy","presentacion"],
     r:"Objetivo: redactar una presentación profesional breve y potente.\n\nResponde a 4 ejes:\n1) ¿Qué sé hacer? (competencias)\n2) ¿A quién puedo ayudar? (tipo de empresa, centro o personas)\n3) ¿Qué problema resuelvo?\n4) ¿En qué experiencia me respaldo? (datos, años, logros)\n\nEjemplo: «Soy técnica en integración social con 4 años de experiencia en centros de día. Ayudo a equipos que atienden a personas mayores a mantener su autonomía con actividades adaptadas. En mi último centro, el programa de estimulación que diseñé redujo las caídas un 20 %.»\n\nDinámica (40 min): cada persona escribe los 4 ejes en una ficha, redacta 3 o 4 frases y la presenta en 30 segundos. El grupo dice qué eje quedó más débil.\n\n🔎 Puedo revisar la tuya. Escribe:\nRevisa mi presentación: (tu texto)"},

    /* ---------------- BÚSQUEDA DE EMPLEO ---------------- */
    {id:"cv", titulo:"Cómo mejorar tu currículum", ley:["europass"],
     k:["cv","curriculum","curriculo","curriculum vitae","hoja de vida","mejorar mi cv","hacer un cv","plantilla de cv"],
     r:"Un buen CV se adapta a cada oferta.\n\n1) Arriba: nombre, teléfono, correo profesional, localidad y un titular («Educador infantil · Inglés B2»).\n2) Perfil de 3 líneas con tu propuesta de valor (pregúntame «propuesta de valor»).\n3) Experiencia en orden inverso: puesto, entidad, fechas y 2 o 3 logros con verbos de acción y datos («Diseñé…», «Coordiné a 8 monitores…»).\n4) Formación, idiomas y competencias digitales.\n5) Usa las palabras clave de la oferta: muchas empresas filtran por ellas.\n6) Una o dos páginas, letra legible y sin faltas. Envíalo en PDF.\n\nNo hace falta incluir foto, edad, estado civil ni DNI: no pueden ser motivo de selección.\n\n💡 Para adaptarlo, analiza antes la oferta (pregúntame «anatomía de una oferta»). Si usas IA, pídele que no invente nada. Tienes una plantilla gratuita en Europass."},

    {id:"carta", titulo:"Carta de presentación",
     k:["carta de presentacion","carta","motivacion","carta de motivacion","autocandidatura","email de candidatura"],
     r:"Una carta breve (3 párrafos) y personalizada:\n\n1) Por qué escribes: el puesto concreto, o tu interés si es una autocandidatura, y por qué esa entidad.\n2) Qué aportas: 2 o 3 evidencias conectadas con los requisitos de la oferta. Usa la regla «Prohibido decir soy»: hechos, no adjetivos.\n3) Cierre: tu disponibilidad y la propuesta de una entrevista.\n\nConsejos:\n• Dirígela a una persona si sabes su nombre.\n• Máximo una página; en un correo, aún más corta.\n• En el asunto, pon el puesto y tu nombre.\n• La IA puede ayudarte con un primer borrador, pero revísalo para que suene a ti."},

    {id:"entrevista", titulo:"Preparar una entrevista de trabajo",
     k:["entrevista","entrevista de trabajo","preparar entrevista","preguntas de entrevista","que me van a preguntar","nervios","defectos","virtudes","debilidades","pretensiones salariales","videoentrevista"],
     r:"Prepárala en 5 pasos:\n\n1) Investiga la entidad: qué hace, a quién atiende, sus valores y noticias recientes.\n2) Relee la oferta y prepara una historia STAR para cada competencia que pide (pregúntame «STAR»).\n3) Ensaya las preguntas clásicas en voz alta: «Háblame de ti», «¿Por qué este puesto?», «Un punto débil» (uno real que estés mejorando), «¿Dónde te ves en 3 años?». El «ejercicio del minuto» ayuda mucho.\n4) Prepara 2 o 3 preguntas para hacer tú: sobre el equipo, la formación o el primer mes.\n5) Logística: ruta, puntualidad y documentos. Si es por videollamada, prueba la cámara y la conexión y busca un fondo neutro.\n\nDespués, anota qué preguntaron y qué mejorarías.\n\nℹ️ No están permitidas las preguntas sobre embarazo, hijos, religión, ideología u orientación sexual. Puedes reconducirlas con amabilidad."},

    {id:"busqueda", titulo:"Estrategias de búsqueda activa de empleo", ley:["lanbide","sepe"],
     k:["buscar empleo","buscar trabajo","busco trabajo","busco empleo","donde busco","donde buscar trabajo","bizkaia","gipuzkoa","alava","araba","euskadi","busqueda de empleo","busqueda activa","encontrar trabajo","donde buscar","portales de empleo","lanbide","sepe","red de contactos","networking","mercado oculto","inscribirme","demandante de empleo","paro"],
     r:"Combina varios canales:\n\n1) 🏛️ Servicios públicos: inscríbete como demandante en Lanbide (en Euskadi) o en el servicio de empleo de tu comunidad. Te asignan orientación, formación y ofertas.\n2) 💼 Aquí, en la pestaña 💼 Ofertas de empleo, con ofertas de Educación, Salud, Inclusión y Nutrición. {{OFERTAS}}\n3) 🌐 Portales generalistas y especializados, bolsas de trabajo de ayuntamientos, colegios profesionales y oposiciones (BOE y boletines autonómicos).\n4) 🤝 Red de contactos: muchas vacantes no se publican (el «mercado oculto»). Cuenta a tu entorno qué buscas y usa LinkedIn.\n5) ✉️ Autocandidatura: envía tu CV a centros que te interesen aunque no tengan una oferta publicada.\n\nOrganízate: un objetivo semanal SMART y una tabla con cada candidatura (fecha, entidad, respuesta)."},

    {id:"discapacidad", titulo:"Empleo y discapacidad", ley:["lgd","apoyo"],
     k:["discapacidad","certificado de discapacidad","cuota de reserva","2 %","dos por ciento","adaptacion de puesto","ajustes razonables","personas con discapacidad","empleo protegido","empleo ordinario"],
     r:"Algunas claves:\n\n• Cuota de reserva: las empresas con 50 o más trabajadores deben tener al menos un 2 % de personas con discapacidad (LGD, art. 42). Las oposiciones también reservan plazas.\n• Ajustes razonables: la empresa debe adaptar el puesto (horario, herramientas, accesibilidad) salvo que suponga una carga desproporcionada.\n• Itinerarios: empleo ordinario (con o sin empleo con apoyo), centros especiales de empleo y enclaves laborales.\n• Para acceder a estas medidas suele ser necesario el certificado de discapacidad (igual o superior al 33 %).\n• Contar o no la discapacidad en una candidatura es una decisión personal. Si se cuenta, mejor hacerlo desde las capacidades y los apoyos que funcionan.\n\nPregúntame por «empleo con apoyo» o consulta al bot ♿ Asesor de Inclusión."},

    {id:"desanimo", titulo:"Desánimo en la búsqueda de empleo",
     k:["desanimo","desanimado","desanimada","no encuentro trabajo","nadie me llama","no me cogen","rechazo","rechazos","me rechazan","harto de buscar","harta de buscar","sin trabajo","agobio","ansiedad","frustrado","frustrada"],
     r:"Es normal sentirse así: buscar empleo desgasta, y los «no» no dicen nada de tu valor como persona. 💛\n\nAlgunas ideas:\n1) Divide la búsqueda en metas pequeñas y celebra cada paso: un CV adaptado, una llamada.\n2) Analiza sin culparte: ¿llegan respuestas a tu CV? Si no, revisa el CV. ¿Llegas a entrevistas pero no pasas? Entrena las entrevistas.\n3) Mantén rutinas, contacto social y algo de actividad física.\n4) Pide apoyo: un servicio de orientación (Lanbide o una entidad social), el 🗣️ Foro o personas cercanas.\n5) Si el malestar dura o te desborda, habla con tu centro de salud.\n\nSi en algún momento tienes pensamientos de hacerte daño, llama al 024 (gratuito, 24 horas)."},

    /* ---------------- OFERTAS EN LA WEB ---------------- */
    {id:"publicaroferta", titulo:"Cómo publicar una oferta en Compartir para crear",
     k:["publicar oferta","publicar una oferta","publico una oferta","crear oferta","poner una oferta","anunciar","soy empresa","contratar","busco profesional","agregar oferta"],
     r:"1) Ve a la pestaña 💼 Ofertas de empleo y pulsa «+ Publicar oferta».\n2) Completa: puesto, centro o entidad, ubicación, sector, modalidad, tipo de contrato, salario (recomendado), descripción y contacto.\n3) Marca la casilla que confirma que la oferta es real y legalmente válida, y pulsa «Publicar oferta».\n\nAntes de publicar, la web revisa el texto y avisa si encuentra requisitos discriminatorios (edad, sexo, «sin hijos», «buena presencia»…).\n\nConsejos para recibir buenas candidaturas: funciones concretas, requisitos imprescindibles separados de los deseables, salario visible y lenguaje inclusivo."},

    {id:"normativa", titulo:"Normativa para ofertas de empleo", ley:["agencias","igualdad","lopd"],
     k:["licencia","permiso","autorizacion","normativa","legal","ley","leyes","agencia de colocacion","intermediacion","requisitos legales"],
     r:"• Publicar ofertas en un portal no exige ninguna licencia. Lo que necesita autorización es actuar como agencia de colocación, es decir, intermediar entre empresas y candidatos (RD 1796/2010).\n• Las ofertas no pueden discriminar por sexo, edad, origen, religión, discapacidad, orientación sexual, estado civil, embarazo u otras circunstancias (Estatuto de los Trabajadores, art. 17, y Ley 15/2022).\n• Los datos de las candidaturas son datos personales: úsalos solo para el proceso de selección y no los conserves más tiempo del necesario.\n\nEl bot 🛡️ Moderación y Normativa explica estos puntos con más detalle."},

    {id:"permitidas", titulo:"Qué ofertas están permitidas", ley:["igualdad"],
     k:["permitido","prohibido","que se puede","no se puede","reglas","ofertas falsas","estafa","fraude","piramidal","pagar por trabajar","oferta sospechosa"],
     r:"✅ Permitidas: puestos reales, con contrato legal, información veraz y lenguaje neutro e inclusivo.\n\n❌ No permitidas:\n• Ofertas falsas o que piden dinero (cursos obligatorios, «material», cuotas).\n• Esquemas piramidales.\n• Requisitos discriminatorios: edad, sexo, «sin cargas familiares», «buena presencia», nacionalidad sin justificación legal.\n• Prácticas o voluntariado encubiertos que en realidad son un trabajo.\n\n🚩 Señales de estafa: sueldos muy altos por poco trabajo, contacto solo por WhatsApp, prisa, petición de datos bancarios o del DNI antes de la entrevista. Si ves una oferta así, avisa al equipo."},

    {id:"verofertas", titulo:"Ver ofertas y presentar tu candidatura",
     k:["ver ofertas","consultar ofertas","ofertas","donde estan las ofertas","filtrar ofertas","candidatura","postular","solicitar","aplicar"],
     r:"1) Pestaña 💼 Ofertas de empleo. {{OFERTAS}}\n2) Filtra por sector y modalidad (presencial, remoto, híbrido) o busca por puesto, centro o ubicación.\n3) Pulsa una oferta para ver el detalle y el contacto.\n4) La candidatura se envía directamente a quien publica la oferta: la web no hace intermediación.\n\nAntes de enviarla, adapta el CV y la carta a esa oferta (pregúntame «currículum» o «carta»)."},

    {id:"gracias", titulo:"De nada",
     k:["gracias","muchas gracias","genial","perfecto","vale","ok"],
     r:"¡De nada! 💼 Mucho ánimo con tu búsqueda o con tus talleres. Cuando quieras, revisamos tu presentación, un objetivo o preparamos una entrevista."}
  ];

  /* ---------------- Ayudantes ---------------- */
  function norm(x){return " "+String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9ñ%]+/g," ")+" ";}
  const ABSTRACTOS=["responsable","organizado","organizada","trabajador","trabajadora","resolutivo","resolutiva","proactivo","proactiva","dinamico","dinamica","comunicativo","comunicativa","flexible","creativo","creativa","empatico","empatica","puntual","perfeccionista","constante","eficiente","eficaz","motivado","motivada","polivalente","adaptable","sociable","honesto","honesta","comprometido","comprometida","paciente","detallista","emprendedor","emprendedora","luchador","luchadora","serio","seria","ordenado","ordenada","capaz","activo","activa","positivo","positiva","alegre","amable","humilde","ambicioso","ambiciosa","versatil","metodico","metodica","perseverante","autonomo","autonoma","cumplidor","cumplidora"];
  const VERBOS=["organice","coordine","disene","diseñe","gestione","atendi","implante","desarrolle","lidere","mejore","reduje","aumente","consegui","forme","elabore","cree","imparti","acompane","acompañe","resolvi","planifique","dirigi","puse en marcha","logre","apoye","adapte","trabaje","he trabajado","colabore","impulse"];

  function revisarPresentacion(texto){
    const t=norm(texto); const out=[];
    const adj=[];
    // «soy responsable, organizada y resolutiva» / «me considero una persona muy flexible»
    (t.match(/ (soy|me considero|me defino como|persona)( muy| bastante| una persona| un| una| persona)*(( [a-zñ]+){1,8})/g)||[]).forEach(x=>{
      x.trim().split(" ").forEach(w=>{ if(ABSTRACTOS.includes(w)&&!adj.includes(w))adj.push(w); });
    });
    const numeros=/\d/.test(t);
    const verbos=VERBOS.filter(v=>t.includes(" "+norm(v).trim()+" "));
    const quien=/ (ayudo|ayudar|apoyo a|acompano|acompanar|trabajo con|trabajar con|atiendo|atender a|para (centros|empresas|equipos|familias|personas|entidades|colegios|alumnado|pacientes))/.test(t);
    const problema=/ (problema|problemas|mejorar|mejore|mejoro|reducir|reduje|redujo|resolver|necesidad|necesidades|conseguir|facilitar|evitar|prevenir|aumentar|aumento|mantener|autonomia|bienestar|inclusion)/.test(t);
    const sabe=/ (experiencia en|especializad|formacion en|tecnic|graduad|diplomad|titulad|competencias|domino|manejo|se hacer|sé hacer)/.test(t)||/ (soy|como) (tecnic|educador|educadora|enfermer|fisioterapeut|psicolog|logoped|maestr|monitor|nutricionist|dietist|terapeut|trabajador social|trabajadora social|integrador|integradora|auxiliar|orientador|orientadora|profesor|profesora)/.test(t);
    let score=0;
    if(adj.length) out.push("⚠️ «Prohibido decir soy»: usas adjetivos abstractos ("+adj.slice(0,5).map(a=>"«"+a+"»").join(", ")+"). Cámbialos por una situación concreta en la que lo demostraste. Ejemplo: en vez de «soy organizada», «organicé los turnos de 12 monitores durante 2 cursos».");
    else {out.push("✅ No usas adjetivos abstractos del tipo «soy responsable». ¡Bien!");score++;}
    out.push((sabe?"✅":"⚠️")+" 1) Qué sabes hacer: "+(sabe?"aparece tu profesión o especialidad.":"no queda claro. Empieza por tu profesión o especialidad y 1 o 2 competencias clave."));
    out.push((quien?"✅":"⚠️")+" 2) A quién ayudas: "+(quien?"lo indicas.":"di para quién trabajas o a quién puedes ayudar (centros, equipos, familias, alumnado…)."));
    out.push((problema?"✅":"⚠️")+" 3) Qué problema resuelves: "+(problema?"lo mencionas.":"explica qué necesidad cubres o qué mejoras («ayudo a… a reducir… / mejorar…»)."));
    out.push((numeros||verbos.length?"✅":"⚠️")+" 4) En qué experiencia te respaldas: "+(numeros?"incluyes datos o cifras. ¡Muy bien!":verbos.length?"usas verbos de acción ("+verbos.slice(0,3).join(", ")+"). Añade alguna cifra (años, personas, %) para que tenga más fuerza.":"añade un logro concreto con un verbo de acción y un dato (años, número de personas, %)."));
    score+=[sabe,quien,problema,(numeros||verbos.length>0)].filter(Boolean).length;
    const palabras=norm(texto).trim().split(" ").length;
    if(palabras>110) out.push("✂️ Es algo larga ("+palabras+" palabras). Para presentarte en 30-60 segundos, intenta quedarte en 60-90 palabras.");
    if(palabras<20) out.push("➕ Es muy corta ("+palabras+" palabras). Desarrolla un poco cada eje.");
    const cab=score>=5?"🌟 ¡Muy buena presentación! Cumple la regla y los 4 ejes.":score>=3?"👍 Vas por buen camino. Mejora estos puntos:":"🛠️ Tiene margen de mejora. Revisa estos puntos:";
    return cab+"\n\n"+out.join("\n\n")+"\n\nRecuerda la estructura: qué sé hacer → a quién ayudo → qué problema resuelvo → en qué experiencia me respaldo.";
  }

  function revisarObjetivo(texto){
    const t=norm(texto); const out=[]; let ok=0;
    const vago=/ (buscar trabajo|encontrar trabajo|mejorar|intentar|estar mejor|lo que salga|cualquier cosa|de todo|algo) /.test(t);
    const S=!vago||/ (de|como|en) [a-zñ]{4,} /.test(t)&&t.split(" ").length>8;
    const M=/\d|\b(un|una|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez)\b/.test(t)&&/ (candidaturas|cv|curriculums|entrevistas|horas|cursos|curso|empresas|llamadas|ofertas|contactos|sesiones|veces|%|certificado|titulo|modulo|modulos)/.test(t);
    const T=/ (semana|semanal|semanas|mes|meses|mensual|dia|dias|diario|antes de|hasta|para el|para la|en enero|en febrero|en marzo|en abril|en mayo|en junio|en julio|en agosto|en septiembre|en octubre|en noviembre|en diciembre|enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|trimestre|ano|curso que viene|\d{1,2}\/\d{1,2})/.test(t);
    const R=/ (de|como|en el sector|puesto|empleo de|trabajo de|monitor|educador|auxiliar|tecnico|tecnica|enfermer|cocin|limpieza|administrativ|docente|cuidador|cuidadora|comercial|camarer|operari|logist|sector|ofertas de)/.test(t);
    const A=!/ (todas las ofertas|100 candidaturas|cada dia 20|50 al dia|todos los dias 10)/.test(t);
    out.push((S?"✅":"⚠️")+" S · Específico: "+(S?"dice qué vas a hacer.":"es demasiado general. Concreta la acción y el tipo de puesto («enviar candidaturas a ofertas de auxiliar de geriatría»)."));
    out.push((M?"✅":"⚠️")+" M · Medible: "+(M?"tiene una cantidad que se puede comprobar.":"añade una cantidad: número de candidaturas, horas de formación, entrevistas…"));
    out.push((A?"✅":"⚠️")+" A · Alcanzable: "+(A?"parece realista. Compruébalo con tu tiempo y tus recursos.":"puede ser demasiado ambicioso. Mejor menos acciones y de calidad (candidaturas adaptadas)."));
    out.push((R?"✅":"⚠️")+" R · Relevante: "+(R?"está conectado con un puesto o un sector.":"indica cómo te acerca a tu objetivo profesional (puesto o sector)."));
    out.push((T?"✅":"⚠️")+" T · Temporal: "+(T?"tiene plazo o frecuencia.":"añade un plazo o una frecuencia («cada semana durante marzo», «antes del 30 de junio»)."));
    ok=[S,M,A,R,T].filter(Boolean).length;
    const cab=ok===5?"🎯 ¡Objetivo SMART! Cumple los 5 criterios.":"🎯 Tu objetivo cumple "+ok+" de 5 criterios SMART:";
    return cab+"\n\n"+out.join("\n")+"\n\nEjemplo: «Enviar 5 candidaturas adaptadas a ofertas de monitor de comedor en Bizkaia cada semana durante marzo».";
  }

  return {LEYES, FASES, DINAMICAS, TEMAS, revisarPresentacion, revisarObjetivo};
})();
