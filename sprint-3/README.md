# Sprint M.D. 3 · Cierre: Docker Hub, Kubernetes y sitio completo

**Proyecto Final — Sistemas Operativos 750001C**  
**Universidad del Valle · Tecnología en Desarrollo de Software · 2026-2**  
**Grupo 1:** Luisa Fernanda Ortega y Darío Montilla Narváez  
**VM de consola:** Debian · `g01-consola`  
**Imagen base asignada:** Ubuntu

> La presentación oficial, páginas 7 y 8, exige Dockerfile, contenedor, publicación y recuperación de la imagen desde Docker Hub, Kubernetes con Minikube (3 GB, sin sudo), dos réplicas, pruebas con exec, escalado y eliminación de un pod, además de completar el sitio web. Los comandos de esta guía son pasos para realizar y comprobar el trabajo; las capturas y resultados deben obtenerse en las VM del grupo.

## 1. Objetivo del Sprint M.D. 3

Construir una imagen Docker basada en Ubuntu, ejecutar y administrar un contenedor, publicar la imagen en Docker Hub, eliminar la copia local y descargarla nuevamente. Luego desplegar la imagen en Kubernetes usando Minikube, configurar dos réplicas, ingresar a un pod con `exec`, escalar el despliegue y eliminar un pod. Finalmente completar el sitio web con todos los componentes mínimos solicitados.

**Valor:** 1,3 puntos.  
**Cierre en Santander:** jueves 17 de diciembre de 2026, 11:55 p. m.  
**Video requerido:** continuo, de 5 minutos, con todos los integrantes visibles.

## 2. Dockerfile — Ubuntu como imagen base

El Grupo 1 tiene asignada Ubuntu como imagen base. Se propone fijar `ubuntu:24.04` en vez de utilizar `latest`, para que la construcción sea reproducible. Si el docente indica una etiqueta distinta, prevalece la instrucción del curso.

El archivo [`Dockerfile`](../Dockerfile) instala Git, curl, nano y el compilador de C/C++ mediante `build-essential`. También crea `appuser`, una cuenta sin privilegios de administrador, y cambia al usuario antes de ejecutar el contenedor.

Contenido del Dockerfile:

```dockerfile
FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update \
    && apt-get install -y --no-install-recommends \
       git curl nano build-essential ca-certificates \
    && rm -rf /var/lib/apt/lists/*

RUN useradd --create-home --shell /bin/bash appuser
USER appuser
WORKDIR /home/appuser
CMD ["bash", "-lc", "while true; do echo \"$(date -Iseconds) - Grupo 1: contenedor activo como $(whoami)\"; sleep 30; done"]
```

Construir la imagen desde la raíz del repositorio en Debian:

```bash
docker build -t grupo1-so:1.0 .
docker image ls
docker image inspect grupo1-so:1.0
date
```

Verificar el usuario y las herramientas dentro de un contenedor temporal:

```bash
docker run --rm grupo1-so:1.0 whoami
docker run --rm grupo1-so:1.0 git --version
docker run --rm grupo1-so:1.0 curl --version
docker run --rm grupo1-so:1.0 gcc --version
```

El resultado de `whoami` debe ser `appuser`, no `root`.

## 3. Crear y administrar un contenedor

Crear un contenedor en segundo plano:

```bash
docker run -d --name grupo1-prueba grupo1-so:1.0
docker ps
```

Comandos que exige la guía del proyecto:

| Acción | Comando | Qué demuestra |
|---|---|---|
| Crear / ejecutar | `docker run` | Crear y arrancar un contenedor |
| Listar | `docker ps` | Contenedores en ejecución |
| Entrar / ejecutar comando | `docker exec` | Ejecutar una orden dentro del contenedor |
| Consultar salida | `docker logs` | Registros del contenedor |
| Detener | `docker stop` | Detener el contenedor |
| Eliminar | `docker rm` | Eliminar el contenedor detenido |
| Inspeccionar | `docker inspect` | Configuración y metadatos |

Demostración:

```bash
docker exec grupo1-prueba whoami
docker exec grupo1-prueba git --version
docker logs grupo1-prueba
docker inspect grupo1-prueba
docker stop grupo1-prueba
docker rm grupo1-prueba
date
```

El proceso principal escribe una línea en la salida estándar cada 30 segundos; `docker logs --tail 5 grupo1-prueba` debe mostrar esas líneas. No inventar registros si no aparecen: revisar el estado del contenedor y el CMD de la imagen.

## 4. Publicar la imagen en Docker Hub

Crear previamente una cuenta en Docker Hub y utilizar el nombre real del usuario. No guardar contraseñas ni tokens en el repositorio.

