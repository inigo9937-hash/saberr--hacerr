# Compartir para crear · Foro colaborativo de especialistas

Foro multidisciplinar para profesionales de **Educación, Salud, Inclusión y Nutrición**, donde el conocimiento (*qué dice la evidencia*) y la práctica (*qué ha funcionado en el aula, la consulta o el comedor*) colaboran para resolver problemas reales.

🌐 **Web:** https://saberr-hacerr.onrender.com/

## Qué incluye

| Sección | Qué hace |
|---|---|
| 🗣️ **Foro** | Problemas y respuestas etiquetadas como *Conocimiento* o *Práctica*, con estados Abierto / En curso / Resuelto. |
| 💼 **Ofertas de empleo** | Ofertas reales del sector, con aviso legal (RD 1796/2010). |
| 📰 **Noticias** | Noticias de los últimos 30 días clasificadas por sector. **Se actualizan solas cada día.** |
| 🏢 **Departamentos** | Bots asistentes que orientan sobre cada área de la web. |
| 💡 **Sugerencias** | Propuestas de mejora con votos y estados. |
| ✉️ **Contacto** | Formulario que **envía el mensaje por email** al equipo. |
| ♿ **Accesibilidad** | Tamaño de texto, lectura fácil, alto contraste, sin animaciones y lectura en voz alta. |

## Cómo funciona (sin servidor)

La web es un **sitio estático**: se puede alojar gratis en Render (Static Site) o en GitHub Pages.

