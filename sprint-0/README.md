# Sprint M.D. 0 · Arranque y planificación

**Proyecto Final — Sistemas Operativos 750001C**  
**Universidad del Valle · Tecnología en Desarrollo de Software · 2026-2**  
**Grupo 1:** Luisa Fernanda Ortega y Darío Montilla Narváez  
**Sede de referencia:** Santander de Quilichao

> Este documento organiza los entregables que exige la presentación del proyecto para Sprint M.D. 0. El repositorio y los documentos de planificación están creados. Los datos de instalación y las evidencias deben completarse con información obtenida directamente de las máquinas del grupo.

## 1. Objetivo del sprint

Dejar preparado el espacio de trabajo del Grupo 1 mediante un repositorio público de GitHub, un plan de trabajo y una ficha de verificación de versiones. Establecer las distribuciones asignadas, los roles, el cronograma y las reglas para documentar los sprints posteriores.

**Valor:** 0,3 puntos (0,15 repositorio + 0,15 plan y ficha).  
**Cierre indicado para Santander:** jueves 19 de noviembre de 2026, 11:55 p. m.

## 2. Integrantes y configuración asignada

| Elemento | Asignación del Grupo 1 |
|---|---|
| Integrante 1 | Luisa Fernanda Ortega |
| Integrante 2 | Darío Montilla Narváez |
| VM gráfica | Kubuntu |
| Nombre de VM gráfica | `g01-grafica` |
| VM de consola | Debian |
| Nombre de VM de consola | `g01-consola` |
| Imagen base del Dockerfile | Ubuntu |

La presentación oficial, página 11, asigna al Grupo 1 la combinación **Kubuntu / Debian / Ubuntu**. Los números de versión de referencia se registran en la ficha; deben contrastarse con lo realmente instalado.

## 3. Repositorio público

**Repositorio:** https://github.com/montilladario90-png/Proyecto-final-S.O

El repositorio contiene el README principal, los documentos del plan, las carpetas de los sprints y los archivos de implementación. La dirección pública permite consultar el proyecto sin iniciar sesión.

Estructura de referencia:

```text
Proyecto-final-S.O/
├── README.md
├── index.html
├── plan/
│   ├── plan-de-trabajo.md
│   └── ficha-version.md
├── sprint-0/
│   └── README.md
├── sprint-1/
│   └── README.md
├── sprint-2/
│   └── README.md
├── sprint-3/
│   └── README.md
├── scripts/
│   ├── resumen-sistema.sh
│   └── contar-archivos.sh
├── Dockerfile
└── kubernetes/
    └── deployment.yaml
```

## 4. Plan de trabajo

El documento [plan-de-trabajo.md](../plan/plan-de-trabajo.md) contiene el objetivo general, la organización propuesta, los responsables, las actividades por sprint, las fechas de cierre y las reglas de participación.

### Objetivo general

Preparar dos máquinas virtuales conectadas —una con escritorio y otra de consola—, implementar los servicios y herramientas solicitados en los sprints, y documentar el proceso y sus evidencias en el repositorio público y en el sitio web del grupo.

### Responsabilidades iniciales propuestas

| Integrante | Responsabilidades propuestas |
|---|---|
| Luisa Fernanda Ortega | Instalación y verificación de Kubuntu; apoyo en pruebas, evidencias visuales y organización del sitio web; script gráfico |
| Darío Montilla Narváez | Instalación y verificación de Debian; red y SSH; apoyo en seguridad, script de consola, Docker y Kubernetes |

Esta distribución sirve para organizar el trabajo. Ambos integrantes participan en las pruebas, documentación, videos y sustentación. Cada integrante debe utilizar su propia cuenta de GitHub y realizar sus commits personales.

## 5. Ficha de verificación de versiones

El documento [ficha-version.md](../plan/ficha-version.md) separa las distribuciones asignadas, las versiones oficiales de referencia y las versiones que se confirmen en las VM.

