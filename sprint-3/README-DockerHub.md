# Grupo 1 · Entorno de Sistemas Operativos

Imagen pública del Proyecto Final de Sistemas Operativos 750001C — Universidad del Valle.

## Imagen y etiqueta

- Imagen base: Ubuntu 24.04 LTS.
- Etiqueta publicada: `DOCKERHUB_USUARIO/grupo1-so:1.0`.
- Herramientas: Git, curl, nano y build-essential (compilador).
- Usuario predeterminado: `appuser`, cuenta normal sin privilegios de administrador.
- Proceso principal: registra periódicamente la actividad del contenedor en la salida estándar.

> Reemplazar `DOCKERHUB_USUARIO` por el nombre público de la cuenta Docker Hub antes de publicar esta descripción.

## Descargar

```bash
docker pull DOCKERHUB_USUARIO/grupo1-so:1.0
```

## Ejecutar y comprobar

```bash
docker run -d --name grupo1-prueba DOCKERHUB_USUARIO/grupo1-so:1.0
docker ps
docker exec grupo1-prueba whoami
docker exec grupo1-prueba git --version
docker exec grupo1-prueba curl --version
docker exec grupo1-prueba gcc --version
docker logs --tail 5 grupo1-prueba
docker inspect grupo1-prueba
docker stop grupo1-prueba
docker rm grupo1-prueba
```

El comando `whoami` debe devolver `appuser`, no `root`.

## Construir desde el repositorio

```bash
docker build -t grupo1-so:1.0 -f Dockerfile .
```

## Propósito académico

La imagen demuestra el uso de una imagen base Ubuntu, la instalación de herramientas de desarrollo, el cambio a un usuario sin privilegios de administrador y el ciclo de vida de un contenedor Docker. Se utiliza como imagen de las dos réplicas del Deployment Kubernetes del Grupo 1.
