/* =====================================================================
   Compartir para crear · CONOCIMIENTO DEL BOT «ASESOR DE INCLUSIÓN»
   ---------------------------------------------------------------------
   Este archivo «entrena» al bot del departamento Inclusión y Accesibilidad.
   - BIBLIOTECA: documentos de referencia (título, autoría, resumen).
   - TEMAS: respuestas prácticas por tema y qué documentos recomendar.
   Para añadir un documento nuevo: copia un bloque { ... } de la
   biblioteca, cambia los textos y pon un id nuevo (sin espacios).
   Las palabras clave (k) van en minúsculas y SIN tildes.
   ===================================================================== */
window.SYH_INCLUSION = {

  EJES: {
    marcos:   "Marcos teóricos, guías de evaluación e indicadores de inclusión",
    dua:      "Diseño Universal para el Aprendizaje (DUA) y adaptaciones curriculares",
    estrateg: "Estrategias didácticas para condiciones específicas",
    cuadernos:"Cuadernos de ejercicios (Colección Terapias Verdes · Éditions Jouvence)",
    diarios:  "Diarios y cuadernillos de trabajo emocional"
  },

  /* ------------------------- BIBLIOTECA ------------------------- */
  BIBLIOTECA: [
    // ===== Eje 1 · 1. Marcos teóricos, guías de evaluación e indicadores =====
    {id:"index", eje:"marcos",
     t:"Guía para la Educación Inclusiva: Desarrollando el aprendizaje y la participación en los centros escolares (Index for Inclusion)",
     a:"Tony Booth y Mel Ainscow · traducción del Consorcio para la Educación Inclusiva · edición FUHEM/OEI",
     d:"Obra de referencia internacional. Ofrece una batería de indicadores y preguntas para reflexionar en equipo y transformar las culturas, políticas y prácticas escolares.",
     k:["index","index for inclusion","booth","ainscow","indicadores","culturas","politicas","practicas","autoevaluacion","fuhem","oei"]},
    {id:"elizondo", eje:"marcos",
     t:"Plan de Atención a la Diversidad desde un enfoque inclusivo. Aragón",
     a:"Coral Elizondo Carmona",
     d:"Guía para elaborar planes de atención a la diversidad basados en la justicia social y los derechos humanos. Incorpora el Index for Inclusion, el DUA, metodologías activas y paisajes de aprendizaje.",
     k:["elizondo","plan de atencion a la diversidad","pad","aragon","paisajes de aprendizaje","justicia social","derechos humanos"]},
    {id:"carvajal", eje:"marcos",
     t:"Inclusión y Diversidad en el Aula, Estrategias para Atender Estudiantes con Necesidades Educativas Especiales: Revisión de la literatura",
     a:"Nataly J. Carvajal Ruiz y Tatiana A. Romaña Bustamante · revista Saber Ser",
     d:"Analiza estrategias docentes, el papel de la coenseñanza, la formación continua y la colaboración con las familias para eliminar barreras de aprendizaje.",
     k:["carvajal","romana","coensenanza","formacion continua","colaboracion familiar","barreras"]},
    {id:"bpdisc", eje:"marcos",
     t:"Guía de Buenas Prácticas en Educación Inclusiva en Relación a las Personas con Discapacidad Orientada a la Comunidad Educativa",
     a:"Documento marco",
     d:"Define el DUA y defiende diseñar currículos accesibles desde el inicio para evitar adaptaciones posteriores.",
     k:["buenas practicas","discapacidad","comunidad educativa","curriculo accesible"]},
    {id:"down", eje:"marcos",
     t:"Buenas prácticas en inclusión educativa",
     a:"Servicio de Información sobre Discapacidad · DOWN España · PROACI",
     d:"Inclusión del alumnado con síndrome de Down y discapacidad intelectual mediante el acceso al currículo común y la elaboración de Adaptaciones Curriculares Individualizadas (A.C.I.).",
     k:["down espana","sindrome de down","proaci","aci","discapacidad intelectual"]},
    {id:"uvm", eje:"marcos",
     t:"Manual de buenas prácticas en inclusión educativa",
     a:"Universidad Viña del Mar (UVM)",
     d:"Para el entorno universitario y escolar. Establece criterios basados en la Clasificación Internacional del Funcionamiento (CIF) y el DUA para atender la diversidad sensorial, motora, cognitiva, de género y la interculturalidad.",
     k:["uvm","vina del mar","universidad","universitario","cif","clasificacion internacional del funcionamiento","genero","interculturalidad"]},
    {id:"cocemfe", eje:"marcos",
     t:"Metodologías y Enfoques Inclusivos en la Educación",
     a:"COCEMFE · área de Educación",
     d:"Reúne enfoques como el DUA y el Aprendizaje Basado en Problemas/Retos, apoyados en tecnologías accesibles para superar barreras.",
     k:["cocemfe","aprendizaje basado en problemas","retos","tecnologias accesibles","metodologias inclusivas"]},
    {id:"macias", eje:"marcos",
     t:"Educación inclusiva: Prácticas pedagógicas y adaptaciones curriculares para la atención a la diversidad en entornos virtuales y presenciales",
     a:"F. A. Macías García et al.",
     d:"Estudio comparativo con protocolo PRISMA sobre experiencias de inclusión en Ecuador, México y Argentina en educación presencial y virtual.",
     k:["macias","prisma","virtual","online","a distancia","ecuador","mexico","argentina","presencial"]},
    {id:"liderazgo", eje:"marcos",
     t:"Apoyo del liderazgo escolar en inclusión educativa – Mensajes sobre políticas",
     a:"Documento de políticas educativas",
     d:"Analiza el papel clave de los equipos directivos y de la inspección para impulsar culturas escolares inclusivas.",
     k:["liderazgo","direccion","equipo directivo","directora","director","inspeccion","inspector","politicas educativas"]},
    {id:"europa", eje:"marcos",
     t:"Inclusion Reloaded / HELIX / Guía Plan Acción Diversidad",
     a:"Proyectos europeos e institucionales",
     d:"Documentos para intercambiar buenas prácticas inclusivas y elaborar planes de acción escolar.",
     k:["inclusion reloaded","helix","plan de accion","europeo","erasmus"]},

    // ===== Eje 1 · 2. DUA y adaptaciones curriculares =====
    {id:"adaptEfect", eje:"dua",
     t:"Adaptaciones curriculares y su efectividad en el aprendizaje de los estudiantes",
     a:"Multidisciplinary Journal of Sciences, Discoveries, and Society (Dialnet)",
     d:"Explica los tipos de adaptación (de acceso, no significativas y significativas) y presenta el DUA como herramienta estructural que mejora la autoeficacia y el rendimiento académico.",
     k:["efectividad","tipologia","autoeficacia","rendimiento"]},
    {id:"adaptEquidad", eje:"dua",
     t:"Adaptaciones curriculares efectivas: estrategias para fortalecer la equidad educativa",
     a:"Star of Sciences (Dialnet)",
     d:"Revisa las bases teóricas (inteligencias múltiples, zona de desarrollo próximo) y ofrece matrices prácticas para diferenciar la enseñanza y anticipar barreras.",
     k:["equidad","inteligencias multiples","zona de desarrollo proximo","vygotsky","gardner","diferenciacion","matrices"]},
    {id:"padilla", eje:"dua",
     t:"Aplicación del Diseño Universal para el Aprendizaje (DUA) en el aula: Estrategias para abordar la diversidad de estilos de aprendizaje",
     a:"Doris Y. Padilla Eras et al. · Estudios y Perspectivas",
     d:"Investigación cuantitativa con docentes: los tres principios del DUA (representación, acción y expresión, compromiso) tienen un impacto positivo en la motivación del alumnado.",
     k:["padilla","estilos de aprendizaje","motivacion","cuantitativa"]},
    {id:"jimenez", eje:"dua",
     t:"Inclusión educativa y diseño universal para el aprendizaje (DUA): estrategias para la diversidad en el aula",
     a:"Norma del R. Jiménez Villacis · LATAM",
     d:"Estudio cualitativo en la Unidad Educativa «Patriota Michilena» sobre la evaluación flexible y la necesidad de formar al profesorado en DUA.",
     k:["jimenez villacis","michilena","evaluacion flexible","capacitacion docente","formacion docente"]},
    {id:"paniagua", eje:"dua",
     t:"Las adaptaciones curriculares: Concepto y alcances en el marco de la integración escolar",
     a:"Carina Paniagua",
     d:"Ensayo pedagógico sobre el paso de la integración a la inclusión y la adaptación curricular como proceso participativo.",
     k:["paniagua","integracion","integracion escolar","proceso participativo"]},
    {id:"additio", eje:"dua",
     t:"¿Qué son las adaptaciones curriculares significativas y no significativas?",
     a:"Additio App",
     d:"Guía para docentes sobre cómo registrar observaciones, secuencias didácticas e instrumentos de evaluación adaptados en cuadernos de notas digitales.",
     k:["additio","cuaderno digital","registro","observaciones","instrumentos de evaluacion"]},
    {id:"ibec", eje:"dua",
     t:"Guía para preparar una actividad inclusiva y accesible",
     a:"IBEC / FECYT",
     d:"Cómo diseñar actividades basadas en el DUA y en el aprendizaje multinivel.",
     k:["ibec","fecyt","actividad inclusiva","multinivel","divulgacion"]},
    {id:"neuro", eje:"dua",
     t:"Guía práctica para profesores: 10 adaptaciones sencillas",
     a:"Mundo Neurodivergente",
     d:"Decálogo de medidas baratas y de aplicación inmediata para el alumnado neurodivergente, basado en las pautas CAST.",
     k:["neurodivergente","neurodiversidad","decalogo","10 adaptaciones","bajo coste","cast"]},

    // ===== Eje 1 · 3. Estrategias para condiciones específicas =====
    {id:"tdahDialnet", eje:"estrateg",
     t:"Inclusión educativa del alumnado con TDA/H: estrategias didácticas generales y organizativas de aula",
     a:"Dialnet",
     d:"Batería de medidas ordinarias: entrenamiento en autoinstrucciones, adaptación de exámenes, uso de reforzadores y organización del entorno.",
     k:["tdah","tda/h","autoinstrucciones","reforzadores","examenes"]},
    {id:"medina", eje:"estrateg",
     t:"Estrategias en Instituciones Educativas ante el Trastorno por Déficit de Atención con Hiperactividad (TDAH)",
     a:"P. Rosalía Medina de Romero · Ciencia Latina",
     d:"Intervención psicopedagógica y cognitivo-conductual: economía de fichas, rutinas y ubicación estratégica en el aula.",
     k:["medina","economia de fichas","cognitivo conductual","rutinas","ubicacion"]},
    {id:"jima", eje:"estrateg",
     t:"Estrategias pedagógicas inclusivas para la atención individualizada en educación básica (TEA)",
     a:"Clara Jima et al. · Ciencia Latina",
     d:"Alumnado con Trastorno del Espectro Autista: apoyos visuales, canciones, cuentos y dosificación de tareas.",
     k:["jima","tea","autismo","apoyos visuales","canciones","cuentos","dosificacion"]},
    {id:"gpcTea", eje:"estrateg",
     t:"Guía de Práctica Clínica para la Atención del Trastorno del Espectro Autista en la Infancia en Atención Primaria",
     a:"Guía de práctica clínica",
     d:"Actualización sobre detección temprana, diagnóstico e intervención psicoeducativa en TEA.",
     k:["guia de practica clinica","atencion primaria","deteccion temprana","diagnostico","pediatria"]},
    {id:"ugr", eje:"estrateg",
     t:"Programa de Intervención Psicopedagógica de Alumnos con Dislexia",
     a:"Universidad de Granada",
     d:"Intervención basada en adaptaciones curriculares para mantener la motivación y alcanzar los objetivos de lectoescritura al ritmo del aula.",
     k:["granada","ugr","dislexia","lectoescritura"]},
    {id:"unicef", eje:"estrateg",
     t:"Estrategias de Enseñanza · Discapacidad Intelectual",
     a:"MINERD y UNICEF República Dominicana",
     d:"Manual con metodologías de enseñanza y respuesta escolar para estudiantes con discapacidad intelectual.",
     k:["unicef","minerd","republica dominicana","discapacidad intelectual"]},
    {id:"huerta", eje:"estrateg",
     t:"Guía para la atención del alumnado NEAE en el aula ordinaria",
     a:"IES Huerta del Rosario",
     d:"Manual práctico para el profesorado: discapacidad sensorial y motora, dificultades específicas de aprendizaje, TDAH, TEA y altas capacidades.",
     k:["huerta del rosario","neae","aula ordinaria","manual"]},
    {id:"vasco", eje:"estrateg",
     t:"Propuestas inclusivas para la intervención con el alumnado con necesidades específicas de apoyo educativo (NEAE)",
     a:"Gobierno Vasco · Servicio Central de Publicaciones",
     d:"Guía completa organizada por tipo de necesidad: sensorial, motora, intelectual, DEA/TEL, TDAH, conducta, desventaja social, autismo y altas capacidades.",
     k:["gobierno vasco","euskadi","eusko jaurlaritza","conducta","desventaja social","tel"]},
    {id:"unida", eje:"estrateg",
     t:"Estrategias docentes para favorecer la inclusión en el aula",
     a:"UNIDA Paraguay",
     d:"Destaca los materiales multisensoriales y la variedad de recursos bajo el enfoque DUA.",
     k:["unida","paraguay","multisensorial","materiales"]},
    {id:"verdugo", eje:"estrateg",
     t:"Estrategias pedagógicas innovadoras que transforman la atención a las Necesidades Educativas Especiales",
     a:"M. Jakeline Verdugo León et al.",
     d:"Revisa el aprendizaje cooperativo, el ABP, la enseñanza multinivel y las dinámicas de grupo inclusivas.",
     k:["verdugo","innovadoras","dinamicas grupales","abp","multinivel"]},
    {id:"renteria", eje:"estrateg",
     t:"Estrategias y métodos para atender a estudiantes con necesidades especiales en educación básica: Una revisión sistemática",
     a:"Mercedes E. Renteria Zambrano et al. · ASCE Magazine",
     d:"Revisión sistemática de 16 estudios (2020-2025) sobre el impacto del trabajo cooperativo, la tutoría entre iguales y la tecnología asistiva.",
     k:["renteria","revision sistematica","tutoria entre iguales","tecnologia asistiva","evidencia"]},
    {id:"orozco", eje:"estrateg",
     t:"Estrategias metodológicas que promueven la inclusión en Educación Infantil, Primaria y Secundaria",
     a:"I. Orozco y A. Moriña · RIEJS (UAM)",
     d:"Estrategias de aula como grupos interactivos, aprendizaje dialógico, rincones y proyectos comunitarios.",
     k:["orozco","morina","grupos interactivos","dialogico","rincones","proyectos comunitarios","infantil","primaria","secundaria"]},
    {id:"perero", eje:"estrateg",
     t:"Experiencia exitosa de inclusión educativa en la I.E. N.º 1005 «Jorge Chávez Dartnell»",
     a:"Perero et al. · Dialnet",
     d:"Estudio de caso de un estudiante con necesidades especiales en Lima: apoyo entre iguales, autorregulación y colaboración con la familia.",
     k:["perero","jorge chavez","lima","peru","estudio de caso","autorregulacion"]},
    {id:"cermi", eje:"estrateg",
     t:"Tecnologías educativas accesibles. Guía de recursos",
     a:"CERMI / CNIIE",
     d:"Catálogo de recursos tecnológicos y herramientas digitales accesibles para la educación.",
     k:["cermi","cniie","tecnologias","herramientas digitales","catalogo"]},

    // ===== Eje 2 · 1. Colección Terapias Verdes (Éditions Jouvence) =====
    {id:"stappenDif", eje:"cuadernos",
     t:"Cuaderno de ejercicios para evolucionar gracias a las personas difíciles",
     a:"Anne van Stappen",
     d:"Basado en la Comunicación No Violenta (CNV) de Marshall Rosenberg: ejercicios de autoempatía y de gestión de límites en las relaciones.",
     k:["van stappen","personas dificiles","comunicacion no violenta","cnv","rosenberg","limites","autoempatia"]},
    {id:"stappenTol", eje:"cuadernos",
     t:"Cuaderno de ejercicios para ser tolerante con uno mismo",
     a:"Anne van Stappen",
     d:"Ejercicios para transformar la autocrítica tóxica en autocompasión y expresar las propias necesidades con claridad.",
     k:["tolerante","autocritica","autocompasion","necesidades"]},
    {id:"stappenAleg", eje:"cuadernos",
     t:"Cuaderno de ejercicios para cultivar la alegría de vivir",
     a:"Anne van Stappen",
     d:"Herramientas de psicología positiva para mantener el ánimo y cuidar el bienestar en el día a día.",
     k:["alegria","psicologia positiva","animo","bienestar"]},
    {id:"thalmann", eje:"cuadernos",
     t:"Cuaderno de ejercicios para vivir la ira en positivo",
     a:"Yves-Alexandre Thalmann",
     d:"Estrategias cognitivo-conductuales, inspiradas en la filosofía estoica (Epicteto), para comprender y canalizar la ira.",
     k:["thalmann","ira","enfado","rabia","estoica","epicteto"]},
    {id:"filliozat", eje:"cuadernos",
     t:"Cuaderno de ejercicios para superar un fracaso",
     a:"Isabelle Filliozat",
     d:"Reflexiones para superar caídas emocionales, desarrollar resiliencia y ver los errores como aprendizaje.",
     k:["filliozat","fracaso","resiliencia","errores"]},
    {id:"marrez", eje:"cuadernos",
     t:"Cuaderno de ejercicios de aceptación de tu cuerpo",
     a:"Anne Marrez y Maggie Oda",
     d:"Trabajo sobre la insatisfacción corporal, el cambio de creencias negativas sobre la imagen física y el distanciamiento de las etiquetas.",
     k:["marrez","oda","cuerpo","imagen corporal","aceptacion","etiquetas"]},
    {id:"poletti", eje:"cuadernos",
     t:"Cuaderno de ejercicios para vivir relajado",
     a:"Rosette Poletti y Barbara Dobbs",
     d:"Ayuda a identificar la sobrecarga mental (efecto FOG o «niebla») y a aplicar técnicas de serenidad y adaptación positiva.",
     k:["poletti","dobbs","relajado","relajacion","sobrecarga","fog","niebla","serenidad"]},

    // ===== Eje 2 · 2. Diarios y cuadernillos de trabajo emocional =====
    {id:"explorandome", eje:"diarios",
     t:"Explorándome: Diario de autodescubrimiento · Escritura terapéutica",
     a:"Psic. Rossy Pérez Maya",
     d:"Cuadernillo con ejercicios guiados de escritura expresiva e introspección para favorecer el autoconocimiento y la autoestima.",
     k:["explorandome","perez maya","diario","escritura terapeutica","escritura expresiva","autoconocimiento","autoestima"]},
    {id:"campopsi", eje:"diarios",
     t:"Mi libro de Actividades · Cuadernillo de Trabajo Sobre Ansiedad para Adolescentes",
     a:"Campo Psi · basado en Caballo, Stallard y Reyes Ortega",
     d:"Cuaderno cognitivo-conductual con registro de metas, hábitos de sueño, autorregistro de la ansiedad y ejercicios de relajación.",
     k:["campo psi","ansiedad","adolescentes","caballo","stallard","reyes ortega","sueno","autorregistro"]}
  ],

  /* --------------------------- TEMAS --------------------------- */
  TEMAS: [
    {id:"dua", titulo:"Diseño Universal para el Aprendizaje (DUA)",
     k:["dua","diseno universal","cast","pautas dua","principios","representacion","accion y expresion","implicacion","compromiso"],
     r:"El DUA (pautas CAST) propone diseñar desde el inicio para la diversidad del grupo, en lugar de adaptar después. Se apoya en tres principios:\n"+
       "1) Múltiples formas de REPRESENTACIÓN (el «qué»): presentar la información en texto, imagen, audio y vídeo con subtítulos, activar conocimientos previos y ofrecer glosarios y esquemas.\n"+
       "2) Múltiples formas de ACCIÓN Y EXPRESIÓN (el «cómo»): dejar elegir cómo demostrar lo aprendido (oral, escrito, vídeo, maqueta o mapa mental), ofrecer herramientas de apoyo y listas de comprobación para planificar.\n"+
       "3) Múltiples formas de IMPLICACIÓN o COMPROMISO (el «por qué»): dar opciones, conectar con intereses reales, reducir amenazas y distracciones y enseñar autorregulación.\n\n"+
       "Cómo aplicarlo a una sesión: define un objetivo claro → anticipa las barreras posibles → ofrece 2 o 3 opciones en cada principio → evalúa de forma flexible (rúbricas y varios formatos).",
     refs:["padilla","jimenez","ibec","neuro","bpdisc","adaptEfect"]},

    {id:"adapt", titulo:"Adaptaciones curriculares",
     k:["adaptacion","adaptaciones","curricular","curriculares","aci","significativa","significativas","no significativa","de acceso","adecuacion"],
     r:"Hay tres grandes tipos:\n"+
       "• De ACCESO: recursos, espacios y comunicación (accesibilidad física, materiales ampliados o en braille, sistemas alternativos de comunicación, tecnología de apoyo).\n"+
       "• NO SIGNIFICATIVAS: cambian la metodología, los tiempos, los agrupamientos o el formato de examen, sin tocar objetivos ni criterios de evaluación.\n"+
       "• SIGNIFICATIVAS: modifican objetivos, contenidos y criterios de evaluación. Requieren evaluación psicopedagógica y se recogen en un documento individual (A.C.I.).\n\n"+
       "Buenas prácticas: partir siempre del currículo común, que sea lo menos significativa posible, elaborarla en equipo (docente, orientación, familia y el propio alumno o alumna), registrar observaciones y evidencias, y revisarla periódicamente.\n"+
       "La denominación y el procedimiento dependen de la normativa de cada comunidad autónoma: consúltalo con el equipo de orientación.",
     refs:["adaptEfect","adaptEquidad","paniagua","additio","down","neuro"]},

    {id:"tdah", titulo:"Alumnado con TDAH",
     k:["tdah","tda","tda/h","deficit de atencion","hiperactividad","hiperactivo","impulsividad","impulsivo","se distrae","despiste"],
     r:"Medidas ordinarias que funcionan en el aula:\n"+
       "• Ubicación: cerca del docente y lejos de puertas, ventanas y otras distracciones.\n"+
       "• Instrucciones breves, de una en una, comprobando que se han entendido. Tareas divididas en pasos, con agenda y rutinas visibles.\n"+
       "• Autoinstrucciones: «me paro, pienso, lo hago, lo reviso».\n"+
       "• Refuerzo positivo inmediato y, si hace falta, economía de fichas.\n"+
       "• Pausas activas y permiso para moverse (por ejemplo, repartir material).\n"+
       "• Exámenes: más tiempo, menos preguntas por hoja, enunciados destacados, opción oral y entorno tranquilo.\n"+
       "• Coordinación estable con la familia. Evita quitar el recreo o la actividad física como castigo.",
     refs:["tdahDialnet","medina","huerta","vasco"]},

    {id:"tea", titulo:"Alumnado con TEA (autismo)",
     k:["tea","autismo","autista","asperger","espectro autista","trastorno del espectro","pictogramas","pictograma","arasaac","saac","comunicacion aumentativa","sistemas aumentativos","comunicacion alternativa","agenda visual","no verbal"],
     r:"Claves para el aula:\n"+
       "• Anticipación y estructura: agenda visual del día, aviso de los cambios y pictogramas (por ejemplo, ARASAAC).\n"+
       "• Apoyos visuales y lenguaje claro y literal. Una instrucción cada vez.\n"+
       "• Tareas dosificadas, con inicio y final claros. Usar sus intereses como motivación. Las canciones y los cuentos también ayudan.\n"+
       "• Cuidado sensorial (ruido, luz, texturas) y un rincón de calma acordado.\n"+
       "• Habilidades sociales en situaciones reales, con compañeros y compañeras que hagan de mediadores.\n"+
       "• Coordinación con la familia y con los profesionales.\n"+
       "La detección temprana y el diagnóstico corresponden a profesionales sanitarios: la Guía de Práctica Clínica de Atención Primaria lo detalla.",
     refs:["jima","gpcTea","huerta","vasco"]},

    {id:"dea", titulo:"Dislexia y dificultades específicas de aprendizaje",
     k:["dislexia","dislexico","dea","lectura","lectoescritura","disortografia","disgrafia","discalculia","tel","dificultades de aprendizaje"],
     r:"Medidas recomendables:\n"+
       "• No penalizar la ortografía en las áreas en las que no es el objetivo.\n"+
       "• Más tiempo en las pruebas, lectura en voz alta de los enunciados y posibilidad de examen oral.\n"+
       "• Textos accesibles: tipografía clara sin adornos, tamaño grande, interlineado amplio, párrafos cortos y palabras clave destacadas.\n"+
       "• Audiolibros, lectores de pantalla y dictado por voz.\n"+
       "• Trabajo específico de conciencia fonológica y lectura guiada con apoyo especializado.\n"+
       "• Cuidar la motivación y la autoestima: objetivos alcanzables, al ritmo del aula.",
     refs:["ugr","huerta","vasco","cermi"]},

    {id:"di", titulo:"Discapacidad intelectual y síndrome de Down",
     k:["discapacidad intelectual","sindrome de down","down","cognitiva","retraso madurativo"],
     r:"Orientaciones:\n"+
       "• Acceso al currículo común, con adaptación curricular individualizada (A.C.I.) solo cuando sea necesaria.\n"+
       "• Lectura fácil, apoyos visuales y materiales manipulativos.\n"+
       "• Aprendizajes funcionales y significativos, con modelado, pasos encadenados y práctica repetida en el tiempo.\n"+
       "• Tutoría entre iguales y trabajo cooperativo, para participar en el grupo y no al margen.\n"+
       "• Evaluar los progresos con expectativas altas y realistas.",
     refs:["down","unicef","vasco","huerta"]},

    {id:"sens", titulo:"Discapacidad sensorial y motora",
     k:["sordera","sordo","hipoacusia","auditiva","ceguera","ciego","baja vision","visual","motora","movilidad","silla de ruedas","braille","lengua de signos","lse","paralisis"],
     r:"Según la necesidad:\n"+
       "• VISUAL: materiales ampliados, buen contraste, braille, descripción verbal de lo que se proyecta y tecnología de apoyo (lupas, lectores de pantalla). La ONCE colabora con los centros educativos.\n"+
       "• AUDITIVA: ubicación con buena visión de la cara del docente, subtítulos, apoyo visual escrito, lengua de signos o intérprete y sistemas de FM.\n"+
       "• MOTORA: accesibilidad física, mobiliario adaptado, tecnologías de acceso (pulsadores, teclados adaptados) y más tiempo.\n"+
       "La CIF ayuda a mirar el funcionamiento de la persona en su contexto: la barrera está en el entorno, no en la persona.",
     refs:["uvm","vasco","huerta","cermi"]},

    {id:"ac", titulo:"Altas capacidades",
     k:["altas capacidades","alta capacidad","superdotacion","superdotado","talento","enriquecimiento"],
     r:"Respuestas habituales:\n"+
       "• Enriquecimiento curricular: proyectos de investigación y retos abiertos.\n"+
       "• Compactar los contenidos que ya domina.\n"+
       "• Agrupamientos flexibles y, según la normativa, flexibilización del curso.\n"+
       "• Atender también lo socioemocional: perfeccionismo, aburrimiento y relación con los iguales.",
     refs:["huerta","vasco"]},

    {id:"metod", titulo:"Metodologías inclusivas",
     k:["metodologia","metodologias","cooperativo","aprendizaje cooperativo","abp","proyectos","grupos interactivos","tutoria entre iguales","rincones","dialogico","multinivel","coensenanza","docencia compartida","retos","aula inclusiva","mas inclusiva","mas inclusivo","educacion inclusiva","clase inclusiva","practicas inclusivas","como incluir","inclusion en el aula","trabajo en grupo","agrupamientos"],
     r:"Metodologías con mejor evidencia para incluir a todo el grupo:\n"+
       "• Aprendizaje cooperativo, con roles e interdependencia positiva.\n"+
       "• Tutoría entre iguales.\n"+
       "• Grupos interactivos y aprendizaje dialógico, con personas voluntarias en el aula.\n"+
       "• Aprendizaje basado en proyectos, problemas o retos, y proyectos comunitarios.\n"+
       "• Enseñanza multinivel: un mismo tema con varios niveles de complejidad.\n"+
       "• Rincones y docencia compartida (dos docentes en el aula).\n"+
       "• Materiales multisensoriales y tecnología asistiva.",
     refs:["orozco","verdugo","renteria","carvajal","cocemfe","unida"]},

    {id:"centro", titulo:"Plan de centro, indicadores y liderazgo",
     k:["plan de atencion","atencion a la diversidad","index","indicadores","autoevaluacion","claustro","centro educativo","cultura inclusiva","liderazgo","equipo directivo","direccion","inspeccion","plan de accion"],
     r:"Para transformar un centro:\n"+
       "• El Index for Inclusion propone revisar tres dimensiones: CULTURAS (crear comunidad y valores inclusivos), POLÍTICAS (un centro para todos y organización del apoyo) y PRÁCTICAS (orquestar el aprendizaje y movilizar recursos).\n"+
       "• Proceso: grupo coordinador → análisis con indicadores y preguntas → prioridades → plan de mejora → seguimiento.\n"+
       "• El Plan de Atención a la Diversidad con enfoque inclusivo (Elizondo) integra justicia social, DUA, metodologías activas y paisajes de aprendizaje.\n"+
       "• El liderazgo del equipo directivo y el apoyo de la inspección son decisivos para que el cambio se mantenga.",
     refs:["index","elizondo","liderazgo","europa","bpdisc"]},

    {id:"tic", titulo:"Tecnología accesible y entornos virtuales",
     k:["tecnologia","tecnologias","digital","app","aplicacion","asistiva","tic","software","lector de pantalla","virtual","online","a distancia","ordenador","tablet","accesibilidad web","web accesible","wcag","pagina web","lectura facil","subtitulos","accesibilidad digital"],
     r:"La tecnología puede eliminar barreras si se elige con criterio: lectores de pantalla y de texto, dictado por voz, subtítulos automáticos, comunicadores con pictogramas, ampliadores, teclados y ratones adaptados, y plataformas con buena accesibilidad (contraste, navegación con teclado, textos alternativos).\n"+
       "En la enseñanza virtual: materiales en varios formatos, sesiones grabadas, instrucciones escritas además de orales y evaluación flexible.",
     refs:["cermi","renteria","macias","cocemfe","additio"]},

    {id:"fam", titulo:"Colaboración con las familias",
     k:["familia","familias","padres","madres","tutores legales","casa"],
     r:"La colaboración con la familia multiplica el efecto de las medidas: comunicación regular y positiva (no solo cuando hay problemas), objetivos compartidos y pocos, coherencia entre casa y escuela (mismas rutinas y apoyos visuales) y participación de la familia en el plan individual. Con el resto de familias, ayuda explicar que la inclusión beneficia a todo el grupo.",
     refs:["carvajal","perero","down"]},

    {id:"univ", titulo:"Inclusión en la universidad",
     k:["universidad","universitario","universitaria","educacion superior","grado","master"],
     r:"En la universidad se aplican los mismos principios: DUA en el diseño de las asignaturas, ajustes razonables en la evaluación (más tiempo, formatos alternativos), materiales accesibles y servicios de atención a la diversidad. La CIF ayuda a definir los apoyos según el funcionamiento y el contexto.",
     refs:["uvm","ibec"]},

    // ----- Eje 2 · Desarrollo socioemocional -----
    {id:"emo", titulo:"Desarrollo socioemocional",
     k:["emocion","emociones","emocional","socioemocional","sentimientos","bienestar emocional","educacion emocional"],
     r:"La inclusión también es emocional. Para trabajar las emociones (en el aula, en tutoría o a nivel personal) son útiles los cuadernos de ejercicios breves y prácticos:\n"+
       "• Ira: entenderla y canalizarla.\n"+
       "• Autocrítica: pasar a la autocompasión.\n"+
       "• Fracaso y resiliencia.\n"+
       "• Imagen corporal.\n"+
       "• Relajación y sobrecarga mental.\n"+
       "• Relaciones difíciles, con la Comunicación No Violenta.\n"+
       "• Alegría y bienestar.\n"+
       "• Escritura terapéutica y ansiedad en adolescentes.\n"+
       "Dime cuál te interesa y te doy ideas concretas.",
     refs:["thalmann","stappenTol","filliozat","poletti","stappenDif","explorandome","campopsi"]},

    {id:"ira", titulo:"Gestión de la ira",
     k:["ira","enfado","enfadado","rabia","agresividad","agresivo","rabietas","explosion"],
     r:"Ideas prácticas:\n"+
       "• La ira avisa de que algo importante para nosotros se siente amenazado. No es «mala»: lo que importa es cómo se expresa.\n"+
       "• Primero calmar el cuerpo (respirar despacio, alejarse un momento, moverse) y después hablar.\n"+
       "• Revisar el pensamiento que la alimenta. La idea estoica: no nos alteran los hechos, sino lo que pensamos de ellos.\n"+
       "• Expresarla sin herir: «Cuando pasa X, me siento Y, porque necesito Z. ¿Podrías…?».\n"+
       "• Con alumnado: rincón de calma, termómetro de emociones y pactar las señales de antemano.",
     refs:["thalmann","stappenDif"]},

    {id:"autocrit", titulo:"Autocrítica y autocompasión",
     k:["autocritica","autocompasion","tolerante","culpa","perfeccionismo","perfeccionista","exigente","me machaco"],
     r:"Para pasar de la autocrítica a la autocompasión:\n"+
       "• Detectar la voz crítica interna y ponerle nombre.\n"+
       "• Preguntarse: «¿Qué le diría a una amiga en mi situación?».\n"+
       "• Traducir el reproche en la necesidad que hay detrás (descanso, reconocimiento, seguridad) y expresarla con claridad.\n"+
       "• Celebrar lo que sí se ha hecho.",
     refs:["stappenTol","explorandome"]},

    {id:"fracaso", titulo:"Fracaso, errores y resiliencia",
     k:["fracaso","fracasar","error","errores","resiliencia","frustracion","suspender","suspenso","decepcion"],
     r:"Superar un fracaso:\n"+
       "• Dar espacio a la emoción: tristeza, rabia o vergüenza son normales.\n"+
       "• Separar el hecho («este examen ha salido mal») de la identidad («soy un desastre»).\n"+
       "• Preguntarse qué se ha aprendido y qué se haría distinto.\n"+
       "• Fijar un siguiente paso pequeño y alcanzable.\n"+
       "En el aula, tratar el error como parte del aprendizaje refuerza la resiliencia de todo el grupo.",
     refs:["filliozat","stappenTol"]},

    {id:"cuerpo", titulo:"Aceptación del propio cuerpo",
     k:["cuerpo","imagen corporal","aceptacion corporal","complejos","peso","fisico","apariencia"],
     r:"Trabajar la imagen corporal:\n"+
       "• Detectar las creencias negativas sobre el cuerpo y de dónde vienen (comparaciones, redes sociales, comentarios).\n"+
       "• Cambiarlas por una mirada centrada en lo que el cuerpo permite hacer.\n"+
       "• Alejarse de las etiquetas.\n"+
       "• En el aula, evitar los comentarios sobre el físico y cuidar la educación física para que nadie se sienta expuesto.\n"+
       "⚠️ Si hay señales de un trastorno de la conducta alimentaria (restricción, atracones, vómitos, ejercicio compulsivo), deriva a profesionales sanitarios.",
     refs:["marrez"]},

    {id:"relax", titulo:"Relajación y sobrecarga mental",
     k:["relajacion","relajarse","relajado","calma","serenidad","sobrecarga","agobio","agobiado","estres","estresado","burnout","quemado"],
     r:"Contra la sobrecarga mental (la sensación de «niebla»):\n"+
       "• Identificar lo que satura: tareas, preocupaciones, pantallas.\n"+
       "• Vaciar la cabeza en papel y priorizar 1 a 3 cosas.\n"+
       "• Respiración lenta (por ejemplo, 4 segundos para inspirar y 6 para soltar el aire) y relajación muscular progresiva.\n"+
       "• Pausas reales y descanso.\n"+
       "• Aceptar lo que no depende de ti y actuar sobre lo que sí.",
     refs:["poletti","stappenAleg"]},

    {id:"relac", titulo:"Relaciones difíciles y Comunicación No Violenta",
     k:["personas dificiles","conflicto","conflictos","comunicacion no violenta","cnv","limites","poner limites","discusion","convivencia","mediacion"],
     r:"La Comunicación No Violenta (Marshall Rosenberg) tiene 4 pasos:\n"+
       "1) OBSERVAR los hechos sin juzgar.\n"+
       "2) Expresar el SENTIMIENTO.\n"+
       "3) Identificar la NECESIDAD.\n"+
       "4) Formular una PETICIÓN concreta.\n"+
       "Ejemplo: «Cuando me interrumpes en las reuniones, me siento frustrada porque necesito que se escuche mi propuesta. ¿Me dejas terminar y luego lo comentamos?».\n"+
       "Antes de responder a alguien difícil, conviene la autoempatía: reconocer qué siento y qué necesito yo.",
     refs:["stappenDif","stappenTol"]},

    {id:"alegria", titulo:"Alegría y bienestar",
     k:["alegria","felicidad","feliz","animo","desanimo","positivo","motivacion personal","optimismo"],
     r:"Ideas de psicología positiva para el día a día:\n"+
       "• Anotar cada noche 3 cosas buenas del día.\n"+
       "• Disfrutar a propósito de los pequeños placeres.\n"+
       "• Cuidar los vínculos.\n"+
       "• Hacer algo por los demás.\n"+
       "• Moverse y estar al aire libre.\n"+
       "• Reconocer los propios logros.",
     refs:["stappenAleg","explorandome"]},

    {id:"ansiedad", titulo:"Ansiedad (especialmente en adolescentes)",
     k:["ansiedad","ansioso","ansiosa","nervios","nervioso","preocupacion","preocupaciones","panico","miedo","angustia","insomnio","sueno"],
     r:"Herramientas cognitivo-conductuales:\n"+
       "• Autorregistro: situación → pensamiento → emoción → respuesta.\n"+
       "• Reconocer las señales del cuerpo.\n"+
       "• Respiración y relajación.\n"+
       "• Cuestionar los pensamientos catastrofistas.\n"+
       "• Enfrentar los miedos poco a poco, en lugar de evitarlos.\n"+
       "• Higiene del sueño: horarios regulares y sin pantallas antes de dormir.\n"+
       "• Fijar metas pequeñas.\n"+
       "Los cuadernos son un apoyo y NO sustituyen la atención de un profesional de la psicología. Si la ansiedad dura en el tiempo o interfiere en la vida diaria, busca ayuda profesional.",
     refs:["campopsi","poletti","explorandome"]},

    {id:"escritura", titulo:"Escritura terapéutica y autoconocimiento",
     k:["diario","escritura","escribir","autoconocimiento","autoestima","autodescubrimiento","introspeccion"],
     r:"La escritura expresiva ayuda a ordenar las emociones y a conocerse mejor. Cómo empezar:\n"+
       "• 10 a 15 minutos, sin corregir, sobre lo que se siente.\n"+
       "• Preguntas guía: «¿Qué me ha importado hoy?», «¿Qué necesito?», «¿De qué estoy orgulloso u orgullosa?».\n"+
       "• Releer al cabo de unos días para ver los cambios.",
     refs:["explorandome"]}
  ]
};
