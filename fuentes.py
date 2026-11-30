#!/usr/bin/env python3
"""
Saber y Hacer · Revisión trimestral de las fuentes de conocimiento de los bots
=============================================================================
La ejecuta GitHub Actions cada 3 meses (.github/workflows/fuentes.yml) y
también se puede lanzar a mano:   python3 fuentes.py fuentes.json informe_fuentes.md

Qué hace, para cada bot entrenado (inclusión, moderación, usuarios, empleo,
marketing):
  1. Comprueba que siguen funcionando todos los enlaces que cita.
  2. Consulta en la API de datos abiertos del BOE si alguna ley citada se ha
     modificado o derogado desde la revisión anterior.
  3. Busca publicaciones recientes en español (OpenAlex y, si falla, Crossref)
     sobre los temas del bot y propone hasta 6 «novedades».
El resultado se guarda en fuentes.json, que la web lee para que el
Coordinador y cada bot muestren el estado y las novedades. También genera
informe_fuentes.md, que el workflow publica como «Issue» en GitHub para que
el equipo revise a mano lo que haya que cambiar.

No modifica las respuestas de los bots: los cambios de contenido los decide
siempre una persona. Solo usa la biblioteca estándar de Python.
"""
import concurrent.futures
import datetime as dt
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request

HOY = dt.date.today()
VENTANA_DIAS = 120          # buscar publicaciones de los últimos ~4 meses
MAX_NOVEDADES = 6
UA = "SaberYHacer-RevisionFuentes/1.0 (+https://saberr-hacerr.onrender.com; mailto:weblaguntza@gmail.com)"
MAILTO = os.environ.get("CONTACT_EMAIL", "weblaguntza@gmail.com")
OPENALEX_KEY = os.environ.get("OPENALEX_KEY", "").strip()

AREAS = {
    "inclusion": {
        "nombre": "♿ Inclusión y accesibilidad", "bot": "Asesor de Inclusión", "archivo": "bot-inclusion.js",
        "consultas": ["educación inclusiva", "inclusión educativa discapacidad", "diseño universal para el aprendizaje",
                      "trastorno del espectro autista escuela", "TDAH intervención educativa"],
    },
    "moderacion": {
        "nombre": "🛡️ Moderación y normativa", "bot": "Moderador", "archivo": "bot-moderacion.js",
        "consultas": ["moderación de contenidos", "Reglamento de Servicios Digitales", "discurso de odio", "redes sociales menores",
                      "libertad de expresión internet", "protección de datos menores"],
    },
    "usuarios": {
        "nombre": "🤝 Atención al usuario y comunidad", "bot": "Asistente", "archivo": "bot-usuarios.js",
        "consultas": ["comunidades virtuales de práctica", "comunidades de práctica docentes",
                      "accesibilidad web", "foros online aprendizaje", "brecha digital"],
    },
    "empleo": {
        "nombre": "💼 Orientación laboral y empleo", "bot": "Director de Empleo", "archivo": "bot-empleo.js",
        "consultas": ["orientación laboral", "inserción sociolaboral", "empleo con apoyo discapacidad", "inserción laboral discapacidad", "orientación profesional", "búsqueda de empleo",
                      "empleabilidad jóvenes"],
    },
    "marketing": {
        "nombre": "📣 Comunicación y difusión", "bot": "Leo el Difusor", "archivo": "bot-marketing.js",
        "consultas": ["divulgación científica", "transferencia de conocimiento universidad", "comunicación científica redes sociales",
                      "marketing cultural", "comunicación institucional redes sociales"],
    },
}

AGOTADO = {"openalex": False}
STOP = set("para como con sin por los las del una unos unas que sobre entre desde hacia segun este esta estos estas".split())


def norm(s):
    s = unicodedata.normalize("NFD", str(s or "").lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ]+", " ", s).strip()


def get(url, accept="application/json", timeout=25, method="GET", reintentos=2):
    req = urllib.request.Request(url, method=method, headers={"User-Agent": UA, "Accept": accept})
    for intento in range(reintentos + 1):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.status, r.read(400000)
        except urllib.error.HTTPError as e:
            espera = e.headers.get("Retry-After") if e.headers else None
            espera = int(espera) if espera and espera.isdigit() else 3 * (intento + 1)
            if e.code in (429, 500, 502, 503, 504) and intento < reintentos and espera <= 20:
                time.sleep(espera)
                continue
            raise