Definir el nombre de imagen. Reemplazar `DOCKERHUB_USUARIO` por el usuario real de Docker Hub:

```bash
docker login
docker tag grupo1-so:1.0 DOCKERHUB_USUARIO/grupo1-so:1.0
docker push DOCKERHUB_USUARIO/grupo1-so:1.0
```

Comprobar la publicación en la página de Docker Hub del usuario y registrar el enlace público de la imagen en este documento.

Para demostrar que la imagen se puede recuperar desde el registro:

```bash
docker rmi DOCKERHUB_USUARIO/grupo1-so:1.0
docker pull DOCKERHUB_USUARIO/grupo1-so:1.0
docker image inspect DOCKERHUB_USUARIO/grupo1-so:1.0
docker run --rm DOCKERHUB_USUARIO/grupo1-so:1.0 whoami
date
```

La etiqueta debe existir en Docker Hub antes de borrarla localmente. Si la imagen tiene otras etiquetas o contenedores asociados, comprobarlos antes de eliminarla.

### README de la imagen en Docker Hub

En el repositorio de Docker Hub debe quedar una descripción que incluya:

- Nombre: Grupo 1 — Entorno de Sistemas Operativos.
- Imagen base: Ubuntu 24.04 (o la etiqueta que el equipo haya utilizado realmente).
- Herramientas instaladas: Git, curl, nano y build-essential.
- Usuario predeterminado: `appuser`, sin privilegios de administrador.
- Comando para descargar: `docker pull DOCKERHUB_USUARIO/grupo1-so:1.0`.
- Comando de prueba: `docker run --rm DOCKERHUB_USUARIO/grupo1-so:1.0 whoami`.
- Arquitectura probada, etiqueta, fecha y limitaciones conocidas.

## 5. Kubernetes con Minikube: 3 GB y sin sudo

Realizar en Debian (`g01-consola`). La configuración inicial de VirtualBox que revisamos mostraba 2 GB de RAM; eso no alcanza para reservar 3 GB al clúster. Apaga la VM y aumenta su memoria a **4096 MB como mínimo** antes de iniciar Minikube. Mantén la cantidad de CPU requerida por el curso.

Instalar Minikube en el directorio personal para no necesitar sudo durante su ejecución (Debian amd64):

```bash
mkdir -p "$HOME/.local/bin"
curl -LO https://github.com/kubernetes/minikube/releases/latest/download/minikube-linux-amd64
install -m 0755 minikube-linux-amd64 "$HOME/.local/bin/minikube"
rm minikube-linux-amd64
echo 'export PATH="$HOME/.local/bin:$PATH"' >> "$HOME/.bashrc"
source "$HOME/.bashrc"
minikube version
```

Antes de continuar, asegúrate de que Docker esté activo y de que el usuario normal pueda ejecutar `docker version` sin sudo. El grupo `docker` concede privilegios equivalentes a root; úsalo solo con una cuenta de confianza.

Minikube incluye un comando kubectl. Para usar el nombre abreviado en esta terminal:

```bash
echo "alias kubectl='minikube kubectl --'" >> "$HOME/.bashrc"
source "$HOME/.bashrc"
minikube kubectl -- version
```

Iniciar Minikube con 3 GB:

```bash
minikube start --driver=docker --memory=3072 --cpus=2
minikube status
kubectl get nodes -o wide
date
```

La selección del driver depende del entorno disponible. Consultar `minikube start --help` y la guía oficial si el driver predeterminado no funciona. No afirmar que está listo hasta que `minikube status` y `kubectl get nodes` lo confirmen.

## 6. Desplegar dos réplicas de la imagen propia

El archivo [`kubernetes/deployment.yaml`](../kubernetes/deployment.yaml) define un Deployment con dos réplicas. Antes de aplicarlo, editar el campo `image` y reemplazar `DOCKERHUB_USUARIO` por la cuenta real que publicó la imagen.

```bash
kubectl apply -f kubernetes/deployment.yaml
kubectl get deployments
kubectl get pods -o wide
kubectl describe deployment grupo1-so
date
```

El resultado esperado es un Deployment con `2/2` réplicas disponibles y dos pods en estado `Running`. Si aparece `ImagePullBackOff`, comprobar el nombre exacto de la imagen, la etiqueta publicada y la visibilidad del repositorio Docker Hub.

## 7. Entrar a un pod con exec

Obtener el nombre de uno de los pods y abrir una shell:

```bash
kubectl get pods
kubectl exec -it NOMBRE_DEL_POD -- bash
```

Dentro del pod:

```bash
whoami
git --version
curl --version
gcc --version
exit
```

El usuario debe ser `appuser`. Registrar el nombre real del pod y la salida de las pruebas.

