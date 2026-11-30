#!/usr/bin/env python3
"""
Servidor opcional de Compartir para crear (para Docker, Railway o pruebas en tu ordenador).

La web NO necesita este servidor: funciona como sitio estático (Render Static
Site o GitHub Pages) porque las noticias se guardan en news.json, que GitHub
Actions regenera cada día (ver .github/workflows/noticias.yml).

Si lo usas, además:
- Sirve los archivos públicos de la web (lista cerrada, nunca server.py).
- /api/news: noticias recién descargadas de los RSS (caché de 30 minutos).
- Añade cabeceras de seguridad (CSP, nosniff...).

Uso:  python3 server.py   (lee el puerto de la variable PORT; por defecto 8080)
"""
import json
import os
import socket
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

import noticias

BASE = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get("PORT", "8080"))
CACHE_TTL = 30 * 60  # segundos

_cache = {"ts": 0, "payload": None}
_lock = threading.Lock()

SECURITY_HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "SAMEORIGIN",
    # CSP: recursos propios + Supabase (foro compartido) + FormSubmit (contacto).
    # 'unsafe-inline' es necesario porque la web usa <script> y <style> en línea.
    "Content-Security-Policy": (
        "default-src 'self'; "
        "script-src 'self' 'unsafe-inline'; "
        "style-src 'self' 'unsafe-inline'; "
        "img-src 'self' data:; "
        "connect-src 'self' https://*.supabase.co https://formsubmit.co; "
        "font-src 'self' data:; "
        "object-src 'none'; "
        "base-uri 'self'; "
        "form-action 'self' https://formsubmit.co mailto:; "
        "frame-ancestors 'self'"
    ),
}

# Solo se sirven estos archivos (evita exponer server.py, Dockerfile, etc.)
ALLOWED_STATIC = {
    "/", "/index.html", "/logo.svg", "/favicon.ico", "/config.js", "/bot-inclusion.js", "/bot-moderacion.js", "/bot-usuarios.js", "/bot-empleo.js", "/bot-marketing.js",
    "/bot-coordinador.js", "/fuentes.json", "/news.json", "/og-image.png", "/robots.txt",
}


def get_news_payload():
    """Noticias en vivo (con caché). Si los RSS fallan, usa news.json."""
    with _lock:
        if _cache["payload"] and time.time() - _cache["ts"] < CACHE_TTL:
            return _cache["payload"]
        payload = None
        try:
            items = noticias.fetch_news()
            if items:
                payload = noticias.build_payload(items)
        except Exception:
            payload = None
        if payload is None:
            try:
                with open(os.path.join(BASE, "news.json"), encoding="utf-8") as f:
                    payload = json.load(f)
            except Exception:
                payload = {"updated": "", "count": 0, "news": []}
        _cache.update(ts=time.time(), payload=payload)
        return payload


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=BASE, **kw)

    def log_message(self, fmt, *args):
        pass

    def end_headers(self):
        for k, v in SECURITY_HEADERS.items():
            self.send_header(k, v)
        super().end_headers()

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/news":
            body = json.dumps(get_news_payload(), ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if path not in ALLOWED_STATIC:
            self.send_error(404, "Not Found")
            return
        if path == "/":
            self.path = "/index.html"
        elif path == "/favicon.ico":
            self.path = "/logo.svg"
        super().do_GET()

    def do_HEAD(self):
        path = self.path.split("?")[0]
        if path == "/api/news":
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.end_headers()
            return
        if path not in ALLOWED_STATIC:
            self.send_error(404, "Not Found")
            return
        if path == "/":
            self.path = "/index.html"
        elif path == "/favicon.ico":
            self.path = "/logo.svg"
        super().do_HEAD()


def free_port(start):
    for p in range(start, start + 50):
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            s.bind(("0.0.0.0", p))
            return p
        except OSError:
            continue
        finally:
            s.close()
    return start


if __name__ == "__main__":
    port = free_port(PORT)
    print(f"Compartir para crear en http://0.0.0.0:{port}")
    ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
