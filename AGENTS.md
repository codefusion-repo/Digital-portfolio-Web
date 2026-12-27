# Agente de terminal

Antes de actuar, recupera y aplica el único documento central de `codefusion-repo/project-os-v3`, `PROJECT_OS.md`.

Ejecuta `luchtar --methodology` y comprueba que la lectura verificada termine correctamente y muestre el SHA central. Si dispones de `methodology_context()`, puedes usar su respuesta completa para la misma revisión. Sin instalación, verifica el archivo en la revisión integrada aplicable del repositorio canónico.

Si no puedes verificar la procedencia y la revisión, detén las mutaciones e informa el motivo.

## Notas técnicas del proyecto

`server/render/build.sh` compila y prueba `client/` antes de ejecutar las comprobaciones de Django y `collectstatic`. Conserva ese orden al modificar el build conjunto.