- **Noticias automáticas:** `noticias.py` lee fuentes RSS de referencia (El País, Magisterio, Educación 3.0, Redacción Médica, EFE Salud, Infosalus, Plena inclusión, COCEMFE, PREDIF, Fundación Adecco, SEDCA…), las clasifica por sector y guarda `news.json`. El workflow `.github/workflows/noticias.yml` lo ejecuta **cada día** y guarda el resultado en el repositorio.
- **Foro compartido (opcional):** si en `config.js` se ponen los datos de un proyecto gratuito de [Supabase](https://supabase.com), el foro pasa a ser **común para todo el mundo**, con cuentas (email y contraseña), denuncias y panel de moderación. La base de datos se crea con `supabase.sql`. Si `config.js` está vacío, la web funciona en **modo local**: cada persona ve solo lo que publica en su navegador.
- **Asesor de Inclusión entrenado:** el bot del departamento de Inclusión responde con pautas prácticas y recomienda documentos de una biblioteca de 41 referencias (DUA, adaptaciones curriculares, TDAH, TEA, dislexia, discapacidad, altas capacidades, desarrollo socioemocional). Para ampliarlo basta con editar `bot-inclusion.js`.
- **Moderador entrenado:** explica las normas del foro y la normativa española y europea (LSSI, Reglamento de Servicios Digitales, Código Penal, protección de datos, propiedad intelectual, igualdad en el empleo) con ejemplos de lo que no está permitido, guía para denunciar y reclamar, y **revisa un texto antes de publicarlo** (escribiendo «Revisa:» seguido del texto). Se amplía editando `bot-moderacion.js`.
- **Asistente de Atención al Usuario entrenado:** guías paso a paso de todas las funciones (perfil, publicar, responder, buscar, ofertas, accesibilidad, privacidad, problemas técnicos), consejos para hacer buenas preguntas, lista de problemas sin respuesta y escalado a una persona del equipo. Se amplía editando `bot-usuarios.js`.
- **Director de Empleo entrenado:** orientación laboral (perfil, itinerario y tutorización según la Ley 3/2023), las 5 fases del Itinerario Personalizado de Inserción, CV, carta, entrevistas STAR, búsqueda activa, IA en la orientación, coaching y objetivos SMART, colectivos vulnerables, empleo con apoyo (RD 870/2007) y 5 dinámicas para talleres. Revisa presentaciones profesionales («Revisa mi presentación: …») y objetivos SMART («Revisa mi objetivo: …»). Se amplía editando `bot-empleo.js`.
- **Leo el Difusor (Marketing y Difusión) entrenado:** comunicación, difusión y transferencia de conocimiento, plan de comunicación en 5 preguntas, audiencias, objetivos, canales y métricas, redes sociales y académicas, acceso abierto, prensa, boletines (LSSI art. 21), marketing cultural (7+7), marca, medio rural, comunicación accesible, derechos de imagen y requisitos de los proyectos europeos. Revisa publicaciones para redes («Revisa mi post: …»). Se amplía editando `bot-marketing.js`.
- **🧭 Coordinador de Bots:** una sola puerta para todas las dudas. Puntúa cada pregunta con los temas de todos los bots y responde con la respuesta del especialista, con un botón para seguir con él; si a un bot le preguntan algo que lleva otro, le sugiere el adecuado y le pasa la pregunta. Mantiene los mismos datos comunes en todos (teléfonos de ayuda, contacto, web), ofrece una «Comprobación de coherencia» y añade una nota cuando una respuesta cita una ley que ha cambiado en el BOE. Archivo: `bot-coordinador.js`.
- **Revisión trimestral de fuentes:** `fuentes.py` revisa cada 3 meses (1 de enero, abril, julio y octubre) las fuentes de los 5 bots entrenados: consulta la API de datos abiertos del BOE para ver si las leyes citadas se han modificado o derogado, comprueba los enlaces y busca publicaciones recientes en español (OpenAlex y Crossref). Guarda `fuentes.json` (los bots lo muestran con el botón «🆕 Novedades») e `informe_fuentes.md`, y abre un aviso (Issue) en GitHub para que el equipo decida qué incorporar. Las respuestas de los bots nunca se cambian solas. El workflow es `.github/workflows/fuentes.yml` y también se puede lanzar a mano desde la pestaña Actions.
- **Normas y términos de uso:** página accesible desde el pie de la web (y desde los formularios) con las normas, la moderación, las sanciones, cómo denunciar y reclamar, y la información de privacidad. Si se añaden `TITULAR`, `NIF` y `DOMICILIO` en `config.js`, aparecen automáticamente.
- **Revisión antes de publicar:** al publicar un problema, una respuesta, una oferta o una sugerencia, la web avisa si detecta insultos, datos personales, casos identificables, spam, desinformación sanitaria o requisitos de empleo discriminatorios. Quien escribe decide si lo edita o lo publica igualmente.
- **Contacto:** el formulario envía los mensajes con [FormSubmit](https://formsubmit.co) al correo de `config.js`. La primera vez llega un email de activación. Si el envío falla, se abre el programa de correo como alternativa.

## Archivos

```
index.html          La web (HTML, CSS y JavaScript)
config.js           ⚙️ Configuración: Supabase y correo de contacto (lo único que hay que editar)
bot-inclusion.js    ♿ Biblioteca y respuestas del Asesor de Inclusión (DUA, adaptaciones, TDAH, TEA, emociones…)
bot-moderacion.js   🛡️ Normas del foro, normativa (LSSI, DSA, Código Penal…) y revisión de textos del Moderador
bot-usuarios.js     🤝 Guías paso a paso del Asistente de Atención al Usuario
bot-empleo.js       💼 Orientación laboral y búsqueda de empleo del Director de Empleo
bot-marketing.js    📣 Comunicación, difusión y transferencia de Leo el Difusor
bot-coordinador.js  🧭 Coordinador: derivación entre bots, coherencia y estado de las fuentes
fuentes.py          Revisión trimestral de fuentes (BOE, enlaces, publicaciones; solo librería estándar)
fuentes.json        Resultado de la última revisión de fuentes (se regenera cada 3 meses)
informe_fuentes.md  Informe legible de la última revisión para el equipo
logo.svg            Logotipo (también es el icono de la pestaña)
og-image.png        Imagen que aparece al compartir el enlace en WhatsApp, redes, etc.
news.json           Noticias (se regenera solo cada día)
noticias.py         Script que descarga y clasifica las noticias (solo librería estándar de Python)
supabase.sql        Base de datos del foro compartido (tablas, seguridad RLS y moderación)
.github/workflows/noticias.yml   Tarea diaria que actualiza news.json
.github/workflows/fuentes.yml    Tarea trimestral que revisa las fuentes de los bots
server.py           Servidor opcional (Docker/Railway/pruebas): web + /api/news en vivo
Dockerfile, docker-compose.yml, Procfile, render.yaml   Opciones de despliegue
```

## Seguridad del foro compartido

- Todas las tablas tienen **Row Level Security**: cualquiera puede leer lo público, pero solo las personas registradas publican, y cada una solo puede editar o borrar lo suyo.
- El autor de cada publicación lo fija la base de datos: **nadie puede publicar en nombre de otra persona**.
- Nadie puede hacerse moderador/a desde la web; se asigna desde el panel de Supabase.
- Antispam: límite de 15 publicaciones por hora y persona, longitudes máximas y campo trampa en el formulario de contacto.
- La clave de `config.js` es la clave **pública** (publishable / anon). No subas nunca la clave *secret* ni la *service_role*.

## Probar en tu ordenador

```bash
python3 noticias.py      # actualiza news.json
python3 server.py        # abre http://localhost:8080
```

## Licencia

Contenido y código © Compartir para crear. Las noticias enlazan a sus medios de origen, que conservan todos sus derechos.
