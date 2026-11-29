# Imagen oficial ligera de Python
FROM python:3.11-slim

# Evitar caché de pip y escribir logs en la salida estandar
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PORT=8080

WORKDIR /app

# Copiar los archivos de la web y del servidor
COPY index.html logo.svg server.py requirements.txt ./

# Exponer el puerto que usa el servidor
EXPOSE 8080

# Iniciar el servidor (server.py lee PORT del entorno, default 8080)
CMD ["python3", "server.py"]
