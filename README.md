# Saber y Hacer · Foro colaborativo de especialistas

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
- **Contacto:** el formulario envía los mensajes con [FormSubmit](https://formsubmit.co) al correo de `config.js`. La primera vez llega un email de activación. Si el envío falla, se abre el programa de correo como alternativa.

## Archivos

```
index.html          La web (HTML, CSS y JavaScript)
config.js           ⚙️ Configuración: Supabase y correo de contacto (lo único que hay que editar)
bot-inclusion.js    ♿ Biblioteca y respuestas del Asesor de Inclusión (DUA, adaptaciones, TDAH, TEA, emociones…)
logo.svg            Logotipo (también es el icono de la pestaña)
og-image.png        Imagen que aparece al compartir el enlace en WhatsApp, redes, etc.
news.json           Noticias (se regenera solo cada día)
noticias.py         Script que descarga y clasifica las noticias (solo librería estándar de Python)
supabase.sql        Base de datos del foro compartido (tablas, seguridad RLS y moderación)
.github/workflows/noticias.yml   Tarea diaria que actualiza news.json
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

Contenido y código © Saber y Hacer. Las noticias enlazan a sus medios de origen, que conservan todos sus derechos.