| Componente | Distribución asignada | Referencia registrada en la ficha |
|---|---|---|
| VM gráfica | Kubuntu | 26.04.1 LTS (referencia) |
| VM consola | Debian | 13.8 Trixie (referencia) |
| Imagen base Docker | Ubuntu | Ubuntu 24.04 propuesta para Sprint M.D. 3 |

La presentación asigna las distribuciones, no fija necesariamente estos números de versión. Para verificar las versiones instaladas se ejecuta en cada VM:

```bash
cat /etc/os-release
uname -r
uname -m
date
```

En Kubuntu también se consulta Plasma con `plasmashell --version`; en Debian se consulta APT con `apt --version`. No registrar como instalada una versión que no haya sido comprobada.

## 6. Cronograma oficial del proyecto

| Etapa | Actividad principal | Cierre en Santander | Valor |
|---|---|---|---:|
| Sprint M.D. 0 · Arranque | Repositorio, plan y ficha | Jueves 19 de noviembre | 0,3 |
| Sprint M.D. 1 · Montaje | Dos VM, red, SSH e instantánea | Jueves 26 de noviembre | 1,2 |
| Sprint M.D. 2 · Servicios | Usuarios, firewall, scripts, procesos y Docker | Jueves 10 de diciembre | 1,2 |
| Sprint M.D. 3 · Cierre | Dockerfile, contenedor, Docker Hub, Kubernetes y sitio | Jueves 17 de diciembre | 1,3 |
| Sustentación | Presentación y prueba individual | Viernes 18 de diciembre | 1,0 |
| **Total** | | | **5,0** |

Las fechas corresponden a la ruta del curso para Santander de Quilichao. La presentación señala que cada sprint cierra a las 11:55 p. m. del día indicado.

## 7. Reglas de participación y documentación

1. El repositorio debe ser público.
2. Cada integrante realiza como mínimo dos commits propios por sprint, con mensajes descriptivos y fechas dentro del sprint.
3. Las capturas de los sprints deben mostrar el prompt y el comando `date`; deben ser originales, sin recortes ni ediciones.
4. Los videos deben ser continuos, tener la duración indicada y mostrar a todos los integrantes con su cara.
5. El código oficial de cada sprint se guarda en `codigo_sprintN.txt` en ambas VM y se muestra con `cat` y `date`.
6. Se permite IA como apoyo para aprender comandos, comprender errores y construir el sitio; no para producir evidencias ni redactar las explicaciones de los resultados. Su uso debe declararse.
7. Registrar errores, soluciones, versiones y resultados reales. No inventar evidencias.

## 8. Entregables de Sprint M.D. 0

- [x] Repositorio público creado en GitHub.
- [x] Carpeta `plan` creada.
- [x] Archivo `plan-de-trabajo.md` disponible.
- [x] Archivo `ficha-version.md` disponible.
- [x] Integrantes y combinación de distribuciones documentados.
- [ ] Contrastar las versiones instaladas con `/etc/os-release` en ambas VM cuando estén instaladas.
- [ ] Registrar los datos reales de kernel, arquitectura y fecha en la ficha.
- [ ] Confirmar que ambos integrantes realizaron sus commits personales de Sprint M.D. 0.

## 9. Enlaces del sprint

- [Repositorio público del Grupo 1](https://github.com/montilladario90-png/Proyecto-final-S.O)
- [Plan de trabajo](../plan/plan-de-trabajo.md)
- [Ficha de verificación de versiones](../plan/ficha-version.md)
- [Página web del proyecto](../index.html)

## 10. Declaración de uso de IA

Se utilizó una herramienta de IA como apoyo para estructurar la documentación y el sitio web. Los integrantes deben revisar y comprender el contenido, verificar los datos en sus equipos y elaborar de manera auténtica sus evidencias y reflexiones. La IA no sustituye las pruebas ni la participación individual.
