/* ==========================================================================
   Compartir para crear · Conocimiento del bot «Moderador» (Moderación y Normativa)
   --------------------------------------------------------------------------
   - NORMAS:  las normas del foro (lo que ve quien pregunta «normas»).
   - LEYES:   normativa de referencia con enlace oficial (BOE / EUR-Lex).
   - TEMAS:   respuestas sobre moderación, legalidad y ejemplos de lo que
              no está permitido. k = palabras clave en minúsculas y sin
              tildes. refs = ids de LEYES que se recomiendan.
   - revisar(texto): revisión orientativa de un texto antes de publicarlo.
   Para ampliar el bot basta con añadir entradas a TEMAS o LEYES.
   Orientación general: no sustituye al asesoramiento jurídico profesional.
   ========================================================================== */
window.SYH_MODERACION = (function(){

  const NORMAS = [
    {n:"Respeto", d:"Critica ideas, no personas. Sin insultos, burlas, descalificaciones ni ataques personales."},
    {n:"Cero odio y discriminación", d:"Nada que fomente odio, hostilidad o discriminación por origen, etnia, religión, ideología, sexo, orientación o identidad sexual, edad, enfermedad o discapacidad."},
    {n:"Sin amenazas ni acoso", d:"Ni amenazas, ni intimidación, ni perseguir o insistir a alguien que no quiere contacto."},
    {n:"Privacidad", d:"No publiques datos personales de otras personas (teléfono, dirección, DNI, fotos…). Los casos de alumnado, pacientes o familias, siempre anonimizados. Nunca fotos de menores."},
    {n:"Información veraz y lícita", d:"Sin bulos. Cita tus fuentes. En salud, solo información basada en evidencia: ni pseudoterapias, ni venta de medicamentos, ni diagnósticos a desconocidos."},
    {n:"Propiedad intelectual", d:"Comparte material propio o con licencia abierta y cita siempre la autoría. Nada de enlaces a descargas no autorizadas."},
    {n:"Sin spam", d:"Ni publicidad no solicitada, ni mensajes repetidos, ni cadenas. La autopromoción solo si aporta valor al hilo y lo indicas claramente."},
    {n:"Temática", d:"Educación, Salud, Inclusión y Nutrición. Lo demás, mejor en otro sitio."},
    {n:"Empleo legal", d:"Solo ofertas reales, con condiciones claras y sin requisitos discriminatorios (edad, sexo, estado civil, origen, aspecto…)."},
    {n:"Una persona, una cuenta", d:"Sin cuentas múltiples ni suplantación de identidad."},
    {n:"Denuncia, no contraataques", d:"Si algo incumple las normas, usa la denuncia. No respondas a provocaciones."}
  ];

  const LEYES = {
    dsa:   {t:"Reglamento (UE) 2022/2065 de Servicios Digitales (DSA)", d:"Obligaciones de diligencia de los prestadores: términos de uso claros, mecanismo de notificación y acción, decisiones motivadas y vías de reclamación. Aplicable desde el 17/02/2024. En España lo supervisa la CNMC.", url:"https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32022R2065"},
    lssi:  {t:"Ley 34/2002 de servicios de la sociedad de la información (LSSI-CE)", d:"Art. 16: el foro no responde de lo que publican terceros si no tiene conocimiento efectivo de su ilicitud o, si lo tiene, lo retira con diligencia.", url:"https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758"},
    cp:    {t:"Código Penal (LO 10/1995)", d:"Calumnias (arts. 205-207), injurias (arts. 208-210), delitos de odio (art. 510), amenazas (arts. 169-171), acoso (art. 172 ter), intimidad (art. 197), secreto profesional (art. 199), embaucamiento de menores (art. 183), propiedad intelectual (art. 270), intrusismo (art. 403).", url:"https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444"},
    honor: {t:"Ley Orgánica 1/1982 de protección del honor, la intimidad y la propia imagen", d:"Vía civil para reclamar por intromisiones en el honor, la intimidad o la imagen (también cuando no hay delito).", url:"https://www.boe.es/buscar/act.php?id=BOE-A-1982-11196"},
    lopd:  {t:"Ley Orgánica 3/2018 de protección de datos (LOPDGDD) y RGPD", d:"Tratamiento de datos personales, consentimiento y derechos digitales. Autoridad: Agencia Española de Protección de Datos (AEPD).", url:"https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673"},
    lpi:   {t:"Ley de Propiedad Intelectual (RDLeg 1/1996)", d:"Derechos de autor. El art. 32 permite citar fragmentos con fines docentes o de investigación, indicando la fuente y la autoría.", url:"https://www.boe.es/buscar/act.php?id=BOE-A-1996-8930"},
    igual: {t:"Ley 15/2022 integral para la igualdad de trato y la no discriminación", d:"Prohíbe la discriminación en el empleo y en el acceso a bienes y servicios, también en el entorno digital.", url:"https://www.boe.es/buscar/act.php?id=BOE-A-2022-11589"},
    lopivi:{t:"Ley Orgánica 8/2021 de protección integral a la infancia y la adolescencia frente a la violencia (LOPIVI)", d:"Deber de comunicar situaciones de violencia contra menores y entornos digitales seguros.", url:"https://www.boe.es/buscar/act.php?id=BOE-A-2021-9347"},
    et:    {t:"Estatuto de los Trabajadores (RDLeg 2/2015)", d:"Art. 17: nulidad de decisiones discriminatorias en el empleo.", url:"https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430"},
    lisos: {t:"Ley sobre Infracciones y Sanciones en el Orden Social (RDLeg 5/2000)", d:"Sanciona las ofertas de empleo con condiciones discriminatorias.", url:"https://www.boe.es/buscar/act.php?id=BOE-A-2000-15060"},
    rd1796:{t:"Real Decreto 1796/2010 de agencias de colocación", d:"La intermediación laboral (seleccionar candidatos para terceros) requiere declaración responsable.", url:"https://www.boe.es/buscar/act.php?id=BOE-A-2010-20151"},
    stc83: {t:"Sentencia del Tribunal Constitucional 83/2023 (caso Menéame)", d:"Confirma la responsabilidad de una web que no retiró comentarios con expresiones vejatorias innecesarias para la crítica, tras pedírselo el afectado.", url:"https://www.boe.es/buscar/doc.php?id=BOE-A-2023-17869"}
  };

  const TEMAS = [
    {id:"prohibido", titulo:"Qué NO está permitido en un foro (con ejemplos)",
     k:["no esta permitido","no permitido","prohibido","que no se puede","que no puedo","ejemplos","que esta prohibido","lo que no","no se permite","conductas"],
     r:"Resumen de lo que no se permite, según la ley española y europea y las normas del foro:\n\n"+
       "A) Contra el honor (injurias y calumnias). Ej.: «X es un estafador y un chorizo», acusar a una persona o centro concreto de un delito sin pruebas.\n"+
       "B) Odio y discriminación (art. 510 CP). Ej.: «Esa gente no debería estar en nuestras aulas», insultos o burlas por origen, religión, orientación o discapacidad.\n"+
       "C) Amenazas y acoso. Ej.: «Sé dónde trabajas, ya te encontraré», escribir una y otra vez a quien te ha pedido que pares.\n"+
       "D) Datos personales e intimidad (doxxing). Ej.: publicar el teléfono, la dirección o una foto de alguien sin su permiso.\n"+
       "E) Casos identificables de alumnado o pacientes. Ej.: «Lucía, 8 años, 3.º B del colegio San José, tiene TDAH».\n"+
       "F) Material protegido sin permiso. Ej.: «Os dejo el PDF del manual completo de la editorial», enlaces a descargas no autorizadas.\n"+
       "G) Desinformación sanitaria e intrusismo. Ej.: «Deja la medicación, esto lo cura», vender fármacos, diagnosticar a desconocidos.\n"+
       "H) Ofertas de empleo discriminatorias. Ej.: «Menor de 30, sin cargas familiares y buena presencia».\n"+
       "I) Normas de convivencia: trolling, spam, publicidad no solicitada, cuentas múltiples o suplantación.\n\n"+
       "Pregúntame por cualquiera de ellas (por ejemplo «injurias», «odio», «datos personales») y te explico dónde está el límite. También puedo revisar un texto antes de que lo publiques: escribe «Revisa:» seguido del texto.",
     refs:["cp","dsa","lssi"]},

    {id:"honor", titulo:"Injurias, calumnias y crítica legítima",
     k:["injuria","injurias","calumnia","calumnias","insulto","insultos","insultar","honor","difamacion","difamar","reputacion","estafador","ladron","chorizo","sinverguenza","desprestigiar","mala resena","criticar","critica","quejarme","queja"],
     r:"• Calumnia (arts. 205-207 CP): acusar a alguien de un delito sabiendo que es falso o sin importar si lo es. Ej.: «La directora se queda el dinero del comedor».\n"+
       "• Injuria (arts. 208-210 CP): expresión que lesiona la dignidad de una persona. Solo es delito si es grave. Si se hace con publicidad (y un foro lo es), la pena es mayor. Las injurias leves no son delito, pero sí pueden reclamarse por la vía civil (LO 1/1982) e incumplen las normas del foro.\n\n"+
       "Dónde está el límite: la libertad de expresión protege la crítica, incluso dura, pero no los insultos ni las expresiones vejatorias innecesarias para dar tu opinión.\n"+
       "✗ «El orientador del IES Tal es un inútil y un sinvergüenza».\n"+
       "✓ «En mi centro, la evaluación psicopedagógica tardó 8 meses y creo que el protocolo falla en estos puntos…».\n\n"+
       "Para criticar bien: habla de hechos que puedas probar, céntrate en la práctica y no en la persona, evita nombres si no son necesarios y no uses adjetivos ofensivos.",
     refs:["cp","honor","stc83"]},

    {id:"odio", titulo:"Delitos de odio y discriminación",
     k:["odio","delito de odio","discurso de odio","racismo","racista","xenofobia","xenofobo","homofobia","homofobo","transfobia","machismo","machista","discriminacion","discriminar","discriminatorio","capacitismo","antisemitismo","islamofobia","gitanos","inmigrantes","colectivo"],
     r:"El art. 510 del Código Penal castiga a quien fomente, promueva o incite, directa o indirectamente, al odio, la hostilidad, la discriminación o la violencia contra un grupo o una persona por su pertenencia a él: por racismo, antisemitismo, antigitanismo, ideología, religión, situación familiar, etnia, origen nacional, sexo, orientación o identidad sexual, género, aporofobia, enfermedad o discapacidad.\n"+
       "Si se hace por internet o redes sociales y llega a muchas personas, la pena se impone en su mitad superior.\n\n"+
       "Ejemplos que no se permiten:\n"+
       "✗ Generalizar con desprecio: «Todos los [colectivo] son unos vagos y unos delincuentes».\n"+
       "✗ Deshumanizar o pedir exclusión o violencia: «Habría que echarlos a todos», «No deberían tener derecho a la escuela».\n"+
       "✗ Burlas por discapacidad o enfermedad, o usar términos como «subnormal» o «retrasado» como insulto.\n\n"+
       "Sí se permite debatir con respeto sobre políticas, recursos o modelos educativos, aunque las opiniones sean muy distintas. Fuera del delito, el foro también retira el lenguaje discriminatorio porque incumple sus normas.",
     refs:["cp","igual","dsa"]},

    {id:"acoso", titulo:"Amenazas, acoso y ciberacoso",
     k:["amenaza","amenazas","amenazar","amenazado","acoso","acosar","acosado","acosando","ciberacoso","ciberbullying","bullying","intimidar","intimidacion","persigue","perseguir","hostigar","hostigamiento","me escribe","me molesta"],
     r:"• Amenazas (arts. 169-171 CP): anunciar a alguien un mal (agresión, daño, revelar algo…). Ej.: «Sé dónde vives», «Te vas a enterar», «Como sigas, iré a tu centro».\n"+
       "• Acoso (art. 172 ter CP): perseguir de forma insistente y reiterada (mensajes continuos, buscar contacto por otras vías, usar sus datos…), alterando su vida normal.\n\n"+
       "Si te está pasando:\n"+
       "1) No respondas ni entres al trapo.\n"+
       "2) Guarda pruebas: capturas con fecha, hora y dirección de la página.\n"+
       "3) Denuncia el contenido en el foro para que se oculte.\n"+
       "4) Si la amenaza es seria o hay riesgo, denúncialo a la Policía o la Guardia Civil. Si hay peligro inmediato, llama al 112.\n"+
       "Si la víctima es menor de edad, comunícalo también a su familia y al centro (deber de comunicación de la LOPIVI).",
     refs:["cp","lopivi","dsa"]},

    {id:"datos", titulo:"Datos personales, intimidad e imagen (doxxing)",
     k:["datos personales","dato personal","doxxing","doxing","telefono","direccion","dni","domicilio","intimidad","privacidad","rgpd","lopd","proteccion de datos","foto","fotos","fotografia","imagen","whatsapp","captura","capturas","correo de","email de"],
     r:"No se puede publicar información que identifique a otra persona sin su consentimiento: teléfono, dirección, correo, DNI, lugar de trabajo, matrícula, fotos, capturas de chats privados o audios.\n\n"+
       "Qué dice la ley:\n"+
       "• Protección de datos (RGPD y LOPDGDD): difundir datos de otras personas sin base legal es una infracción que puede sancionar la AEPD.\n"+
       "• Difundir imágenes íntimas sin autorización, aunque se obtuvieran con permiso, es delito (art. 197.7 CP).\n"+
       "• La vía civil de la LO 1/1982 protege la intimidad y la propia imagen.\n\n"+
       "Ejemplos:\n"+
       "✗ «Este es el móvil de la madre que se quejó: 6XX XXX XXX».\n"+
       "✗ Subir la captura de un grupo de WhatsApp de familias con nombres y fotos.\n"+
       "✓ «Una familia me escribió por WhatsApp con esta duda (resumo sin datos): …».\n\n"+
       "Tus propios datos: piénsalo dos veces antes de publicarlos. Para contactar con alguien, usa mejor el formulario de contacto.",
     refs:["lopd","cp","honor"]},

    {id:"casos", titulo:"Cómo compartir un caso de alumnado, pacientes o familias",
     k:["caso","casos","alumno","alumna","alumnado","paciente","pacientes","usuario del servicio","familia","historia clinica","informe","anonimizar","anonimo","anonima","secreto profesional","confidencialidad","contar un caso","consulta clinica"],
     r:"Puedes pedir ayuda sobre un caso real, pero sin que se pueda identificar a la persona. Revelar datos conocidos por tu trabajo puede vulnerar la protección de datos e incluso el secreto profesional (art. 199 CP). En salud y educación, además, son datos especialmente protegidos.\n\n"+
       "Lista de comprobación antes de publicar:\n"+
       "• Sin nombres, iniciales ni apodos.\n"+
       "• Sin centro, localidad pequeña, curso y grupo concretos ni fechas exactas.\n"+
       "• Edad en rangos («entre 8 y 10 años»), no exacta.\n"+
       "• Sin fotos, informes, capturas ni documentos.\n"+
       "• Sin detalles raros que delaten a la persona (una enfermedad poco frecuente + pueblo pequeño = identificable).\n"+
       "• Cuenta solo lo necesario para la pregunta.\n\n"+
       "✗ «Hugo, 7 años, 2.º A del CEIP Los Pinos de Villar, tiene TEA y su madre es…».\n"+
       "✓ «Alumno de primer ciclo de Primaria con TEA. Le cuestan las transiciones entre actividades. ¿Qué apoyos visuales os han funcionado?».",
     refs:["lopd","cp"]},

    {id:"menores", titulo:"Protección de menores",
     k:["menor","menores","nino","nina","ninos","ninas","adolescente","adolescentes","infancia","hijo","hija","fotos de alumnos","foto de alumnos","grooming","embaucamiento","abuso","pederasta","pornografia infantil"],
     r:"Normas del foro:\n"+
       "• Nunca publiques fotos, vídeos ni datos de menores: tampoco de tu alumnado ni de tus hijos o hijas. Su imagen está especialmente protegida.\n"+
       "• Los casos, siempre anonimizados (pregúntame «cómo compartir un caso»).\n"+
       "• Nada de contactar en privado con menores a través del foro. Es un espacio para profesionales.\n\n"+
       "Delitos graves que se denuncian siempre a las autoridades:\n"+
       "• Contactar por internet con un menor de 16 años para proponerle un encuentro con fines sexuales (embaucamiento o grooming, art. 183 CP).\n"+
       "• Cualquier material de abuso sexual infantil (art. 189 CP).\n\n"+
       "Si detectas algo así: no lo difundas ni lo reenvíes (aunque sea para denunciarlo). Denúncialo en el foro y ante la Policía o la Guardia Civil. La LOPIVI obliga a comunicar las situaciones de violencia contra menores. Ayuda para niñas, niños y adolescentes: Fundación ANAR, 900 20 20 10 (gratuito, 24 horas).",
     refs:["lopivi","cp","lopd"]},

    {id:"pi", titulo:"Propiedad intelectual: qué puedes compartir",
     k:["propiedad intelectual","derechos de autor","copyright","pirateria","pirata","descargar","descarga","pdf","libro","libros","manual","enlace","enlaces","compartir material","plagio","citar","cita","creative commons","licencia","fotocopia","material","recursos","fichas"],
     r:"✓ Puedes compartir:\n"+
       "• Material creado por ti.\n"+
       "• Recursos con licencia abierta (Creative Commons, dominio público), respetando sus condiciones e indicando la autoría.\n"+
       "• Enlaces a la página oficial donde el autor o la editorial ofrece el recurso.\n"+
       "• Fragmentos breves citados, con fines docentes o de investigación, indicando autor y fuente (art. 32 de la Ley de Propiedad Intelectual).\n\n"+
       "✗ No se permite:\n"+
       "• Subir o enlazar libros, manuales, tests estandarizados o fichas de pago completos sin permiso. Ej.: «Os dejo en Drive el manual entero de la editorial».\n"+
       "• Enlaces a webs de descargas no autorizadas.\n"+
       "• Presentar como propio el trabajo de otra persona (plagio).\n\n"+
       "Con ánimo de lucro, infringir los derechos de autor puede ser delito (art. 270 CP). Ante una reclamación de los titulares, el foro retira el contenido.",
     refs:["lpi","cp","lssi"]},

    {id:"spam", titulo:"Spam, publicidad y autopromoción",
     k:["spam","publicidad","anuncio","anunciar","promocion","promocionar","autopromocion","vender","venta","mi web","mi curso","mi libro","mi consulta","mi empresa","afiliado","descuento","cadena","bot"],
     r:"No se permite:\n"+
       "• Publicidad no solicitada o mensajes comerciales sin relación con el hilo.\n"+
       "• Pegar el mismo mensaje o enlace en varios hilos.\n"+
       "• Cadenas, sorteos o enlaces de afiliado.\n"+
       "• Mensajes automáticos (bots).\n\n"+
       "Autopromoción aceptable:\n"+
       "✓ Responder a una pregunta concreta y, si de verdad ayuda, mencionar tu recurso diciendo claramente que es tuyo: «Lo explico en una guía que he hecho (aviso: es mía)».\n"+
       "✗ «¡Curso de TDAH con 50 % de descuento! Escríbeme por WhatsApp» en un hilo que no lo pide.\n\n"+
       "Las ofertas de empleo van en su sección, con sus propias normas.",
     refs:["dsa","lssi"]},

    {id:"convivencia", titulo:"Convivencia: trolls, provocaciones, cuentas falsas y bulos",
     k:["troll","trolls","trolear","provocar","provocacion","provocaciones","flame","polemica","discusion","pelea","off topic","fuera de tema","multicuenta","cuentas multiples","varias cuentas","suplantacion","suplantar","perfil falso","bulo","bulos","fake","desinformacion","informacion falsa","mentira"],
     r:"Normas de convivencia del foro:\n"+
       "• Sin trolling: no se permiten mensajes hechos para provocar, ridiculizar o reventar un debate.\n"+
       "• No respondas a las provocaciones. Denuncia y sigue con lo tuyo.\n"+
       "• Cada hilo, de su tema. Si quieres hablar de otra cosa, abre otro.\n"+
       "• Una persona, una cuenta. Se prohíben las cuentas múltiples para apoyarte a ti mismo, votar varias veces o volver tras una expulsión.\n"+
       "• Suplantación: hacerse pasar por otra persona o por una institución no se permite y puede ser delito (por ejemplo, usar la imagen de otra persona para crear un perfil falso, art. 172 ter CP).\n"+
       "• Bulos: antes de compartir un dato, comprueba la fuente y enlázala. Si te equivocas, corrígelo en el mismo hilo.",
     refs:["cp","dsa"]},

    {id:"salud", titulo:"Información de salud, pseudoterapias e intrusismo",
     k:["salud","pseudoterapia","pseudoterapias","pseudociencia","remedio","remedios","cura","curar","milagro","medicamento","medicamentos","medicacion","receta","sin receta","farmaco","farmacos","dieta milagro","diagnostico","diagnosticar","intrusismo","homeopatia","vacuna","vacunas","suplemento","suplementos"],
     r:"En un foro de profesionales de salud, educación y nutrición se pide especial rigor:\n\n"+
       "✗ No se permite:\n"+
       "• Recomendar abandonar un tratamiento o la medicación.\n"+
       "• Presentar pseudoterapias como alternativa a un tratamiento eficaz.\n"+
       "• Prometer curas («cura el autismo», «garantizado al 100 %»).\n"+
       "• Vender medicamentos o productos sanitarios, o dar acceso a fármacos sin receta.\n"+
       "• Diagnosticar o prescribir a una persona concreta sin valoración profesional.\n"+
       "• Ofrecer servicios propios de una profesión sanitaria sin la titulación (intrusismo, art. 403 CP).\n\n"+
       "✓ Sí se permite:\n"+
       "• Compartir evidencia científica, guías clínicas y experiencias profesionales.\n"+
       "• Dar orientación general, recordando que cada caso necesita valoración individual.\n"+
       "• Debatir con fuentes, aunque haya discrepancias.",
     refs:["cp","dsa"]},

    {id:"empleo", titulo:"Ofertas de empleo: requisitos legales",
     k:["empleo","oferta","ofertas","trabajo","contrato","contratar","laboral","salario","sueldo","requisitos","candidato","candidatos","seleccion","vacante","puesto","edad maxima","buena presencia","agencia de colocacion","intermediacion"],
     r:"Una oferta de empleo en el foro debe:\n"+
       "• Ser real: empleador identificable, puesto existente y condiciones claras (jornada, tipo de contrato, salario o una banda salarial).\n"+
       "• No discriminar: está prohibido pedir o excluir por edad, sexo, estado civil, maternidad o paternidad, origen, religión, orientación, discapacidad o aspecto físico (Ley 15/2022, art. 17 del Estatuto de los Trabajadores y LISOS).\n"+
       "• Usar lenguaje inclusivo: «se busca profesional» mejor que «se busca chica».\n\n"+
       "Ejemplos discriminatorios que se retiran:\n"+
       "✗ «Menor de 30 años», «Sin hijos ni cargas familiares», «Imprescindible buena presencia», «Solo mujeres», «Nacionalidad española» (salvo que la ley lo exija para ese puesto).\n\n"+
       "✓ Correcto: «Logopeda para centro educativo. Jornada completa, contrato indefinido, 26.000-28.000 € brutos/año. Requisito: grado en Logopedia y colegiación».\n\n"+
       "Publicar tu propia oferta no necesita autorización. Seleccionar candidatos para otras empresas (intermediación laboral) requiere una declaración responsable como agencia de colocación (RD 1796/2010). Desconfía de las ofertas que piden pagar por adelantado o datos bancarios: denúncialas.",
     refs:["igual","et","lisos","rd1796"]},

    {id:"lssi", titulo:"Responsabilidad del foro por lo que publican otros (LSSI)",
     k:["responsabilidad","responsable","responsables","lssi","conocimiento efectivo","puerto seguro","alojamiento","prestador","administrador","titular del foro","comentarios de terceros","tribunal supremo","jurisprudencia","sentencia","sentencias","meneame","meristation","condena","denunciar al foro"],
     r:"Según el art. 16 de la LSSI, quien aloja contenidos de terceros (como este foro) no responde de ellos siempre que:\n"+
       "a) no tenga conocimiento efectivo de que son ilícitos o lesionan derechos de alguien; o\n"+
       "b) si lo tiene, actúe con diligencia para retirarlos o bloquear el acceso.\n\n"+
       "El Tribunal Supremo interpreta el «conocimiento efectivo» de forma amplia. No hace falta una sentencia: basta con que se lo notifiquen y la ilicitud sea patente y evidente. Lo aplicó a foros que no retiraron insultos tras recibir avisos (por ejemplo, Meristation en 2014). El Tribunal Constitucional lo confirmó en 2023 (caso Menéame, STC 83/2023), aunque recordó que hay que ponderar la libertad de expresión.\n\n"+
       "La ley no obliga a vigilar todo lo que se publica (no hay una obligación general de supervisión), pero:\n"+
       "• hay que tener un canal de aviso que funcione;\n"+
       "• hay que revisar las denuncias pronto;\n"+
       "• hay que retirar lo manifiestamente ilícito.\n"+
       "Tener un sistema de denuncias y no atenderlo es justo lo que llevó a esas condenas.\n\n"+
       "El autor del mensaje responde siempre de lo que escribe.",
     refs:["lssi","stc83","dsa"]},

    {id:"dsa", titulo:"Reglamento de Servicios Digitales (DSA)",
     k:["dsa","ley de servicios digitales","reglamento de servicios digitales","servicios digitales","digital services act","union europea","europa","europeo","cnmc","coordinador","notificacion y accion","transparencia","obligaciones"],
     r:"La «Ley de Servicios Digitales» es en realidad un Reglamento europeo: el Reglamento (UE) 2022/2065, directamente aplicable en España desde el 17 de febrero de 2024. El coordinador de servicios digitales en España es la CNMC.\n\n"+
       "Obligaciones para cualquier web que aloje contenidos de usuarios, también las pequeñas como Compartir para crear:\n"+
       "• Términos de uso claros que expliquen qué se modera y cómo (art. 14).\n"+
       "• Un mecanismo sencillo de notificación y acción para que cualquiera avise de contenidos ilícitos (art. 16).\n"+
       "• Explicar los motivos al usuario cuando se retira su contenido o se suspende su cuenta, indicando las vías de recurso (art. 17).\n"+
       "• Avisar a las autoridades si se detecta un posible delito que amenace la vida o la seguridad de alguien (art. 18).\n\n"+
       "Obligaciones de las plataformas medianas y grandes, de las que están exentas las micro y pequeñas empresas: sistema interno de reclamaciones, alertadores fiables, informes de transparencia… Aun así, ofrecer una vía de reclamación es una buena práctica, y Compartir para crear la tiene (pregúntame «apelar»).",
     refs:["dsa","lssi"]},

    {id:"denunciar", titulo:"Cómo denunciar un contenido en Compartir para crear",
     k:["denunciar","denuncia","denuncio","reportar","reporte","reporto","avisar","notificar","inapropiado","contenido ilegal","contenido ilicito","boton","bandera","como denuncio","quiero denunciar"],
     r:"{{CANAL}}\n\n"+
       "Para que la denuncia sea útil:\n"+
       "• Indica qué contenido es (título del hilo o de la respuesta).\n"+
       "• Explica el motivo (insulto, odio, datos personales, spam, oferta falsa…) y, si puedes, qué norma incumple.\n"+
       "• Si te afecta a ti (te mencionan, publican tus datos…), dilo: tiene prioridad.\n\n"+
       "Qué pasa después: el equipo de moderación lo revisa. Si incumple las normas o la ley, lo oculta y avisa a la persona autora con el motivo. Las denuncias son confidenciales: la persona denunciada no sabe quién la ha denunciado.\n\n"+
       "Si es urgente (amenaza a la vida, menores en peligro), además de denunciar aquí llama al 112 o acude a la Policía o la Guardia Civil.",
     refs:["dsa","lssi"]},

    {id:"procedimiento", titulo:"Procedimiento de moderación (para el equipo)",
     k:["procedimiento","protocolo","como moderar","moderar","modero","moderamos","modera","moderando","las denuncias","gestiono","gestionar","revisar las denuncias","moderacion","moderador","moderadores","equipo de moderacion","panel","revisar denuncias","gestionar denuncias","pasos","ocultar","retirar","borrar"],
     r:"Protocolo recomendado, en línea con la LSSI y el DSA:\n"+
       "1) Recibir: denuncias del botón 🚩, del formulario de contacto o detectadas por el propio equipo. Revisarlas a diario.\n"+
       "2) Valorar cada caso:\n"+
       "   a) manifiestamente ilícito (amenazas, odio, datos personales, menores): se oculta de inmediato;\n"+
       "   b) contrario a las normas del foro (insulto leve, spam, fuera de tema): se oculta o se pide editarlo;\n"+
       "   c) legítimo, aunque moleste (crítica, desacuerdo): se mantiene y se descarta la denuncia.\n"+
       "3) Actuar de forma proporcionada: en el panel 🛡️, «Ocultar» retira el contenido de la vista pública y se puede deshacer. «Borrar» solo para spam o casos claros.\n"+
       "4) Motivar: avisar a la persona autora de qué se ha retirado, qué norma incumple y cómo reclamar.\n"+
       "5) Registrar la decisión (fecha, motivo, quién decide) por si hay reclamación.\n"+
       "6) Revisar las reclamaciones; si es posible, que las vea otra persona del equipo.\n"+
       "7) Si hay un posible delito grave: conservar el contenido (oculto, no borrado) por si lo piden las autoridades, y avisar a la Policía cuando haya riesgo para la vida o la seguridad.\n\n"+
       "Ante la duda entre libertad de expresión y retirada, pondera el contexto: ¿aporta algo al debate o solo busca herir?",
     refs:["dsa","lssi"]},

    {id:"sanciones", titulo:"Sanciones del foro",
     k:["sancion","sanciones","castigo","expulsion","expulsar","expulsado","ban","baneo","banear","bloqueo","bloquear","suspension","suspender","suspendida","aviso","advertencia","cerrar cuenta"],
     r:"Escala orientativa, siempre proporcional a la gravedad y a la reincidencia:\n"+
       "1) Aviso: recordatorio de la norma y petición de editar el mensaje.\n"+
       "2) Retirada del contenido: se oculta el mensaje y se explica el motivo.\n"+
       "3) Suspensión temporal de la cuenta, si se repite.\n"+
       "4) Expulsión definitiva, por reincidencia grave.\n\n"+
       "Expulsión directa, sin pasos previos: amenazas creíbles, discurso de odio grave, difusión de datos o imágenes íntimas, cualquier contenido sexual con menores, suplantación o spam masivo automatizado.\n\n"+
       "Toda sanción se comunica con su motivo y se puede reclamar (pregúntame «apelar»).",
     refs:["dsa"]},

    {id:"apelar", titulo:"Me han retirado un contenido: cómo reclamar",
     k:["apelar","apelacion","reclamar","reclamacion","recurso","recurrir","me han borrado","me han ocultado","me han quitado","me han retirado","me han expulsado","me han suspendido","injusto","injusta","censura","censurado","alegaciones","por que me"],
     r:"Si crees que la retirada o la sanción es un error:\n"+
       "1) Escribe al equipo desde ✉️ Contacto, con el asunto «Reclamación de moderación».\n"+
       "2) Indica qué contenido era, cuándo lo publicaste y por qué crees que cumple las normas.\n"+
       "3) Te responderemos de forma motivada. Si es posible, revisará el caso otra persona del equipo distinta de la que decidió.\n"+
       "4) Si tenías razón, el contenido se vuelve a mostrar: ocultar se puede deshacer.\n\n"+
       "Tienes 6 meses para reclamar (el mismo plazo que fija el DSA para las plataformas). Además, siempre puedes acudir a la vía judicial o, en temas de datos personales, a la AEPD.",
     refs:["dsa"]},

    {id:"libertad", titulo:"Libertad de expresión: qué SÍ se permite",
     k:["libertad de expresion","libertad","opinion","opinar","puedo opinar","puedo criticar","censura","debate","debatir","discrepar","desacuerdo","algoritmo","algoritmos","ordenan","polemico"],
     r:"El foro protege el debate. Sí se permite:\n"+
       "• Discrepar, incluso con dureza, de ideas, métodos, leyes o decisiones políticas.\n"+
       "• Criticar a instituciones y a cargos públicos por su gestión. Quien tiene un cargo público debe tolerar más crítica.\n"+
       "• Contar experiencias negativas con un servicio, de forma veraz y sin insultos.\n"+
       "• El humor y la ironía que no humillan a nadie.\n"+
       "• Opiniones minoritarias o impopulares, siempre que se expresen con respeto.\n\n"+
       "No se retira nada por la opinión en sí, sino por cómo se expresa (insultos, odio, amenazas) o por vulnerar derechos de otras personas (honor, intimidad, datos).\n\n"+
       "Transparencia: el foro no usa algoritmos de recomendación. Las publicaciones se ordenan por fecha y tú filtras por sector o buscas por palabras. Las decisiones de moderación las toman personas.",
     refs:["stc83","dsa"]},

    {id:"delito", titulo:"He visto un posible delito: qué hacer",
     k:["delito","delitos","ilegal","policia","guardia civil","ertzaintza","mossos","denuncia policial","juzgado","fiscalia","pruebas","prueba","evidencias","que hago si","peligro"],
     r:"1) No lo difundas ni lo reenvíes, aunque sea para denunciarlo, y menos si afecta a menores.\n"+
       "2) Guarda pruebas: capturas de pantalla con fecha, hora y dirección de la página. Si es tuyo, conserva también el original.\n"+
       "3) Denúncialo en el foro (pregúntame «cómo denunciar») para que se oculte cuanto antes.\n"+
       "4) Presenta la denuncia ante la Policía Nacional, la Guardia Civil o la policía autonómica (por ejemplo, la Ertzaintza en Euskadi), o en el juzgado. Para delitos de odio existen fiscalías especializadas en cada provincia.\n"+
       "5) Si hay peligro inmediato para alguien, llama al 112.\n\n"+
       "El foro conserva el contenido oculto (no lo borra) por si lo piden las autoridades. Si hay riesgo para la vida o la seguridad de alguien, avisa a las autoridades, como prevé el art. 18 del DSA.",
     refs:["cp","dsa","lopivi"]},

    {id:"terminos", titulo:"Términos de uso del foro",
     k:["terminos","condiciones","terminos de uso","condiciones de uso","terminos y condiciones","aviso legal","politica de moderacion","politica","reglamento interno"],
     r:"Unos buenos términos de uso, como pide el art. 14 del DSA, deben explicar con lenguaje claro:\n"+
       "• Quién gestiona el foro y cómo contactar.\n"+
       "• Qué se permite y qué no (las normas, con ejemplos).\n"+
       "• Cómo se modera: quién decide, con qué herramientas, si hay o no decisiones automáticas.\n"+
       "• Las sanciones posibles y cuándo se aplican.\n"+
       "• Cómo denunciar un contenido y cómo reclamar una decisión.\n"+
       "• Qué datos personales se tratan y para qué (con su política de privacidad).\n"+
       "• Que cada persona es responsable de lo que publica.\n\n"+
       "En Compartir para crear, quien se registra acepta publicar con su perfil público y respetar las normas del foro. Escribe «normas» para verlas completas.",
     refs:["dsa","lssi","lopd"]}
  ];

  /* ---------- Revisión orientativa de un texto antes de publicarlo ---------- */
  function nrm(x){return " "+String(x||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ")+" ";}
  const RX = {
    email:/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i,
    dni:/\b(?:\d{8}[\s-]?[a-z]|[xyz][\s-]?\d{7}[\s-]?[a-z])\b/i,
    iban:/\bes\d{2}[\s]?\d{4}[\s]?\d{4}/i,
    dir:/\b(calle|c\/|avenida|avda\.?|plaza|paseo|piso|portal)\s+[a-z0-9]/i,
    url:/https?:\/\/|www\./gi
  };
  const L = {
    insultos:["estafador","estafadora","ladron","ladrona","chorizo","choriza","sinverguenza","imbecil","idiota","gilipollas","cabron","cabrona","hijo de puta","hija de puta","hdp","payaso","payasa","inutil","incompetente","mentiroso","mentirosa","corrupto","corrupta","cerdo","cerda","basura","escoria","asqueroso","asquerosa","tonto","tonta","estupido","estupida","subnormal","retrasado","retrasada","mongolo","mongola","zorra","puta","maricon","bollera","sudaca","panchito","negrata","moro de mierda","gentuza","parasito","parasitos","muerto de hambre","de mierda"],
    odio:["exterminar","exterminio","hay que echarlos","echarlos a todos","fuera de espana","que se vayan a su pais","a su pais","no deberian existir","no deberian tener derecho","plaga","invasion","raza inferior","son todos unos","son unos delincuentes","todos los moros","todos los gitanos","todos los inmigrantes","todos los musulmanes","todos los menas","menas","malditos","deberian morir","que se mueran"],
    amenazas:["te voy a matar","te mato","te voy a pegar","te voy a partir","te parto","te voy a buscar","te encontrare","ya te encontrare","se donde vives","se donde trabajas","te vas a enterar","lo vas a pagar","vas a pagar","iras a la carcel","te voy a denunciar y","cuidate","ten cuidado conmigo","ojala te mueras","ojala te maten","te arrepentiras","voy a ir a tu"],
    spam:["compra ya","descuento","oferta exclusiva","gana dinero","ganar dinero","dinero facil","haz clic","click aqui","pincha aqui","promocion","codigo promocional","sorteo","escribeme por whatsapp","contacta por telegram","telegram","bizum","envio gratis","plazas limitadas","ultimas plazas","inscribete ya"],
    pi:["descarga gratis","descargar gratis","pdf gratis","pdf completo","libro completo","manual completo","torrent","mega.nz","link de descarga","enlace de descarga","os paso el pdf","os dejo el pdf","drive con los libros","pirata","piratear","sin pagar el libro","escaneado entero","test completo con baremos"],
    salud:["deja la medicacion","dejar la medicacion","quitale la medicacion","no hace falta medicacion","cura el autismo","cura el tdah","cura el cancer","curar el autismo","curar el cancer","cura definitiva","milagro","milagrosa","garantizado al 100","100% garantizado","sin receta","vendo medicamentos","vendo pastillas","te las vendo","las vacunas causan","las vacunas producen autismo","homeopatia cura","mms","dioxido de cloro","detox"],
    empleo:["menor de 25","menor de 30","menor de 35","menor de 40","menores de 30","entre 20 y 30 anos","entre 25 y 35 anos","edad maxima","maximo 30 anos","maximo 35 anos","sin hijos","sin cargas familiares","no embarazada","buena presencia","solo mujeres","solo hombres","se busca chica","se busca chico","nacionalidad espanola","espanoles","soltera","soltero","aspecto fisico","imagen cuidada","pago por adelantado","paga una cuota","coste de inscripcion"]
  };
  function clean(x){return nrm(x).replace(/[ºª]/g,"").replace(/[¿?¡!.,;:«»"“”()\/]/g," ").replace(/\s+/g," ");}
  function hits(t,list){return list.filter(w=>t.includes(clean(w)));}
  function telefono(txt){
    const m=txt.match(/(?:\+34[\s.-]?)?\b[6789][\d\s.-]{7,13}\d\b/g)||[];
    return m.some(x=>x.replace(/^\+34/,"").replace(/\D/g,"").length===9);
  }
  const NO_NOMBRE=new Set(["Primaria","Infantil","Secundaria","Bachillerato","Educación","Educacion","Salud","Inclusión","Inclusion","Nutrición","Nutricion","Lengua","Matemáticas","Inglés","Logopedia","Pedagogía","Psicología","Orientación","Hola","Gracias","Saludos","Buenos","Buenas","Alguien","Hoy","Ayer","Tengo","Tiene","Mi","Mis","Su","Sus","Un","Una","El","La","Los","Las","En","Con","Por","Para","Que","Qué","Cómo","Como","Pero","Y","Es","Lo","Le","Al","De","Del","Se","Os","No","Sí","Si","Ceip","Colegio","Instituto","Hospital","Centro","Lunes","Martes","Miércoles","Jueves","Viernes","Septiembre","Octubre","Noviembre","Diciembre","Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto"]);
  function nombrePropio(txt){
    const tk=txt.split(/\s+/);
    for(let i=1;i<tk.length;i++){
      const w=tk[i].replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g,"");
      if(/[.!?:]$/.test(tk[i-1]))continue;
      if(/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,}$/.test(w)&&!NO_NOMBRE.has(w))return true;
    }
    return /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{2,},/.test(txt.trim()); // «Lucía, 8 años…»
  }
  // analizar(texto, {oferta:true}) → {nivel:0|1|2, items:[{lv,icon,titulo,detalle}]}
  // En ofertas no se avisa de correos/teléfonos: el contacto de la oferta es legítimo.
  function analizar(original,opts){
    opts=opts||{};
    const txt=String(original||"").trim();
    const t=clean(txt);
    const items=[]; let nivel=0; // 0 ok · 1 revisar · 2 no publicar
    const add=(lv,icon,titulo,detalle)=>{items.push({lv,icon,titulo,detalle});nivel=Math.max(nivel,lv);};

    const am=hits(t,L.amenazas); if(am.length) add(2,"⛔","Posible amenaza: «"+am.slice(0,3).join("», «")+"»","Las amenazas pueden ser delito (arts. 169-171 CP) y suponen expulsión directa. Elimínalo. Si alguien te amenaza a ti, denúncialo en lugar de responder.");
    const od=hits(t,L.odio); if(od.length) add(2,"⛔","Posible discurso de odio o discriminación: «"+od.slice(0,3).join("», «")+"»","Generalizar con desprecio o pedir la exclusión de un colectivo incumple las normas y puede ser delito (art. 510 CP). Habla de hechos o de políticas concretas, sin atribuir culpas a un grupo.");
    const ins=hits(t,L.insultos); if(ins.length){const grave=ins.some(w=>["subnormal","retrasado","retrasada","mongolo","mongola","maricon","bollera","sudaca","panchito","negrata","moro de mierda"].includes(w));
      add(2,"⛔",(grave?"Insulto discriminatorio":"Insulto o descalificación")+": «"+ins.slice(0,3).join("», «")+"»","Ataca a la persona, no a la idea. Puede ser injuria (arts. 208-209 CP) o, si acusa de un delito, calumnia. Sustitúyelo por hechos concretos: «El servicio tardó 8 meses en responder» en lugar de «son unos inútiles».");}
    if(!opts.oferta&&RX.email.test(txt)) add(1,"⚠️","Contiene un correo electrónico","Si es de otra persona, no lo publiques sin su permiso (protección de datos). Si es tuyo, valora si quieres que sea público.");
    if(!opts.oferta&&telefono(txt)) add(1,"⚠️","Contiene lo que parece un número de teléfono","Los teléfonos de terceros no se pueden publicar sin consentimiento. Si es tuyo, piénsalo: quedará visible para todo el mundo.");
    if(RX.dni.test(txt)) add(2,"⛔","Contiene lo que parece un DNI o NIE","Es un dato personal identificativo: elimínalo.");
    if(RX.iban.test(txt)) add(2,"⛔","Contiene lo que parece una cuenta bancaria","No publiques datos bancarios: riesgo de fraude y de protección de datos.");
    if(RX.dir.test(txt)) add(1,"⚠️","Parece incluir una dirección","Si permite localizar a una persona o un domicilio, elimínala.");
    const persona=/ (alumn[oa]s?|paciente|nin[oa]|chaval[a]?|usuari[oa]|hij[oa]|menor) /.test(t);
    const concreto=/ \d{1,2} anos /.test(t)||/ \d( o)? (de )?(primaria|eso|bachillerato|infantil) /.test(t)||/ (ceip|ies|colegio|instituto|hospital|centro de salud|cra|cep) [a-z]/.test(t);
    const sensible=/ (tea|tdah|dislexia|autismo|sindrome|discapacidad|neae|nee|diagnostic[oa]|trastorno|enfermedad|ansiedad|depresion) /.test(t);
    const caso=(persona||sensible)&&concreto&&nombrePropio(txt);
    if(caso) add(1,"⚠️","Posible caso identificable (alumnado, pacientes o menores)","Parece combinar un nombre propio con edad, curso o centro. Anonimiza: sin nombres ni centro, edad en rangos y solo los detalles necesarios.");
    if(/\b(foto|fotos|imagen|imagenes|video|videos)\b/.test(t)&&/\b(alumn[oa]s?|nin[oa]s|menores|hij[oa]s?|clase)\b/.test(t)) add(1,"⚠️","Menciona fotos o vídeos de menores","Nunca se publican imágenes de menores en el foro.");
    const pi=hits(t,L.pi); if(pi.length) add(2,"⛔","Posible material protegido sin permiso: «"+pi.slice(0,3).join("», «")+"»","Comparte solo material propio, con licencia abierta o el enlace a la página oficial. Puedes citar fragmentos breves indicando la fuente (art. 32 de la Ley de Propiedad Intelectual).");
    const sa=hits(t,L.salud); if(sa.length) add(2,"⛔","Posible desinformación sanitaria o venta de medicamentos: «"+sa.slice(0,3).join("», «")+"»","No se permite recomendar dejar tratamientos, prometer curas ni vender fármacos. Aporta evidencia (guías, estudios) y recuerda que cada caso necesita valoración profesional.");
    const em=hits(t,L.empleo); if(em.length) add(2,"⛔","Requisito de empleo posiblemente discriminatorio o fraudulento: «"+em.slice(0,3).join("», «")+"»","Las ofertas no pueden pedir o excluir por edad, sexo, estado civil, origen o aspecto (Ley 15/2022), ni cobrar a quien se presenta. Describe la formación y las funciones del puesto.");
    const sp=hits(t,L.spam); const nurl=(txt.match(RX.url)||[]).length;
    if(sp.length||nurl>=3) add(1,"⚠️","Parece publicidad o spam"+(sp.length?": «"+sp[0]+"»":" ("+nurl+" enlaces)"),"La publicidad no solicitada no se permite. Si mencionas un recurso tuyo, que responda a la pregunta y di claramente que es tuyo.");
    const letras=txt.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g,""); const may=letras.replace(/[^A-ZÁÉÍÓÚÑ]/g,"").length;
    if(letras.length>25&&may/letras.length>0.6) add(1,"⚠️","Escrito casi todo en MAYÚSCULAS","En internet equivale a gritar. Mejor en minúsculas, destacando solo lo imprescindible.");
    if(/(!{3,}|\?{3,})/.test(txt)) add(0,"💡","Muchos signos de exclamación o interrogación","Un tono más sereno ayuda a que te respondan mejor.");

    return {nivel,items};
  }
  function revisar(original,opts){
    const {nivel,items}=analizar(original,opts);
    const out=items.map(i=>i.icon+" "+i.titulo+"\n   "+i.detalle);
    let cab;
    if(nivel===2) cab="⛔ Mejor NO publicarlo así. He encontrado problemas importantes:";
    else if(nivel===1) cab="⚠️ Revísalo antes de publicar. Hay puntos a mejorar:";
    else cab="✅ No he detectado problemas evidentes. Recuerda: respeto, sin datos personales y con fuentes si das datos.";
    return cab+(out.length?"\n\n"+out.join("\n\n"):"")+
      "\n\nℹ️ Es una revisión automática y orientativa: no detecta todo (ironía, contexto…) y puede equivocarse. La decisión final la toma el equipo de moderación.";
  }

  return {NORMAS, LEYES, TEMAS, revisar, analizar};
})();
