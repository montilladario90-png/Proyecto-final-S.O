# Guion de presentación · Sprint M.D. 2
**Duración:** 4 minutos, grabación continua  
**Integrantes:** Luisa Fernanda Ortega y Darío Montilla Narváez  
**Entorno:** Debian (consola) y Kubuntu (gráfica)

> Preparar las ventanas y validar los comandos antes de grabar. No leer resultados esperados como si fueran resultados reales. Mantener visibles las caras de ambos integrantes y mostrar el prompt, la salida y la fecha cuando sea posible.

| Tiempo | Responsable | Demostración |
|---|---|---|
| 0:00–0:15 | Ambos | Presentar el Grupo 1 y el objetivo del Sprint 2: usuarios, permisos, firewall, SSH, scripts, procesos y Docker. |
| 0:15–0:45 | Darío | Punto 1: mostrar las cuentas, grupo `proyecto`, carpeta `/srv/proyecto`, `id`, `getent`, permisos de directorio y `date`. |
| 0:45–1:15 | Darío | Punto 2: mostrar la cuenta con sudo y la cuenta sin sudo; probar `sudo -l`, `chown`, `chmod` y el modo final del archivo. |
| 1:15–1:45 | Darío | Punto 3: mostrar UFW activo, regla SSH permitida, política entrante denegada, prueba del puerto 8080 cerrado y luego abierto desde Kubuntu. |
| 1:45–2:10 | Darío y Luisa | Punto 4: desde Kubuntu conectar por llave SSH a Debian sin contraseña de la cuenta remota; mostrar `whoami`, `hostname` y actualización de paquetes. |
| 2:10–2:35 | Luisa | Punto 5: mostrar el ícono del script gráfico en Kubuntu, abrirlo y explicar su función, condicional, ciclo y comentarios. |
| 2:35–3:00 | Darío | Punto 6: ejecutar el script de consola con un directorio correcto, uno inexistente y sin argumentos; mostrar los códigos 0, 1 y 2 (y 3 si se preparó la prueba de permisos). |
| 3:00–3:30 | Darío | Punto 7: mostrar `ps`, `top`, `kill`, `nice`, `renice` y los estados R, S, T y Z con procesos de prueba. |
| 3:30–3:50 | Darío | Punto 8: mostrar Docker activo, `docker version`, `docker run hello-world` y ejecución sin sudo después de incorporarse al grupo y volver a iniciar sesión. |
| 3:50–4:00 | Ambos | Resumir lo demostrado y cerrar con los nombres de los integrantes. |

## Comprobación previa a la grabación

- [ ] Las dos VM están encendidas y la conexión entre ellas funciona.
- [ ] UFW está configurado con SSH permitido antes de activar el firewall.
- [ ] La prueba de 8080 se realizó en ambas condiciones: cerrado y abierto.
- [ ] La conexión SSH por llave funciona sin solicitar la contraseña de la cuenta Debian.
- [ ] El script gráfico se abre desde el ícono, no solamente desde la terminal.
- [ ] El script de consola muestra sus códigos de salida.
- [ ] Los estados de procesos se demuestran con procesos de laboratorio, no procesos del sistema.
- [ ] Docker Engine y `hello-world` funcionan.
- [ ] Ambos integrantes aparecen en el video.
- [ ] El video dura 4 minutos y se guarda como `sprint-2/evidencias/sprint2-video.mp4`.

## Archivos del repositorio

- [Script gráfico](../scripts/resumen-sistema.sh)
- [Script de consola](../scripts/contar-archivos.sh)
- [Página Sprint 2](index.html)
- [Guía completa](README.md)