def get_json(url):
    st, body = get(url)
    return json.loads(body.decode("utf-8", "replace"))


# ---------------------------------------------------------------- 1. Enlaces
URL_RX = re.compile(r"https?://[^\s\"'<>()\\]+")


def urls_de(path):
    try:
        txt = open(path, encoding="utf-8").read()
    except OSError:
        return []
    out = []
    for u in URL_RX.findall(txt):
        u = u.rstrip(".,;:»")
        if any(x in u for x in ("localhost", "127.0.0.1", "example", "ejemplo", "x.eus")):
            continue
        if u not in out:
            out.append(u)
    return out


def comprobar(url):
    try:
        st, _ = get(url, accept="text/html,application/pdf,*/*", timeout=25)
        return url, "ok", st
    except urllib.error.HTTPError as e:
        if e.code in (401, 403, 405, 406, 429, 503):
            return url, "bloquea", e.code      # el servidor rechaza robots: revisar a mano
        return url, "rota", e.code
    except Exception as e:  # DNS, timeout, SSL…
        return url, "rota", type(e).__name__


# ---------------------------------------------------------------- 2. BOE
def leyes_boe(ids, previas):
    out = {}
    for bid in sorted(ids):
        try:
            d = get_json("https://www.boe.es/datosabiertos/api/legislacion-consolidada/id/%s/metadatos" % bid)["data"][0]
        except Exception:
            continue  # sentencias u otros documentos que no son legislación consolidada
        fa = d.get("fecha_actualizacion", "")[:8]
        prev = (previas.get(bid) or {}).get("actualizada", "")
        f = dt.date(int(fa[:4]), int(fa[4:6]), int(fa[6:8])) if len(fa) == 8 else None
        out[bid] = {
            "titulo": d.get("titulo", ""),
            "actualizada": f.isoformat() if f else "",
            "derogada": d.get("estatus_derogacion") == "S" or d.get("vigencia_agotada") == "S",
            "cambio": bool(prev and f and f.isoformat() != prev) or bool(not prev and f and (HOY - f).days <= VENTANA_DIAS),
            "url": d.get("url_html_consolidada") or "https://www.boe.es/buscar/act.php?id=" + bid,
        }
    return out


# ---------------------------------------------------------------- 3. Novedades
def relevante(titulo, consulta):
    nt = " " + norm(titulo) + " "
    claves = [w for w in norm(consulta).split() if len(w) > 3 and w not in STOP]
    # todas las palabras clave de la consulta deben estar en el título
    return all((" " + w[:6]) in nt for w in claves)


def en_espanol(titulo):
    """Crossref no filtra por idioma: se exige que el título tenga palabras típicas del español."""
    if re.search(r"ção|ções|ã|õ", titulo or "", re.I):   # portugués
        return False
    t = " " + norm(titulo) + " "
    return sum(t.count(" %s " % w) for w in ("de", "la", "el", "en", "y", "los", "las", "del", "para", "con", "una")) >= 2


def doi_antiguo(doi):
    m = re.search(r"(19|20)\d{2}", doi or "")
    return bool(m and int(m.group(0)) < HOY.year - 2 and int(m.group(0)) > 1950)


def openalex(consulta, desde):
    # solo Ciencias Sociales (2) y Ciencias de la Salud (4): evita «difusión» en física, etc.
    filtro = "from_publication_date:%s,language:es,type:article,primary_topic.domain.id:2|4" % desde
    q = urllib.parse.urlencode({"search": consulta, "filter": filtro, "per_page": 15,
                                "select": "doi,display_name,publication_date,primary_location,authorships,open_access"})
    if OPENALEX_KEY:
        q += "&api_key=" + urllib.parse.quote(OPENALEX_KEY)
    else:
        q += "&mailto=" + urllib.parse.quote(MAILTO)
    out = []
    for w in get_json("https://api.openalex.org/works?" + q).get("results", []):
        src = ((w.get("primary_location") or {}).get("source") or {}).get("display_name") or ""
        out.append({
            "titulo": (w.get("display_name") or "").strip(),
            "autores": ", ".join(a["author"]["display_name"] for a in (w.get("authorships") or [])[:3]),
            "fecha": w.get("publication_date") or "",
            "revista": src,
            "url": w.get("doi") or ((w.get("primary_location") or {}).get("landing_page_url") or ""),
            "abierto": bool((w.get("open_access") or {}).get("is_oa")),
            "origen": "OpenAlex",
        })
    return out


