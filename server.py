#!/usr/bin/env python3
"""
Servidor del Foro Colaborativo:
- Sirve los archivos estáticos (index.html) de este directorio.
- Endpoint /api/news: fetch de RSS en vivo, clasificación por sector y JSON.
Las noticias se recargan automaticamente (con cache de 30 min) sin tocar la web.
"""
import os
import re
import json
import time
import html
import socket
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

BASE = os.path.dirname(os.path.abspath(__file__))
PORT = int(os.environ.get("PORT", "8080"))
CACHE_TTL = 30 * 60  # segundos (30 min)

# Feeds RSS reales y accesibles (verificados). Cada uno se asocia a una fuente.
FEEDS = [
    ("20minutos", "https://www.20minutos.es/rss"),
    ("20minutos Salud", "https://www.20minutos.es/rss/salud"),
    ("20minutos Ciencia", "https://www.20minutos.es/rss/ciencia"),
    ("20minutos Actualidad", "https://www.20minutos.es/rss/actualidad"),
]

# Clasificación por sector con palabras clave (en español).
SECTOR_KEYWORDS = {
    "Educación": [
        "educación", "colegio", "escuela", "docente", "profesor", "profesora", "alumno",
        "alumna", "aula", "universidad", "formación profesional", "fp", "enseñanza",
        "estudiante", "instituto", "formación", "maestros", "maestra", "ratio",
        "bachillerato", "infantil", "docencia", "centro docente", "opositor",
        "conservatorio", "logopedia", "educación física", "aprendizaje",
    ],
    "Salud": [
        "salud", "sanidad", "médico", "medicina", "enfermera", "enfermero", "hospital",
        "paciente", "enfermedad", "sistema nacional de salud", "vacuna", "vacunación",
        "atención primaria", "urgencia", "medicamento", "sanitario", "salud pública",
        "neurología", "oncología", "salud mental", "próstata", "ictus", "infarto",
    ],
    "Inclusión": [
        "inclusión", "discapacidad", "dependencia", "accesibilidad", "accesible",
        "once", "orientación", "apoyo educativo", "nese", "terapeuta", "adaptación",
        "igualdad", "vida independiente", "asistencia personal", "braille",
        "dependencia", "autismo", "tdah", "discapacidad visual", "discapacidad física",
        "mediación", "asesor", "correlación", "grado de dependencia",
    ],
    "Nutrición": [
        "nutrición", "nutricionista", "dieta", "alimentación", "obesidad", "diabetes",
        "dieta mediterránea", "alimentos", "sobrepeso", "alimentación escolar",
        "comedor", "alergia", "intolerancia", "calorías", "glucosa", "semaglutida",
        "ozempic", "leche", "cultivo", "gastrónomo", "médico nutricionista",
    ],
}

_cache = {"ts": 0, "data": None}

# Cabeceras de seguridad aplicadas a TODAS las respuestas
SECURITY_HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "X-XSS-Protection": "1; mode=block",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    # CSP: permite solo recursos propios; bloquea scripts/estilos/conexiones externas.
    # 'unsafe-inline' se permite porque la web usa <script> y <style> inline.
    "Content-Security-Policy": (
        "default-src 'self'; "
        "script-src 'self' 'unsafe-inline'; "
        "style-src 'self' 'unsafe-inline'; "
        "img-src 'self' data:; "
        "connect-src 'self'; "
        "font-src 'self' data:; "
        "object-src 'none'; "
        "base-uri 'self'; "
        "frame-ancestors 'self'"
    ),
}

# Solo se sirven estos archivos estáticos (evita exponer archivos internos como server.py)
ALLOWED_STATIC = {"/", "/index.html", "/logo.svg", "/favicon.ico"}


def strip_cdata(s):
    if s is None:
        return ""
    s = s.strip()
    if s.startswith("<![CDATA["):
        s = s[9:]
    if s.endswith("]]>"):
        s = s[:-3]
    return html.unescape(s).strip()


