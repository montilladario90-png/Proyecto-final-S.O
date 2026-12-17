# Guion de grabación · Sprint M.D. 3
**Duración objetivo:** 5:00 minutos  
**Integrantes:** Luisa Fernanda Ortega y Darío Montilla Narváez  
**Formato:** grabación continua, sin cortes; mantener visibles a ambos integrantes durante la presentación si la plataforma lo permite.

> Este guion organiza la demostración. No lean resultados que no hayan comprobado. Si una prueba falla, expliquen el error real y muestren la corrección.

| Tiempo | Quién presenta | Qué mostrar |
|---|---|---|
| 0:00–0:20 | Ambos | Presentar el Grupo 1, la asignación Ubuntu y el objetivo: Dockerfile, contenedor, Docker Hub y Kubernetes. |
| 0:20–1:00 | Darío | Abrir el Dockerfile. Explicar Ubuntu 24.04, Git, curl, nano, build-essential y el usuario appuser sin privilegios. Ejecutar `docker build` y mostrar la imagen. |
| 1:00–1:50 | Darío | Ejecutar `docker run`, `docker ps`, `docker exec` y demostrar `whoami` = `appuser). Mostrar `docker logs`, `docker inspect`, `docker stop` y `docker rm`. |
| 1:50–2:35 | Luisa | Mostrar el repositorio público de Docker Hub, la etiqueta `usuario/grupo1-so:1.0`, el README de la imagen y la salida real de `docker push`. |
| 2:35–3:00 | Luisa | Mostrar la eliminación de la referencia local y la descarga de nuevo con `docker pull`; ejecutar `docker image inspect` y una prueba de `whoami`. |
| 3:00–3:35 | Darío | Mostrar `minikube status`, `kubectl get nodes` y que Minikube se inició sin sudo con 3 GB. |
| 3:35–4:20 | Ambos | Mostrar el Deployment con 2/2 réplicas, entrar a un pod con `kubectl exec`, revisar `whoami`, escalar a 3, borrar un pod y mostrar que Kubernetes crea otro. |
| 4:20–4:45 | Luisa | Mostrar el sitio web completo, la página Sprint 3, los enlaces a Dockerfile/YAML, evidencias y el video. |
| 4:45–5:00 | Ambos | Resumir lo demostrado y cerrar con los nombres de ambos integrantes. |

## Comandos imprescindibles para no perder tiempo en la grabación

Ejecuten y validen todos estos comandos antes de grabar. En el video solo muestren las salidas reales:

```bash
# Dockerfile e imagen
docker build -t grupo1-so:1.0 -f Dockerfile .
docker image ls
docker run --rm grupo1-so:1.0 whoami

# Ciclo del contenedor
docker run -d --name grupo1-prueba grupo1-so:1.0
docker ps
docker exec grupo1-prueba whoami
docker logs --tail 5 grupo1-prueba
docker inspect grupo1-prueba
docker stop grupo1-prueba
docker rm grupo1-prueba

# Docker Hub (reemplazar el usuario)
docker login -u DOCKERHUB_USUARIO
docker tag grupo1-so:1.0 DOCKERHUB_USUARIO/grupo1-so:1.0
docker push DOCKERHUB_USUARIO/grupo1-so:1.0
docker rmi grupo1-so:1.0 DOCKERHUB_USUARIO/grupo1-so:1.0
docker pull DOCKERHUB_USUARIO/grupo1-so:1.0

# Kubernetes / Minikube (sin sudo)
minikube status
minikube kubectl -- get nodes
minikube kubectl -- apply -f kubernetes/deployment.yaml
minikube kubectl -- get deployments
minikube kubectl -- get pods
minikube kubectl -- scale deployment grupo1-so --replicas=3
minikube kubectl -- get pods
minikube kubectl -- delete pod NOMBRE_DEL_POD
minikube kubectl -- get pods
minikube kubectl -- scale deployment grupo1-so --replicas=2
minikube kubectl -- get deployments
date
```

## Antes de grabar

- [ ] Todos los comandos terminan correctamente y las imágenes están publicadas.
- [ ] El repositorio de Docker Hub está en modo público.
- [ ] Minikube muestra 3 GB, está activo y se ejecuta como usuario normal.
- [ ] El Deployment tiene 2/2 réplicas disponibles antes y después de la prueba de escalado.
- [ ] Se conoce el nombre del pod para hacer exec y borrarlo.
- [ ] El navegador ya tiene abierta la página del Sprint 3.
- [ ] La grabación dura 5 minutos y ambos integrantes aparecen y participan.
- [ ] Al terminar, subir el video como `sprint-3/evidencias/sprint3-video.mp4` para que la página lo reproduzca.