def crossref(consulta, desde):
    q = urllib.parse.urlencode({"query.bibliographic": consulta, "rows": 15, "mailto": MAILTO,
                                "filter": "from-pub-date:%s,type:journal-article" % desde,
                                "select": "DOI,title,published,container-title,author"})
    out = []
    for w in get_json("https://api.crossref.org/works?" + q)["message"].get("items", []):
        if not en_espanol((w.get("title") or [""])[0]):
            continue
        p = (w.get("published") or {}).get("date-parts", [[None]])[0]
        fecha = "-".join("%02d" % x if i else str(x) for i, x in enumerate(p) if x) if p and p[0] else ""
        out.append({
            "titulo": ((w.get("title") or [""])[0]).strip(),
            "autores": ", ".join(" ".join(filter(None, [a.get("given"), a.get("family")])) for a in (w.get("author") or [])[:3]),
            "fecha": fecha,
            "revista": (w.get("container-title") or [""])[0],
            "url": "https://doi.org/" + w["DOI"],
            "abierto": None,
            "origen": "Crossref",
        })
    return out


def novedades(area, previas):
    desde = (HOY - dt.timedelta(days=VENTANA_DIAS)).isoformat()
    vistos, cand, errores = set(), [], []
    ya = {n.get("url") for n in previas}
    for c in area["consultas"]:
        lista = []
        for fn in (openalex, crossref):
            if fn is openalex and AGOTADO["openalex"]:
                continue
            try:
                lista = [x for x in fn(c, desde) if x["titulo"] and en_espanol(x["titulo"]) and relevante(x["titulo"], c)]
                if lista:
                    break
            except Exception as e:
                if fn is openalex and getattr(e, "code", 0) == 429:
                    AGOTADO["openalex"] = True   # cupo diario gratuito agotado: seguimos con Crossref
                errores.append("%s: %s" % (fn.__name__, getattr(e, "code", "") or type(e).__name__))
            time.sleep(0.3)
        for x in lista[:3]:
            k = norm(x["titulo"])[:80]
            if k in vistos or doi_antiguo(x["url"]) or len(x["titulo"]) < 15:
                continue
            vistos.add(k)
            x["tema"] = c
            x["nueva"] = x["url"] not in ya
            cand.append(x)
    # alterna temas para que haya variedad; primero las de acceso abierto
    cand.sort(key=lambda x: (x["abierto"] is not True, x["fecha"] < desde))
    return cand[:MAX_NOVEDADES], sorted(set(errores))


