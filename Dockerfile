# Grupo 1: la imagen base asignada por el curso es Ubuntu.
# Se fija Ubuntu 24.04 LTS para una construcción reproducible.
FROM ubuntu:24.04

# Evita preguntas interactivas durante la instalación de paquetes.
ENV DEBIAN_FRONTEND=noninteractive

# Instala Git, curl, un editor de texto y el compilador.
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       git \
       curl \
       nano \
       build-essential \
       ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Crea una cuenta normal, sin privilegios de administrador.
RUN useradd --create-home --shell /bin/bash appuser

# Todo lo que ejecute el contenedor se ejecutará como appuser, no como root.
USER appuser
WORKDIR /home/appuser

# Mantiene el contenedor activo y escribe una línea periódica en stdout
# para que el comando 'docker logs' muestre evidencia observable.
CMD ["bash", "-lc", "while true; do echo \"$(date -Iseconds) - Grupo 1: contenedor activo como $(whoami)\"; sleep 30; done"]
