# Proyecto Final — Sistemas Operativos | Grupo 1

**Universidad del Valle · Tecnología en Desarrollo de Software · 2026-2**

## Integrantes
- Luisa Fernanda Ortega
- Darío Montilla Narváez

## Configuración asignada al Grupo 1

| Componente | Distribución |
|---|---|
| VM gráfica (`g01-grafica`) | Kubuntu 26.04.1 LTS (referencia) |
| VM de consola (`g01-consola`) | Debian 13.8 Trixie (referencia estable) |
| Imagen base del Dockerfile | Ubuntu 24.04 (propuesta para Sprint M.D. 3) |

## Sprint M.D. 0 — Arranque
- [Desarrollo completo del Sprint M.D. 0](sprint-0/README.md)

## Documentos del Sprint M.D. 0
- [Plan de trabajo](plan/plan-de-trabajo.md)
- [Ficha de verificación de versiones](plan/ficha-version.md)

## Sprint M.D. 1 — Montaje
- [Desarrollo completo del Sprint M.D. 1](sprint-1/README.md)

> Las versiones de referencia están contrastadas con los anuncios oficiales. La versión instalada se comprueba en cada VM con `cat /etc/os-release` y se registra en [la ficha de versiones](plan/ficha-version.md).

## Sprint M.D. 2 — Servicios: usuarios, seguridad, scripts, procesos y Docker
- [Página Sprint M.D. 2 en GitHub Pages](sprint-2/index.html)
- [Guía técnica y comandos](sprint-2/README.md)
- [Guion del video de cuatro minutos](sprint-2/guion-video.md)
- [Evidencias fotográficas iniciales](sprint-2/evidencias/README.md)
- [Script gráfico Bash para Kubuntu](scripts/resumen-sistema.sh)
- [Script de consola Bash para Debian](scripts/contar-archivos.sh)

> El Sprint M.D. 2 desarrolla la administración de usuarios y permisos, firewall, acceso SSH mediante llaves, scripts Bash, gestión de procesos y Docker Engine. Las pruebas, capturas y video deben completarse con evidencias obtenidas en las máquinas virtuales del grupo.

## Sprint M.D. 3 — Cierre: Docker Hub y Kubernetes
- [Página del Sprint M.D. 3 en el sitio web](sprint-3/index.html)
- [Guía técnica y comandos](sprint-3/README.md)
- [README para publicar en Docker Hub](sprint-3/README-DockerHub.md)
- [Dockerfile basado en Ubuntu](Dockerfile)
- [Manifiesto Kubernetes de dos réplicas](kubernetes/deployment.yaml)

> El Sprint M.D. 3 incluye la construcción y publicación de la imagen, pruebas de contenedores, Minikube, despliegue, escalado y cierre del sitio. Reemplazar el usuario de Docker Hub en los ejemplos y ejecutar todas las pruebas antes de declararlas completadas.

## Página web editable
- **[VISITAR PÁGINA WEB DEL GRUPO 1](https://montilladario90-png.github.io/Proyecto-final-S.O/)**

La página incluye controles de edición. Pulsa **Editar página** para activar la edición directa de títulos y textos; luego pulsa **Guardar** para conservar los cambios en ese navegador. Usa **Descargar HTML** para exportar una copia con los cambios. Para publicar esa copia, reemplaza `index.html` en este repositorio desde GitHub y confirma los cambios con un commit. **Restaurar** elimina la copia local guardada y vuelve al contenido publicado.

## Evidencias
- [Registro fotográfico y evidencias del proyecto](evidencias/README.md)
- [Ver sección Evidencias en la página web](index.html#evidencias)