## 8. Escalar el despliegue y eliminar un pod

Escalar el Deployment a tres réplicas:

```bash
kubectl scale deployment grupo1-so --replicas=3
kubectl get deployment grupo1-so
kubectl get pods
```

Comprobar que Kubernetes crea una tercera réplica. Luego identificar un pod y eliminarlo:

```bash
kubectl delete pod NOMBRE_DEL_POD
kubectl get pods -w
```

El controlador Deployment debe crear otro pod para mantener el número deseado de réplicas. Finalizar la observación con `Ctrl+C`. Si se requiere dejar el entorno con dos réplicas:

```bash
kubectl scale deployment grupo1-so --replicas=2
kubectl get deployment grupo1-so
kubectl get pods
date
```

## 9. Sitio web completo: requisitos mínimos del curso

La presentación oficial, página 8, pide que el sitio contenga:

1. Portada con objetivo, integrantes y qué hizo cada uno.
2. Distribuciones, versión y ficha de verificación.
3. Una página por sprint con capturas, comandos y video.
4. Cuadro comparativo del instalador con mínimo seis filas.
5. Conclusiones: un párrafo por integrante, con su nombre.
6. Declaración de uso de IA y enlace al repositorio.

El sitio debe publicarse en GitHub Pages, ser público y abrir sin iniciar sesión. No se aceptan como sustituto carpetas compartidas de Drive/OneDrive, PDF, PowerPoint, Word ni redes sociales.

### Comparativo del instalador (mínimo seis filas)

Completar el cuadro con lo que realmente observaron durante las instalaciones. No confundir el instalador con el gestor de paquetes del sistema.

| Criterio | Kubuntu (VM gráfica) | Debian (VM consola) |
|---|---|---|
| Medio de instalación | Registrar ISO utilizada | Registrar ISO utilizada |
| Tipo de instalador | Describir el instalador observado | Describir el instalador observado |
| Interfaz | Registrar si fue gráfica o texto | Registrar si fue gráfica o texto |
| Particionado | Describir pasos manuales realizados | Describir pasos manuales realizados |
| Selección de software | Registrar opciones seleccionadas | Registrar tareas/paquetes seleccionados |
| Configuración de usuario | Describir creación de cuenta | Describir creación de cuenta |
| Configuración de red | Registrar configuración observada | Registrar configuración observada |
| Resultado final | Registrar versión y escritorio | Registrar versión y modo consola |

La tabla tiene ocho criterios para superar el mínimo de seis. Los integrantes deben completar la columna con observaciones propias y no asumir opciones que no recuerden o no hayan documentado.

### Conclusiones individuales

Cada integrante debe redactar un párrafo propio que describa qué implementó, qué problema encontró, cómo lo resolvió y qué aprendió. No entregar texto genérico como si fuera una experiencia personal real.

- **Luisa Fernanda Ortega:** completar su conclusión individual sobre las tareas que efectivamente realizó, incluyendo el entorno gráfico, el script y su participación en Docker/Kubernetes o el sitio.
- **Darío Montilla Narváez:** completar su conclusión individual sobre las tareas que efectivamente realizó, incluyendo Debian, administración, contenedores y Kubernetes.

## 10. Evidencias y entrega del Sprint M.D. 3

La presentación del proyecto exige:

- Una captura por punto con comandos y resultados legibles; el prompt y `date` deben aparecer.
- Video continuo de **5 minutos**, con todos los integrantes y sus caras visibles.
- Dockerfile y archivo YAML en el repositorio.
- README de la imagen en Docker Hub.
- Evidencias de `docker build`, `docker run`, `ps`, `exec`, `logs`, `stop`, `rm`, `inspect`, push, eliminación local y pull.
- Evidencias de Minikube, dos réplicas, `kubectl exec`, escalado y eliminación de un pod.
- Mínimo dos commits propios por integrante durante el sprint.

### Capturas sugeridas

1. Dockerfile y construcción de la imagen.
2. Contenedor en ejecución y comandos de administración.
3. Imagen publicada en Docker Hub y su README.
4. Imagen local eliminada y descargada nuevamente con pull.
5. Minikube activo con 3 GB y nodos listos, ejecutado sin sudo.
6. Deployment con dos réplicas en estado Running.
7. Acceso `kubectl exec` y comprobación del usuario `appuser`.
8. Escalado a tres réplicas y eliminación de un pod con recreación automática.
9. Sitio completo con comparativo del instalador, conclusiones y declaración de IA.

Las capturas deben ser originales y sin edición. Incluir prompt y `date` según las reglas generales del proyecto.

## 11. Checklist del Sprint M.D. 3