def parse_feed(name, xml_bytes):
    try:
        root = ET.fromstring(xml_bytes)
    except ET.ParseError:
        return []
    items = []
    for item in root.iter("item"):
        title = strip_cdata(item.findtext("title"))
        desc = strip_cdata(item.findtext("description"))
        link = strip_cdata(item.findtext("link"))
        pub = strip_cdata(item.findtext("pubDate"))
        cat = strip_cdata(item.findtext("category"))
        if not title or not link:
            continue
        date_str = ""
        try:
            dt = parsedate_to_datetime(pub)
            date_str = dt.strftime("%d/%m/%Y")
        except Exception:
            date_str = pub
        items.append({
            "title": title,
            "summary": re.sub(r"\s+", " ", desc)[:300],
            "url": link,
            "source": name,
            "date": date_str,
            "_cat": cat,
        })
    return items


def classify(title, summary):
    # Evitar falsos positivos muy comunes
    t = title.lower().replace("colegios electorales", "").replace("colegio electoral", "")
    s = summary.lower()
    text = t + " " + s
    best, best_score = "Otro", 0
    for sector, words in SECTOR_KEYWORDS.items():
        # Mayor peso al título (más informativo), menor a la descripción
        score = 3 * sum(t.count(w) for w in words) + sum(s.count(w) for w in words)
        if score > best_score:
            best, best_score = sector, score
    # Requerir una señal mínima para no clasificar por un simple tirón de palabra suelta
    return best if best_score >= 2 else "Otro"


def fetch_news():
    all_items = []
    for name, url in FEEDS:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (ForoColaborativo)"})
            with urllib.request.urlopen(req, timeout=10) as r:
                xml_bytes = r.read()
            all_items.extend(parse_feed(name, xml_bytes))
        except Exception as e:
            print(f"[feed error] {name}: {e}")
    # Deduplicar por URL
    seen, unique = set(), []
    for it in all_items:
        if it["url"] in seen:
            continue
        seen.add(it["url"])
        sector = classify(it["title"], it["summary"])
        unique.append({
            "id": "a" + str(abs(hash(it["url"])))[:10],
            "sector": sector,
            "title": it["title"],
            "summary": it["summary"] or it["title"],
            "source": it["source"],
            "date": it["date"],
            "url": it["url"],
        })
    unique.sort(key=lambda x: x.get("date", ""), reverse=True)
    return unique


def get_news():
    now = time.time()
    if _cache["data"] and (now - _cache["ts"]) < CACHE_TTL:
        return _cache["data"]
    data = fetch_news()
    _cache["ts"] = now
    _cache["data"] = data
    return data


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=BASE, **kw)

    def log_message(self, fmt, *args):
        pass  # silencio en logs

    def end_headers(self):
        # Aplicar cabeceras de seguridad a toda respuesta
        for k, v in SECURITY_HEADERS.items():
            self.send_header(k, v)
        super().end_headers()

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/news":
            data = get_news()
            body = json.dumps({
                "updated": time.strftime("%d/%m/%Y %H:%M"),
                "count": len(data),
                "news": data,
            }, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        # Restringir archivos estáticos a la lista permitida (evita listar dir / exponer server.py)
        if path not in ALLOWED_STATIC:
            self.send_error(403, "Forbidden")
            return
        # Servir index.html para / y favicon para /favicon.ico
        if path == "/":
            self.path = "/index.html"
        super().do_GET()


def find_free_port(start, end):
    for p in range(start, end):
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        try:
            s.bind(("0.0.0.0", p))
            s.close()
            return p
        except OSError:
            continue
    return start


if __name__ == "__main__":
    port = PORT
    # Evitar chocar con un servidor ya en uso
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
        s.bind(("0.0.0.0", port))
        s.close()
    except OSError:
        port = find_free_port(PORT + 1, PORT + 50)
    print(f"Servidor Foro Colaborativo en http://0.0.0.0:{port}")
    ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
