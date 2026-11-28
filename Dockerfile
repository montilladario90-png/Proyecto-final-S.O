# Imagen base asignada al Grupo 1: Ubuntu.
# Se fija una versión LTS para que la construcción sea reproducible.
FROM ubuntu:24.04

# Evitar preguntas interactivas durante la instalación de paquetes.
ENV DEBIAN_FRONTEND=noninteractive

# Instalar herramientas solicitadas: Git, curl, editor y compilador.
RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       git \
       curl \
       nano \
       build-essential \
       ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Crear un usuario sin privilegios de administrador.
RUN useradd --create-home --shell /bin/bash appuser

# Usar el usuario normal dentro del contenedor.
USER appuser
WORKDIR /home/appuser

# Mantener el contenedor disponible para las pruebas de docker exec.
CMD ["sleep", "infinity"]