- [ ] Dockerfile basado en Ubuntu y con instrucciones comentadas.
- [ ] Git, curl, editor y compilador instalados en la imagen.
- [ ] Usuario sin privilegios de administrador configurado.
- [ ] Imagen construida y contenedor ejecutado.
- [ ] Comandos run, ps, exec, logs, stop, rm e inspect demostrados.
- [ ] Imagen publicada en Docker Hub con etiqueta usuario/nombre:versión.
- [ ] README de la imagen publicado.
- [ ] Imagen local borrada y recuperada mediante pull.
- [ ] Minikube configurado con 3 GB y ejecutado sin sudo.
- [ ] Deployment con dos réplicas de la imagen del grupo.
- [ ] Acceso a un pod mediante kubectl exec.
- [ ] Escalado demostrado y un pod eliminado.
- [ ] Dockerfile y YAML versionados en GitHub.
- [ ] Sitio completo con comparativo de al menos seis filas.
- [ ] Conclusiones individuales de ambos integrantes.
- [ ] Declaración de uso de IA y enlace al repositorio.
- [ ] Capturas originales y video continuo de cinco minutos.
- [ ] Dos commits propios de cada integrante durante el Sprint M.D. 3.

## 12. Fuentes oficiales

- [Docker Engine — documentación](https://docs.docker.com/engine/)
- [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
- [Docker Hub](https://hub.docker.com/)
- [Kubernetes — documentación](https://kubernetes.io/docs/home/)
- [Minikube — documentación](https://minikube.sigs.k8s.io/docs/)
- [kubectl — documentación](https://kubernetes.io/docs/reference/kubectl/)
- [Ubuntu — imagen oficial Docker](https://hub.docker.com/_/ubuntu)

## 13. Declaración de uso de IA

Se utilizó una herramienta de IA como apoyo para organizar la documentación y proponer ejemplos de Dockerfile, manifiesto YAML y comandos. El equipo debe revisar, comprender y adaptar los archivos, ejecutar las pruebas en sus propias máquinas, registrar los resultados y elaborar de forma auténtica las evidencias y conclusiones. La IA no sustituye la ejecución, las capturas ni la participación individual.


## Evidencias fotográficas · preparación de Debian y Docker Engine

Se incorporan ocho capturas originales de Debian 13.8. Documentan la actualización del índice de paquetes, la consulta de candidatos, el diagnóstico inicial de SSH, la inspección de procesos y la instalación/configuración de `docker.io`.

| Archivo | Qué documenta |
|---|---|
| [01-descarga-dependencias-docker.jpg](evidencias/01-descarga-dependencias-docker.jpg) | Descarga de dependencias del paquete docker.io. |
| [02-diagnostico-ssh-y-red.jpg](evidencias/02-diagnostico-ssh-y-red.jpg) | Estado inicial de SSH y red NAT. |
| [03-inspeccion-de-procesos-top.jpg](evidencias/03-inspeccion-de-procesos-top.jpg) | Inspección de procesos con top. |
| [04-actualizacion-indice-paquetes.jpg](evidencias/04-actualizacion-indice-paquetes.jpg) | Actualización del índice de paquetes. |
| [05-candidatos-ufw-ssh-docker.jpg](evidencias/05-candidatos-ufw-ssh-docker.jpg) | Consulta de candidatos de UFW, OpenSSH y Docker. |
| [06-verificacion-debian-13-8.jpg](evidencias/06-verificacion-debian-13-8.jpg) | Verificación de Debian 13.8. |
| [07-instalacion-paquete-docker-io.jpg](evidencias/07-instalacion-paquete-docker-io.jpg) | Instalación de docker.io. |
| [08-configuracion-docker-y-containerd.jpg](evidencias/08-configuracion-docker-y-containerd.jpg) | Configuración de Docker y containerd. |

> **Alcance:** estas capturas documentan la preparación de Docker Engine en Debian. No sustituyen las evidencias requeridas del Sprint M.D. 3: Dockerfile Ubuntu construido, contenedor propio probado, push/pull de Docker Hub y despliegue de dos réplicas en Minikube/Kubernetes. Los archivos originales deben agregarse en esta carpeta sin volver a comprimirlos.


## Página web y README de Docker Hub

- [Abrir la página Sprint M.D. 3 en GitHub Pages](index.html).
- [README preparado para la descripción pública de Docker Hub](README-DockerHub.md).
- [Manifiesto Kubernetes](../kubernetes/deployment.yaml).

La página independiente contiene los cuatro bloques requeridos, los comandos y las ocho fotografías de preparación del entorno. Cuando el equipo grabe el video, debe guardarlo como `sprint3-video.mp4` dentro de `sprint-3/evidencias/` o actualizar la ruta del reproductor en `index.html`.
