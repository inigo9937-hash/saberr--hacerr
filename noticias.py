#!/usr/bin/env python3
"""
Noticias de Saber y Hacer.

Descarga feeds RSS de medios y entidades de Educación, Salud, Inclusión y Nutrición,
clasifica cada noticia por sector y genera una lista ordenada por fecha.

Se usa de dos formas:
  1) python3 noticias.py            -> escribe news.json (lo ejecuta GitHub Actions cada día)
  2) import noticias (desde server.py) -> sirve /api/news en vivo si usas el servidor Python

Solo usa la librería estándar de Python.
"""
import hashlib
import html
import json
import re
import sys
import time
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from email.utils import parsedate_to_datetime

# (nombre visible, url, sector por defecto o None si es un medio generalista)
FEEDS = [
    # Educación
    ("El País · Educación", "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/educacion/portada", "Educación"),
    ("Magisterio", "https://www.magisnet.com/feed/", "Educación"),
    ("Educación 3.0", "https://www.educaciontrespuntocero.com/feed/", "Educación"),
    # Salud
    ("20minutos · Salud", "https://www.20minutos.es/rss/salud", "Salud"),
    ("Redacción Médica", "https://www.redaccionmedica.com/rss", "Salud"),
    ("ConSalud", "https://www.consalud.es/rss", "Salud"),
    ("EFE Salud", "https://www.efesalud.com/feed/", "Salud"),
    ("Infosalus", "https://www.infosalus.com/rss/rss.aspx", "Salud"),
    # Inclusión
    ("Plena inclusión", "https://www.plenainclusion.org/feed/", "Inclusión"),
    ("COCEMFE", "https://www.cocemfe.es/feed/", "Inclusión"),
    ("PREDIF", "https://www.predif.org/feed/", "Inclusión"),
    ("Fundación Adecco", "https://fundacionadecco.org/feed/", "Inclusión"),
    # Nutrición
    ("SEDCA · Nutrición", "https://www.nutricion.org/feed/", "Nutrición"),
    # Generalistas: solo entran si el texto encaja claramente en un sector
    ("El País · Sociedad", "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/sociedad/portada", None),
    ("elDiario.es · Sociedad", "https://www.eldiario.es/rss/sociedad/", None),
    ("20minutos · Ciencia", "https://www.20minutos.es/rss/ciencia", None),
]

SECTOR_KEYWORDS = {
    "Educación": [
        "educación", "educativo", "educativa", "colegio", "escuela", "docente", "profesorado", "profesor",
        "profesora", "alumno", "alumna", "alumnado", "aula", "universidad", "formación profesional",
        "enseñanza", "estudiante", "instituto de secundaria", "secundaria", "maestro", "maestra", "ratio", "bachillerato",
        "infantil", "docencia", "selectividad", "currículo", "oposiciones docentes",
        "educación física", "aprendizaje", "lectura", "acoso escolar", "informe pisa",
    ],
    "Salud": [
        "salud", "sanidad", "sanitario", "sanitaria", "médico", "médica", "medicina", "enfermera",
        "enfermero", "enfermería", "hospital", "paciente", "enfermedad", "vacuna", "vacunación",
        "atención primaria", "urgencias", "medicamento", "fármaco", "salud pública", "salud mental",
        "cáncer", "oncología", "ictus", "infarto", "gripe", "virus", "epidemia", "ensayo clínico",
        "actividad física", "sedentarismo", "ejercicio físico",
    ],
    "Inclusión": [
        "inclusión", "inclusivo", "inclusiva", "discapacidad", "dependencia", "accesibilidad",
        "accesible", "fundación once", "apoyo educativo", "necesidades educativas", "igualdad de oportunidades",
        "vida independiente", "asistencia personal", "braille", "lengua de signos", "autismo",
        "tea", "tdah", "discapacidad intelectual", "salud mental comunitaria", "exclusión social",
        "pobreza", "migrantes", "refugiados", "sinhogarismo", "cermi", "lectura fácil",
    ],
    "Nutrición": [
        "nutrición", "nutricional", "nutricionista", "dietista", "dieta", "alimentación", "alimentos",
        "alimentario", "obesidad", "sobrepeso", "diabetes", "dieta mediterránea", "comedor escolar",
        "alergia alimentaria", "intolerancia", "celiaquía", "calorías", "azúcar", "ultraprocesados",
        "semaglutida", "ozempic", "vitamina", "proteína", "microbiota",
    ],
}

MAX_AGE_DAYS = 30        # noticias de los últimos 30 días
MAX_PER_SECTOR = 30      # para que ningún sector acapare la lista
MAX_PER_SOURCE = 8       # para que ninguna fuente acapare un sector
TIMEOUT = 12


