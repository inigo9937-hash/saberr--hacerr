# Saber y Hacer — Foro Colaborativo

Foro colaborativo multidisciplinar para especialistas de **Educación, Salud, Inclusión y Nutrición**, con:
- **Foro** de problemas y respuestas (etiquetadas como *Conocimiento* o *Práctica*).
- **Sección de ofertas de empleo** con controles de ofertas reales y lícitas.
- **Noticias semanales automáticas** (fetch de RSS en vivo, clasificación por sector).
- Marca **«Saber y Hacer»**, logotipo y **capa de seguridad** (CSP, cabeceras, sanitización de enlaces).

---

## Estructura del proyecto

```
foro-colaborativo/
├── index.html        # Web (HTML/CSS/JS)
├── logo.svg          # Logótipo
├── server.py         # Servidor Python: archivos estáticos + API /api/news
├── requirements.txt  # (sin dependencias de terceros, solo stdlib)
├── Dockerfile        # Imagen Docker
├── docker-compose.yml# Lanzar con Docker
├── render.yaml       # Despliegue en Render
├── Procfile          # Despliegue en Railway
└── README.md         # Estas instrucciones
```

**Requisitos:** Python 3.8+ (el servidor usa solo la librería estándar, no hay dependencias que instalar).

---

## Opción 1 — Desplegar en Render (recomendado para empezar rápido)

1. **Sube el código a un repositorio de Git** (GitHub, GitLab, etc.). El archivo `render.yaml` ya está incluido, Render lo detectará.
2. En [render.com](https://render.com), crea una nueva **Web Service** conectando tu repositorio.
3. Render leerá `render.yaml` automáticamente. Confirmar:
   - **Start command:** `python3 server.py`
   - **Build command:** vacío (sin dependencias).
4. Render asignará una URL `https://saber-y-hacer.onrender.com` con **HTTPS automático**.
5. **Listo.** La web estará en línea, segura y con HTTPS sin configurar nada más.

> Nota: el plan `free` tiene reinicios periódicos y puede tardar unos segundos en responder. Si necesitas disponibilidad 100%, sube a plan `starter` o usar un VPS.

---

## Opción 2 — Desplegar en Railway

1. **Sube el código a un repositorio de Git.**
2. En [railway.com](https://railway.com), crea un nuevo proyecto y conecta el repositorio.
3. Railway detectará Python y usará el **Procfile** (`web: python3 server.py`).
4. Espera a que termine la deployment. Railway dará una URL `https://saber-y-hacer.up.railway.app` con **HTTPS**.
5. **Listo.**

> Si Railway no detecta Python, sube manualmente un `Procfile` con `web: python3 server.py`.

---

## Opción 3 — Desplegar en un VPS (más control, más económico a largo plazo)

### A) Con Docker (recomendado)
1. En el VPS, instalado **Docker**:
   ```bash
   sudo apt update && sudo apt install -y docker.io docker-compose-plugin
   ```
2. Copia este directorio al VPS y lanza:
   ```bash
   docker compose up -d --build
   ```
3. La web queda en `http://tu_ip:8080`.

### B) Directo con Python + systemd
1. Instala Python 3 y copia los archivos a `/opt/saber-y-hacer`.
2. Crea un servicio systemd `/etc/systemd/system/saber-y-hacer.service`:
   ```ini
   [Unit]
   Description=Saber y Hacer web
   After=network.target

   [Service]
   WorkingDirectory=/opt/saber-y-hacer
   ExecStart=/usr/bin/python3 server.py
   Restart=always
   Environment=PORT=8080

   [Install]
   WantedBy=multi-user.target
   ```
3. Activar:
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable --now saber-y-hacer
   ```

### C) HTTPS con Nginx + Certbot (obligatorio en producción)
1. Instala Nginx y Certbot, y crea un reverse proxy:
   ```nginx
   server {
       listen 80;
       server_name tu_dominio.com;
       location / {
           proxy_pass http://127.0.0.1:8080;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```
2. Obtén el certificado:
   ```bash
   sudo certbot --nginx -d tu_dominio.com
   ```
3. Ahora tu web está en `https://tu_dominio.com` con **HTTPS encriptado**.

---

## Sobre la seguridad (ya implementada)

El servidor ya aplica, en **todas** las respuestas:
- **Content-Security-Policy** (solo carga recursos propios, bloquea scripts/estilos/conexiones externas).
- **X-Content-Type-Options: nosniff**, **X-XSS-Protection**, **Referrer-Policy**, **Cross-Origin-Resource-Policy**.
- Solo sirve archivos permitidos (`index.html`, `logo.svg`) — el código del servidor no es accesible.
- Las URL externas de las noticias se **sanimizan** (solo `http`/`https`).

Para producción, **HTTPS** (automático en Render/Railway, o con Nginx+Certbot en VPS) encripta la conexión y es lo que hace que el antivirus no interfiera.

---

## Cómo funcionan las noticias automáticas

`server.py` fetchea feeds RSS reales (20minutos general, salud, ciencia, actualidad), los parsea, los **clasifica por sector** (Educación/Salud/Inclusión/Nutrición) y sirve un JSON en `/api/news`. La web lo consume al abrir la pestaña de noticias, con cache de 30 min. Para añadir o cambiar fuentes, editas la lista `FEEDS` y el clasificador `SECTOR_KEYWORDS` en `server.py`.

---

## Local para probar (sin desplegar)

```bash
cd foro-colaborativo
python3 server.py
# Abrir http://localhost:8080
```