# ---------------------------------------------------------------- Principal
def main():
    salida = sys.argv[1] if len(sys.argv) > 1 else "fuentes.json"
    informe = sys.argv[2] if len(sys.argv) > 2 else "informe_fuentes.md"
    try:
        prev = json.load(open(salida, encoding="utf-8"))
    except Exception:
        prev = {}

    # Enlaces de cada bot (y recursos de los departamentos en index.html)
    por_area = {k: urls_de(a["archivo"]) for k, a in AREAS.items()}
    otros = [u for u in urls_de("index.html") if "boe.es" in u or "sepe" in u or "lanbide" in u
             or "europa.eu" in u or "sepie" in u or "arasaac" in u or "aepd" in u]
    todas = sorted({u for l in por_area.values() for u in l} | set(otros))
    estado = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as ex:
        for u, st, code in ex.map(comprobar, todas):
            estado[u] = (st, code)

    # Leyes del BOE citadas
    ids = set()
    for a in AREAS.values():
        try:
            ids |= set(re.findall(r"BOE-A-\d{4}-\d+", open(a["archivo"], encoding="utf-8").read()))
        except OSError:
            pass
    leyes = leyes_boe(ids, prev.get("leyes", {}))

    areas = {}
    for k, a in AREAS.items():
        texto = ""
        try:
            texto = open(a["archivo"], encoding="utf-8").read()
        except OSError:
            pass
        mis_leyes = sorted(set(re.findall(r"BOE-A-\d{4}-\d+", texto)))
        nov, err = novedades(a, ((prev.get("areas") or {}).get(k) or {}).get("novedades", []))
        areas[k] = {
            "nombre": a["nombre"], "bot": a["bot"], "archivo": a["archivo"],
            "enlaces_total": len(por_area[k]),
            "enlaces_rotos": [{"url": u, "codigo": str(estado[u][1])} for u in por_area[k] if estado[u][0] == "rota"],
            "enlaces_bloquean": [u for u in por_area[k] if estado[u][0] == "bloquea"],
            "leyes": mis_leyes,
            "leyes_cambiadas": [b for b in mis_leyes if b in leyes and (leyes[b]["cambio"] or leyes[b]["derogada"])],
            "novedades": nov,
            "errores_busqueda": err,
        }

    proxima = HOY.replace(day=1)
    m = ((proxima.month - 1) // 3 + 1) * 3 + 1
    proxima = dt.date(proxima.year + (m > 12), (m - 1) % 12 + 1, 1)
    datos = {
        "revision": HOY.isoformat(),
        "proxima_revision": proxima.isoformat(),
        "ventana_dias": VENTANA_DIAS,
        "areas": areas,
        "leyes": leyes,
        "otros_enlaces_rotos": [u for u in otros if estado.get(u, ("ok",))[0] == "rota" and not any(u in l for l in por_area.values())],
    }
    with open(salida, "w", encoding="utf-8") as f:
        json.dump(datos, f, ensure_ascii=False, indent=1)

    # Informe legible para el Issue de GitHub
    L = ["# 🧭 Revisión trimestral de fuentes · %s" % HOY.strftime("%d/%m/%Y"), "",
         "Informe automático del Coordinador de bots. **Las respuestas de los bots no se han cambiado**: "
         "revisa los puntos marcados con ⚠️ y, si hace falta, actualiza el archivo del bot correspondiente.", "",
         "Próxima revisión: **%s**" % proxima.strftime("%d/%m/%Y"), ""]
    for k, a in areas.items():
        L.append("## %s (%s · `%s`)" % (a["nombre"], a["bot"], a["archivo"]))
        L.append("- Enlaces comprobados: %d · rotos: %d · bloquean robots (revisar a mano): %d"
                 % (a["enlaces_total"], len(a["enlaces_rotos"]), len(a["enlaces_bloquean"])))
        for r in a["enlaces_rotos"]:
            L.append("  - ⚠️ Enlace roto (%s): %s" % (r["codigo"], r["url"]))
        for b in a["leyes_cambiadas"]:
            l = leyes[b]
            L.append("- ⚠️ %s: %s (última actualización en el BOE: %s) → %s"
                     % ("DEROGADA" if l["derogada"] else "Ley modificada", l["titulo"], l["actualizada"], l["url"]))
        if a["novedades"]:
            L.append("- 📚 Publicaciones recientes propuestas (revisar antes de incorporarlas al bot):")
            for n in a["novedades"]:
                L.append("  - %s%s — %s (%s). *%s*. %s" % ("🆕 " if n.get("nueva") else "", n["titulo"], n["autores"] or "s. a.",
                                                         n["fecha"][:4], n["revista"] or n["origen"], n["url"]))
        else:
            L.append("- 📚 No se han encontrado publicaciones recientes relevantes.")
        if a["errores_busqueda"]:
            L.append("- ℹ️ Avisos de búsqueda: " + "; ".join(a["errores_busqueda"]))
        L.append("")
    if datos["otros_enlaces_rotos"]:
        L.append("## Otros enlaces de la web")
        for u in datos["otros_enlaces_rotos"]:
            L.append("- ⚠️ %s" % u)
        L.append("")
    L.append("---\nPara incorporar novedades a un bot, pásale el material al asistente o edita su archivo `bot-*.js`.")
    with open(informe, "w", encoding="utf-8") as f:
        f.write("\n".join(L) + "\n")

    tot_rotos = sum(len(a["enlaces_rotos"]) for a in areas.values())
    tot_nov = sum(len(a["novedades"]) for a in areas.values())
    print("Revisión %s: %d enlaces, %d rotos, %d leyes, %d con cambios, %d novedades"
          % (HOY, len(todas), tot_rotos, len(leyes), sum(1 for l in leyes.values() if l["cambio"] or l["derogada"]), tot_nov))


if __name__ == "__main__":
    main()