def _clean(text):
    if not text:
        return ""
    text = html.unescape(text)
    text = re.sub(r"<[^>]+>", " ", text)          # quitar etiquetas HTML de las descripciones
    return re.sub(r"\s+", " ", text).strip()


def _parse_date(raw):
    try:
        dt = parsedate_to_datetime(raw)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt
    except Exception:
        pass
    try:  # formato Atom/ISO
        return datetime.fromisoformat(raw.replace("Z", "+00:00"))
    except Exception:
        return None


def parse_feed(name, xml_bytes, hint):
    try:
        root = ET.fromstring(xml_bytes)
    except ET.ParseError:
        return []
    items = []
    for item in root.iter("item"):
        title = _clean(item.findtext("title"))
        link = (item.findtext("link") or "").strip()
        if not title or not link.startswith(("http://", "https://")):
            continue
        dt = _parse_date((item.findtext("pubDate") or "").strip())
        items.append({
            "title": title,
            "summary": _clean(item.findtext("description"))[:300],
            "url": link,
            "source": name,
            "dt": dt,
            "hint": hint,
        })
    return items


def classify(title, summary, hint):
    t, s = " " + title.lower() + " ", " " + summary.lower() + " "
    best, best_score = None, 0
    for sector, words in SECTOR_KEYWORDS.items():
        score = 0
        for w in words:
            pat = r"(?<![\wáéíóúñü])" + re.escape(w) + r"(?![\wáéíóúñü])"
            score += 3 * len(re.findall(pat, t)) + len(re.findall(pat, s))
        if score > best_score:
            best, best_score = sector, score
    if hint:
        # En fuentes especializadas, el sector de la fuente manda salvo señal clara de otro sector
        return best if (best and best != hint and best_score >= 4) else hint
    return best if best_score >= 3 else None   # generalistas: solo si encaja con claridad


def fetch_news(verbose=False):
    raw = []
    for name, url, hint in FEEDS:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (SaberYHacer news bot)"})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as r:
                got = parse_feed(name, r.read(), hint)
            raw.extend(got)
            if verbose:
                print(f"[ok] {name}: {len(got)}")
        except Exception as e:
            if verbose:
                print(f"[error] {name}: {e}")
    limit = datetime.now(timezone.utc) - timedelta(days=MAX_AGE_DAYS)
    seen, out, per_sector, per_source = set(), [], {}, {}
    raw.sort(key=lambda x: x["dt"] or datetime(1970, 1, 1, tzinfo=timezone.utc), reverse=True)
    for it in raw:
        key = it["url"].split("?")[0]
        if key in seen or (it["dt"] and it["dt"] < limit):
            continue
        sector = classify(it["title"], it["summary"], it["hint"])
        if not sector or per_sector.get(sector, 0) >= MAX_PER_SECTOR:
            continue
        src_key = (it["source"], sector)
        if per_source.get(src_key, 0) >= MAX_PER_SOURCE:
            continue
        per_source[src_key] = per_source.get(src_key, 0) + 1
        seen.add(key)
        per_sector[sector] = per_sector.get(sector, 0) + 1
        dt = it["dt"]
        out.append({
            "id": "n" + hashlib.sha1(key.encode("utf-8")).hexdigest()[:10],
            "sector": sector,
            "title": it["title"],
            "summary": it["summary"] or it["title"],
            "source": it["source"],
            "iso": dt.astimezone(timezone.utc).isoformat() if dt else "",
            "date": dt.strftime("%d/%m/%Y") if dt else "",
            "url": it["url"],
        })
    return out


def build_payload(news):
    try:
        from zoneinfo import ZoneInfo
        now = datetime.now(ZoneInfo("Europe/Madrid"))
    except Exception:  # sin base de datos de zonas horarias: hora peninsular aproximada
        now = datetime.now(timezone(timedelta(hours=1)))
    return {"updated": now.strftime("%d/%m/%Y %H:%M"), "count": len(news), "news": news}


if __name__ == "__main__":
    news = fetch_news(verbose=True)
    if not news:
        print("No se ha obtenido ninguna noticia; no se sobrescribe news.json")
        sys.exit(0)
    out = sys.argv[1] if len(sys.argv) > 1 else "news.json"
    with open(out, "w", encoding="utf-8") as f:
        json.dump(build_payload(news), f, ensure_ascii=False, indent=1)
    by = {}
    for n in news:
        by[n["sector"]] = by.get(n["sector"], 0) + 1
    print(f"{len(news)} noticias guardadas en {out}: {by}")
