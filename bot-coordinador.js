/* =====================================================================
   Compartir para crear · 🧭 Coordinador de Bots
   ---------------------------------------------------------------------
   Coordina el trabajo de todos los bots de la web:
   1. DERIVA: averigua qué bot sabe más de cada pregunta (puntúa los temas
      de todas las bases de conocimiento) y responde con la respuesta del
      especialista, con un botón para seguir hablando con él.
   2. COHERENCIA: guarda una sola versión de los datos comunes (teléfonos
      de ayuda, contacto, web) y revisa que los bots no se contradigan.
      Añade notas cuando una respuesta cita una ley que ha cambiado.
   3. FUENTES: muestra la revisión trimestral (fuentes.json, que genera
      fuentes.py cada 3 meses con GitHub Actions): leyes del BOE, enlaces
      y publicaciones recientes de cada área.
   Usa funciones de index.html (normTxt, kwScore, crisisReply, botReply,
   DEPARTMENTS, esc, CONTACT_EMAIL) cuando se le llama, no al cargar.
   ===================================================================== */
window.SYH_COORDINADOR = (function () {
  "use strict";

  /* ---------- 1. Datos comunes: una sola versión para todos los bots ---------- */
  const COMUN = {
    web: "https://saberr-hacerr.onrender.com",
    host: "saberr-hacerr.onrender.com",
    lineas: [
      { n: "112", d: "Emergencias (peligro inmediato)" },
      { n: "024", d: "Atención a la conducta suicida (gratuita, confidencial, 24 h)" },
      { n: "900 20 20 10", d: "Fundación ANAR · niñas, niños y adolescentes (gratuito, 24 h)" },
      { n: "016", d: "Violencia de género (no deja rastro en la factura)" }
    ],
    tono: "Cercano, claro y respetuoso; frases cortas; sin culpabilizar; con fuentes cuando se dan datos o leyes."
  };

  /* Bots con base de conocimiento propia (se entrenan y se revisan cada trimestre) */
  const AREAS = {
    inclusion:  { obj: "SYH_INCLUSION",  social: [] },
    moderacion: { obj: "SYH_MODERACION", social: [] },
    usuarios:   { obj: "SYH_USUARIOS",   social: ["comunidad", "saludo", "gracias"] },
    empleo:     { obj: "SYH_EMPLEO",     social: ["gracias", "saludo"] },
    marketing:  { obj: "SYH_MARKETING",  social: ["gracias", "saludo"] }
  };

  /* Palabras que orientan hacia cada departamento (además de sus temas) */
  const DEPT_KW = {
    moderacion: ["norma", "normas", "normativa", "ley", "leyes", "legal", "ilegal", "denunciar", "denuncia", "reportar", "moderar", "moderacion", "moderador", "insulto", "insultos", "odio", "acoso", "borrar un comentario", "comentario ofensivo", "delito", "derechos de autor", "revisa:", "revisar un texto", "revisar texto", "denunciar un contenido", "contenido inapropiado", "lssi", "lopdgdd", "rgpd", "codigo penal", "servicios digitales", "dsa"],
    usuarios: ["usar la web", "como funciona la web", "como uso", "mi perfil", "perfil", "registrarme", "no carga", "no funciona", "error", "boton", "pestaña", "foro", "publicar un problema", "responder un hilo", "contacto"],
    inclusion: ["inclusion", "inclusiva", "inclusivo", "discapacidad", "accesibilidad", "accesible", "dua", "tdah", "tea", "autismo", "dislexia", "adaptacion curricular", "necesidades educativas", "nee", "alumno con", "alumna con", "atencion a la diversidad", "aula", "ansiedad", "emociones", "adolescentes", "alumnado"],
    empleo: ["empleo", "trabajo", "trabajar", "buscar trabajo", "cv", "curriculum", "entrevista", "entrevista de trabajo", "orientacion laboral", "paro", "desempleo", "contrato", "lanbide", "sepe", "insercion laboral", "carta de presentacion", "estatuto de los trabajadores", "despido", "nomina", "laboral", "coaching", "oferta de empleo", "ofertas de empleo", "ofertas permitidas", "plan de accion"],
    marketing: ["difusion", "difundir", "marketing", "redes sociales", "instagram", "linkedin", "tiktok", "nota de prensa", "comunicacion", "comunicar", "post", "publicidad", "campaña", "visibilidad", "transferencia"],
    noticias: ["noticia", "noticias", "actualidad", "ultimas noticias", "novedades de la web", "titulares"],
    conocimiento: ["evidencia", "teoria", "practica", "conocimiento", "base cientifica", "estudios", "experiencia practica"],
    limpieza: ["limpiar", "limpieza", "borrar mis datos", "borrar datos", "cache", "cookies", "datos guardados", "reiniciar la web", "mantenimiento"],
    seguridad: ["seguridad", "contraseña", "contrasena", "hackeo", "hackear", "phishing", "suplantacion", "cuenta robada", "virus", "fraude", "proteger mi cuenta"],
    busqueda: ["buscar", "busca", "busqueda", "encontrar", "buscador", "donde esta", "localizar"],
    reputacion: ["reputacion", "puntos", "insignia", "insignias", "ranking", "reconocimiento", "medalla", "nivel"],
    analista: ["estadisticas", "estadistica", "cuantos usuarios", "cuantas publicaciones", "metricas", "datos de uso", "grafico", "analisis"],
    checklist: ["checklist", "lista de comprobacion", "como publicar bien", "antes de publicar", "publicar con calidad", "publicar una oferta", "etiquetar"]
  };

  /* Leyes que citan los bots → identificador del BOE (para avisar de cambios) */
  const LEYES = [
    { id: "BOE-A-2002-13758", n: "LSSI (Ley 34/2002)", rx: /\blssi\b|ley 34\/2002/ },
    { id: "BOE-A-1995-25444", n: "Código Penal", rx: /codigo penal/ },
    { id: "BOE-A-2018-16673", n: "LOPDGDD (Ley Orgánica 3/2018)", rx: /lopdgdd|lopd |organica 3\/2018|lo 3\/2018/ },
    { id: "BOE-A-1982-11196", n: "Ley Orgánica 1/1982 (honor, intimidad e imagen)", rx: /organica 1\/1982|lo 1\/1982/ },
    { id: "BOE-A-1996-8930",  n: "Ley de Propiedad Intelectual", rx: /propiedad intelectual|\blpi\b/ },
    { id: "BOE-A-2022-11589", n: "Ley 15/2022 (igualdad de trato)", rx: /ley 15\/2022|ley integral para la igualdad de trato/ },
    { id: "BOE-A-2021-9347",  n: "LOPIVI (Ley Orgánica 8/2021)", rx: /lopivi|organica 8\/2021|lo 8\/2021/ },
    { id: "BOE-A-2000-15060", n: "LISOS (RDL 5/2000)", rx: /\blisos\b|infracciones y sanciones en el orden social/ },
    { id: "BOE-A-2010-20151", n: "RD 1796/2010 (agencias de colocación)", rx: /1796\/2010|agencias de colocacion/ },
    { id: "BOE-A-2015-11430", n: "Estatuto de los Trabajadores", rx: /estatuto de los trabajadores/ },
    { id: "BOE-A-2023-5365",  n: "Ley 3/2023 de Empleo", rx: /ley 3\/2023|ley de empleo/ },
    { id: "BOE-A-2007-13588", n: "RD 870/2007 (empleo con apoyo)", rx: /870\/2007/ },
    { id: "BOE-A-2013-12632", n: "Ley General de Discapacidad (RDL 1/2013)", rx: /rdl 1\/2013|legislativo 1\/2013|ley general de (derechos de las personas con )?discapacidad|\blgd\b/ },
    { id: "BOE-A-2011-9617",  n: "Ley 14/2011 de la Ciencia", rx: /ley 14\/2011|ley de la ciencia/ }
  ];

  const FALLBACK_RX = /^(No tengo una respuesta concreta|No estoy seguro de haber entendido|No he encontrado eso|Entiendo tu consulta 👍 Como|Buena pregunta 😊 Como)/;
  const NOVEDADES_RX = /\b(novedades|publicaciones recientes|ultimas publicaciones|fuentes actualizadas|estado de las fuentes|revision de fuentes|revision trimestral|que hay de nuevo)\b/;

  /* ---------- utilidades ---------- */
  const N = (x) => normTxt(x);
  const dept = (id) => DEPARTMENTS.find((d) => d.id === id);
  const K = (id) => (AREAS[id] ? window[AREAS[id].obj] : null);
  const F = () => window.SYH_FUENTES || null;
  const fecha = (iso) => { if (!iso) return "—"; const p = String(iso).slice(0, 10).split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : iso; };
  const dias = (iso) => Math.round((Date.now() - new Date(iso).getTime()) / 864e5);
  const h = (s) => esc(String(s == null ? "" : s));
  const md = (s) => h(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/(https?:\/\/[^\s<)»"]+[^\s<)»".,;:])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  const boton = (id, txt) => `<button class="btn" style="margin:6px 6px 0 0;padding:6px 10px;font-size:.8rem" onclick="openDept('${id}')">${h(txt)}</button>`;

  /* ---------- 2. Derivación: ¿qué bot sabe más de esto? ---------- */
  function puntuar(text) {
    const t = N(text);
    const out = [];
    DEPARTMENTS.forEach((d) => {
      if (d.id === "coordinador") return;
      let s = 0, tema = null;
      const k = K(d.id);
      if (k && k.TEMAS) {
        k.TEMAS.forEach((x) => {
          if (AREAS[d.id].social.indexOf(x.id) >= 0) return;
          const v = kwScore(t, x.k);
          if (v > s) { s = v; tema = x; }
        });
      } else {
        (d.bot.keywords || []).forEach((it) => {
          if (it.k.some((w) => /^(gracias|ok|vale|perfecto)$/.test(w))) return;
          const v = kwScore(t, it.k);
          if (v > s) s = v;
        });
      }
      s += kwScore(t, DEPT_KW[d.id] || []);
      if (s > 0) out.push({ id: d.id, s: s, tema: tema });
    });
    return out.sort((a, b) => b.s - a.s);
  }

  /* Respuesta del bot especialista (exactamente la misma que daría en su chat) */
  function respuestaDe(id, text) {
    const d = dept(id), prev = currentDept;
    let r;
    try { currentDept = d; r = botReply(text); } finally { currentDept = prev; }
    if (!d.bot.html) r = armonizar(r, id);
    return { d: d, r: r, html: !!d.bot.html };
  }

  /* Comparte la conversación con el especialista para que pueda seguir */
  function compartirHistorial(id, text, r) {
    const d = dept(id);
    if (!chatHistory[id]) chatHistory[id] = [];
    if (chatHistory[id].length === 0) chatHistory[id].push({ role: "bot", text: d.bot.greeting });
    chatHistory[id].push({ role: "user", text: text });
    chatHistory[id].push({ role: "bot", text: r });
  }

  function derivarRespuesta(text) {
    const P = puntuar(text);
    if (!P.length) return null;
    const a = P[0], b = P[1];
    const R = respuestaDe(a.id, text);
    compartirHistorial(a.id, text, R.r);
    let html = `🧭 <b>Te responde ${h(R.d.bot.icon + " " + R.d.bot.name)}</b> <span style="color:var(--muted)">(${h(R.d.name)})</span>\n\n` +
      (R.html ? R.r : md(R.r)) +
      `\n\n<div>${boton(a.id, "Seguir con " + R.d.bot.name + " →")}`;
    if (b && b.s >= 2 && b.s >= a.s - 1) {
      const d2 = dept(b.id);
      html += boton(b.id, "También: " + d2.bot.icon + " " + d2.bot.name);
    }
    return html + "</div>";
  }

  /* En los demás bots: si la pregunta es claramente de otro, se sugiere */
  function derivar(text, actual, reply) {
    if (!text || /\b(112|024)\b/.test(reply || "") || NOVEDADES_RX.test(N(text)) || /compartir para crear|saber y hacer/.test(N(text))) return null;   // preguntas sobre la propia web: las responde cualquiera
    const da = dept(actual);
    if (da && (da.bot.quick || []).some((q) => N(q) === N(text))) return null;   // sus propios botones
    const P = puntuar(text);
    if (!P.length) return null;
    const mio = (P.find((x) => x.id === actual) || { s: 0 }).s;
    const otro = P.find((x) => x.id !== actual);
    if (!otro) return null;
    const flojo = FALLBACK_RX.test(String(reply || "").trim());
    if ((flojo && otro.s >= 2 && otro.s > mio) || (otro.s >= 3 && otro.s >= mio + 2)) {
      const d = dept(otro.id);
      return { id: d.id, name: d.name, bot: d.bot.name, icon: d.bot.icon, motivo: flojo ? "fuera" : "mejor" };
    }
    return null;
  }

  /* ---------- 3. Coherencia de las respuestas ---------- */
  const avisadas = new Set();
  function armonizar(reply, deptId) {
    const f = F();
    if (!f || !f.leyes || typeof reply !== "string") return reply;
    const t = N(reply);
    const notas = [];
    LEYES.forEach((l) => {
      const info = f.leyes[l.id];
      if (!info || !(info.cambio || info.derogada) || !l.rx.test(t)) return;
      const key = deptId + "|" + l.id;
      if (avisadas.has(key) || notas.length >= 2) return;
      avisadas.add(key);
      notas.push(info.derogada
        ? `⚠️ La ${l.n} figura como derogada o sin vigencia en el BOE: esta parte de la respuesta puede estar desactualizada. ${info.url}`
        : `La ${l.n} tiene una actualización reciente en el BOE (${fecha(info.actualizada)}). Consulta el texto consolidado vigente: ${info.url}`);
    });
    if (!notas.length) return reply;
    return reply + `\n\n📌 Nota del Coordinador (fuentes revisadas el ${fecha(f.revision)}):\n• ` + notas.join("\n• ");
  }

  function textosDe(id) {
    const out = [];
    const d = dept(id);
    if (d) {
      out.push(d.bot.greeting || "", d.bot.knowledge || "", d.funcion || "");
      (d.bot.keywords || []).forEach((x) => out.push(x.r || ""));
    }
    const k = K(id);
    if (k && k.TEMAS) k.TEMAS.forEach((x) => out.push(x.r || ""));
    return out;
  }

  function coherencia() {
    const L = [];
    const ok = (s) => L.push("✅ " + s), av = (s) => L.push("⚠️ " + s), inf = (s) => L.push("ℹ️ " + s);
    // a) Bases de conocimiento
    const cargadas = Object.keys(AREAS).filter((id) => K(id) && K(id).TEMAS);
    const det = cargadas.map((id) => dept(id).bot.name + " (" + K(id).TEMAS.length + " temas)").join(", ");
    (cargadas.length === Object.keys(AREAS).length ? ok : av)(`Bots entrenados con base de conocimiento: ${cargadas.length}/${Object.keys(AREAS).length} — ${det}.`);
    // b) Departamentos completos
    const incompletos = DEPARTMENTS.filter((d) => !(d.bot && d.bot.greeting && d.bot.quick && d.bot.quick.length));
    (incompletos.length ? av : ok)(`Departamentos activos: ${DEPARTMENTS.length}` + (incompletos.length ? ` (incompletos: ${incompletos.map((d) => d.name).join(", ")})` : ", todos con saludo y botones rápidos."));
    // c) Líneas de ayuda
    const cr = crisisReply(N("quiero morirme")) || "";
    const faltan = ["112", "024", "900 20 20 10"].filter((n) => cr.indexOf(n) < 0);
    (faltan.length ? av : ok)(faltan.length ? "La respuesta de crisis no incluye: " + faltan.join(", ") : "Protocolo de crisis igual en todos los bots: 112 · 024 · ANAR 900 20 20 10 (se comprueba antes de cada respuesta).");
    const todos = [];
    DEPARTMENTS.forEach((d) => textosDe(d.id).forEach((x) => todos.push({ id: d.id, x: String(x) })));
    const anarMal = todos.filter((o) => /ANAR/.test(o.x) && o.x.indexOf("900 20 20 10") < 0);
    (anarMal.length ? av : ok)(anarMal.length ? "Mencionan ANAR sin el teléfono correcto: " + [...new Set(anarMal.map((o) => dept(o.id).bot.name))].join(", ") : "Teléfono de ANAR coherente en todas las respuestas.");
    // d) Contacto y web
    const mails = new Set(), hosts = new Set();
    todos.forEach((o) => {
      (o.x.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[a-z]{2,}/g) || []).forEach((m) => mails.add(m.toLowerCase()));
      (o.x.match(/https?:\/\/[a-z0-9.-]*onrender\.com/gi) || []).forEach((u) => hosts.add(u.replace(/^https?:\/\//i, "").toLowerCase()));
    });
    const mailsRaros = [...mails].filter((m) => m !== String(CONTACT_EMAIL).toLowerCase() && !/^(tu|nombre|ejemplo)@/.test(m));
    (mailsRaros.length ? av : ok)(mailsRaros.length ? "Correos distintos del de contacto: " + mailsRaros.join(", ") : `Un único correo de contacto: ${CONTACT_EMAIL}.`);
    const hostsRaros = [...hosts].filter((x) => x !== COMUN.host);
    (hostsRaros.length ? av : ok)(hostsRaros.length ? "Direcciones de la web antiguas: " + hostsRaros.join(", ") : `Un único enlace oficial: ${COMUN.web}.`);
    // e) Lo que los bots dicen de sí mismos
    const nBots = DEPARTMENTS.length;
    const malCuenta = todos.filter((o) => { const m = o.x.match(/hay (\d+) bots/); return m && +m[1] !== nBots; });
    (malCuenta.length ? av : ok)(malCuenta.length ? `Algún bot dice un número de bots distinto de ${nBots}.` : `Todos los bots dan el mismo número de bots (${nBots}).`);
    // f) Leyes citadas
    const ids = new Set();
    Object.keys(AREAS).forEach((id) => { const k = K(id); if (k) (JSON.stringify(k).match(/BOE-A-\d{4}-\d+/g) || []).forEach((x) => ids.add(x)); });
    const conocidas = new Set(LEYES.map((l) => l.id));
    const sinRegistro = [...ids].filter((x) => !conocidas.has(x) && x !== "BOE-A-2023-17869");
    (sinRegistro.length ? inf : ok)(sinRegistro.length ? "Leyes citadas que el Coordinador aún no vigila: " + sinRegistro.join(", ") : `${ids.size} referencias del BOE citadas; todas en el registro de leyes vigiladas.`);
    // g) Prueba de derivación: cada tema debe llegar a su bot
    let tot = 0, bien = 0; const fallos = [];
    Object.keys(AREAS).forEach((id) => {
      const k = K(id); if (!k || !k.TEMAS) return;
      k.TEMAS.forEach((x) => {
        if (AREAS[id].social.indexOf(x.id) >= 0 || !x.k || !x.k.length) return;
        tot++;
        const P = puntuar(x.titulo + " " + x.k[0]);
        if (P[0] && P[0].id === id) bien++; else fallos.push(x.titulo);
      });
    });
    const pct = tot ? Math.round((bien / tot) * 100) : 0;
    (pct >= 90 ? ok : av)(`Prueba de derivación: ${bien} de ${tot} temas llegan al bot que los lleva (${pct} %).` + (fallos.length && fallos.length <= 6 ? " A revisar: " + fallos.join("; ") + "." : ""));
    // h) Fuentes
    const f = F();
    if (!f) av("Todavía no se ha cargado la revisión de fuentes (fuentes.json).");
    else {
      const d = dias(f.revision);
      (d > 100 ? av : ok)(`Última revisión de fuentes: ${fecha(f.revision)} (hace ${d} días). Próxima: ${fecha(f.proxima_revision)}.`);
      const rotos = Object.values(f.areas || {}).reduce((a, x) => a + (x.enlaces_rotos || []).length, 0);
      (rotos ? av : ok)(rotos ? `${rotos} enlace(s) de los bots no responden; están en el informe para el equipo.` : "Todos los enlaces que citan los bots funcionan.");
      const cambiadas = Object.values(f.leyes || {}).filter((l) => l.cambio || l.derogada).length;
      (cambiadas ? inf : ok)(cambiadas ? `${cambiadas} ley(es) con cambios recientes en el BOE: los bots añaden una nota al citarlas.` : "Ninguna ley citada ha cambiado desde la última revisión.");
    }
    return "✅ **Comprobación de coherencia entre bots**\n\n" + L.join("\n") +
      "\n\nCriterios comunes: " + COMUN.tono;
  }

  /* ---------- 4. Fuentes y novedades ---------- */
  function lineaPub(n) {
    return "• " + n.titulo + " — " + (n.autores || "s. a.") + " (" + String(n.fecha || "").slice(0, 4) + "). " +
      (n.revista ? n.revista + ". " : "") + (n.abierto ? "🔓 Acceso abierto. " : "") + (n.url || "");
  }

  function novedadesArea(id) {
    const f = F();
    const d = dept(id);
    if (!f || !f.areas || !f.areas[id]) {
      return "🆕 Todavía no hay una revisión de fuentes para " + (d ? d.name : "esta área") + ". El Coordinador la hace cada 3 meses (enero, abril, julio y octubre).";
    }
    const a = f.areas[id];
    let r = `🆕 **Novedades · ${a.nombre}**\nRevisión del ${fecha(f.revision)} · próxima: ${fecha(f.proxima_revision)}\n\n`;
    if (a.novedades && a.novedades.length) {
      r += "📚 Publicaciones recientes en español (propuestas automáticamente; el equipo las revisa antes de incorporarlas a mis respuestas):\n" +
        a.novedades.map(lineaPub).join("\n") + "\n\n";
    } else r += "📚 No se han encontrado publicaciones recientes relevantes en esta revisión.\n\n";
    if (a.leyes && a.leyes.length) {
      const cam = (a.leyes_cambiadas || []).map((x) => f.leyes[x]).filter(Boolean);
      r += "⚖️ Leyes que cito: " + a.leyes.length + ". " +
        (cam.length ? "Con cambios recientes en el BOE:\n" + cam.map((l) => "• " + l.titulo.split(",")[0] + " (" + fecha(l.actualizada) + ")" + (l.derogada ? " ⚠️ derogada" : "") + " → " + l.url).join("\n")
          : "Ninguna ha cambiado desde la revisión anterior.") + "\n\n";
    }
    r += "🔗 Enlaces comprobados: " + (a.enlaces_total || 0) + ". " +
      ((a.enlaces_rotos || []).length ? (a.enlaces_rotos.length + " no responden y están avisados al equipo.") : "Todos funcionan.");
    return r;
  }

  function novedadesPara(id, text) {
    if (!AREAS[id] || !NOVEDADES_RX.test(N(text))) return null;
    return novedadesArea(id);
  }

  function estadoFuentes() {
    const f = F();
    if (!f) return "🗂️ Todavía no hay una revisión de fuentes disponible. Se genera cada 3 meses (1 de enero, abril, julio y octubre) con GitHub Actions.";
    let html = `🗂️ <b>Estado de las fuentes de los bots</b>\nÚltima revisión: <b>${fecha(f.revision)}</b> · próxima: <b>${fecha(f.proxima_revision)}</b>\n\n`;
    Object.keys(f.areas || {}).forEach((id) => {
      const a = f.areas[id], d = dept(id);
      if (!d) return;
      const rotos = (a.enlaces_rotos || []).length, cam = (a.leyes_cambiadas || []).length, nov = (a.novedades || []).length;
      html += `<b>${h(a.nombre)}</b> · ${h(a.bot)}\n` +
        `   🔗 ${a.enlaces_total || 0} enlaces ${rotos ? "· ⚠️ " + rotos + " rotos" : "· ✅ todos funcionan"}` +
        ` · ⚖️ ${(a.leyes || []).length} leyes${cam ? " (" + cam + " con cambios)" : ""}` +
        ` · 📚 ${nov} novedades\n`;
    });
    html += `\nQué reviso cada 3 meses:\n• Leyes: consulto la API de datos abiertos del BOE para ver si se han modificado o derogado.\n• Enlaces: compruebo que siguen funcionando.\n• Publicaciones: busco artículos recientes en español (OpenAlex y Crossref) sobre los temas de cada bot.\n\nNo cambio solo las respuestas: preparo un informe y una persona del equipo decide qué incorporar.\n\nVer las novedades de un área:`;
    html += "\n<div>" + Object.keys(f.areas || {}).map((id) => `<button class="btn" style="margin:6px 6px 0 0;padding:6px 10px;font-size:.8rem" onclick="quickChat('Novedades de ${id}')">${h(f.areas[id].nombre)}</button>`).join("") + "</div>";
    return html;
  }

  /* ---------- 5. Respuestas del propio Coordinador ---------- */
  function listaBots() {
    return "📋 <b>Los bots de Compartir para crear</b> (pulsa para abrir):\n<div>" +
      DEPARTMENTS.filter((d) => d.id !== "coordinador").map((d) => boton(d.id, d.icon + " " + d.name)).join("") + "</div>";
  }

  function responder(text) {
    const t = N(text);
    const cr = crisisReply(t);
    if (cr) return md(cr);
    if (/^ (hola|buenas|buenos dias|buenas tardes|hey|kaixo|que tal) $/.test(t) || (/\b(hola|buenas|kaixo)\b/.test(t) && t.length < 25)) {
      return "¡Hola! 🧭 Cuéntame tu duda con tus palabras y la pasaré al bot que mejor la conoce. También puedes pedirme el «estado de las fuentes» o «comprobar coherencia».";
    }
    if (/^ (gracias|muchas gracias|ok|vale|perfecto|genial|eskerrik asko) $/.test(t)) return "¡De nada! 🧭 Aquí estoy para lo que necesites.";
    if (/\b(coherencia|diagnostico|comprobar los bots|revisar los bots)\b/.test(t)) return md(coherencia());
    if (/\b(estado de las fuentes|fuentes|revision de fuentes|revision trimestral|ultima revision|actualizacion de fuentes)\b/.test(t) && !/novedades de/.test(t)) return estadoFuentes();
    if (NOVEDADES_RX.test(t) || /^ novedades/.test(t)) {
      const area = Object.keys(AREAS).find((id) => t.indexOf(" " + id + " ") >= 0 || t.indexOf(N(dept(id).name).trim()) >= 0);
      if (area) return md(novedadesArea(area)) + "\n<div>" + boton(area, "Abrir " + dept(area).bot.name + " →") + "</div>";
      return estadoFuentes();
    }
    if (/\b(telefono|telefonos|lineas de ayuda|ayuda urgente|emergencia|emergencias)\b/.test(t)) {
      return "📞 <b>Teléfonos de ayuda</b> (los mismos en todos los bots):\n" + COMUN.lineas.map((l) => "• <b>" + l.n + "</b> — " + h(l.d)).join("\n") +
        "\n\nSi hay peligro inmediato, llama al 112. Para dudas sobre la web: " + h(CONTACT_EMAIL) + ".";
    }
    if (/\b(como trabajais|como trabajan|trabajo cooperativo|trabajais juntos|trabajan juntos|que haces|como funcionas|para que sirves)\b/.test(t)) {
      return md("🤝 **Cómo trabajamos juntos los bots**\n\n" +
        "1. **Una sola puerta**: si no sabes a quién preguntar, me escribes a mí. Puntúo tu pregunta con los temas de todos los bots y te contesta el especialista, con su misma respuesta.\n" +
        "2. **Derivación entre bots**: si preguntas a un bot algo que lleva otro, te lo indica con un botón para abrirlo. La conversación pasa con la pregunta, para que no tengas que repetirla.\n" +
        "3. **Mismos datos para todos**: teléfonos de ayuda (112, 024, ANAR 900 20 20 10), correo de contacto (" + CONTACT_EMAIL + "), enlace de la web y normas del foro.\n" +
        "4. **Seguridad primero**: ante cualquier señal de riesgo, todos los bots dan el mismo protocolo de crisis antes que nada.\n" +
        "5. **Revisión cada 3 meses**: compruebo leyes del BOE, enlaces y publicaciones nuevas de cada área. Si una respuesta cita una ley que ha cambiado, añado una nota.\n" +
        "6. **Personas al mando**: preparo un informe para el equipo; yo no cambio respuestas por mi cuenta.");
    }
    if (/\b(que bots hay|lista de bots|departamentos|todos los bots)\b/.test(t)) return listaBots();
    const m = t.match(/(?:que bot|quien) me (?:ayuda|puede ayudar|responde)(?: con| en| sobre)?(.*)$/);
    const pregunta = m ? m[1].trim() : text;
    if (m && pregunta.length < 3) {
      return "Escríbeme tu pregunta tal cual la harías (por ejemplo «¿cómo preparo una entrevista de trabajo?», «tengo un alumno con TDAH» o «¿puedo borrar un comentario ofensivo?») y te contesta el bot que la lleva.";
    }
    const der = derivarRespuesta(pregunta);
    if (der) return der;
    return "No tengo claro qué bot lleva esto 🤔. Escríbelo con otras palabras o elige directamente:\n" + listaBots().replace(/^📋 <b>[^<]+<\/b>[^\n]*\n/, "");
  }

  return { COMUN, AREAS, LEYES, puntuar, derivar, armonizar, coherencia, novedadesPara, novedadesArea, estadoFuentes, responder };
})();
