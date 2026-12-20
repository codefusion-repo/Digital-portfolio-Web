# Digital Portfolio Web

Usa Node 24. Desde `client/`, ejecuta `npm ci --include=dev --ignore-scripts` y `npm start` para desarrollo en el puerto 3000. Solo configura valores públicos en `REACT_APP_API_URL` y `REACT_APP_TINYMCE_API_KEY`. Si se omite la URL, la API se consulta en el mismo origen.

Ejecuta `npm run build && npm test` para compilar y verificar el HTML y los archivos de `/static/`. Vite reemplaza exclusivamente `server/static-dpw/generated/`. No edites ni publiques esa carpeta.

Para el servicio nativo Python 3.12 en Render, usa `bash server/render/build.sh` desde la raíz o `bash render/build.sh` desde `server/`. El build necesita acceso a `client/` y `server/`. Compila el frontend antes de ejecutar los controles de Django y `collectstatic`. El comando no migra ni inicializa la base de datos.

Para revisar dependencias, ejecuta `npm audit` desde `client/` y `pip-audit -r server/requirements.txt` desde la raíz.
