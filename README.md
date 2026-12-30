# Web de la boda de José y María

Sitio web estático publicado en **Azure Static Web Apps**. Cada `push` a `main` lanza `.github/workflows/azure-static-web-apps.yml`, que sube la web (raíz) y las funciones (`api/`).

## Qué hay

- `index.html`: la web de la boda (formulario de asistencia incluido).
- `admin.html` + `admin.js`: **Acceso novios** (enlace en el pie de la web). Pestañas: **Cuestionario** (respuestas, resumen y Excel), **Invitados**, **Mesas**, **Presupuesto**, **Proveedores** y **Tareas**.
- `api/`: funciones de Azure que guardan las respuestas, las sirven a la zona privada, guardan los datos de gestión y envían los emails.

## Configuración en Azure (una sola vez)

En la Static Web App: **Settings → Environment variables**.

| Variable | Qué es |
| --- | --- |
| `STORAGE_CONNECTION_STRING` | Cadena de conexión de una cuenta de Azure Storage (Tables) donde se guardan los datos |
| `ADMIN_USER` | Usuario de «Acceso novios». **Mientras no existan `ADMIN_USER` y `ADMIN_PASSWORD`, el acceso es libre: entra cualquier usuario y contraseña** |
| `ADMIN_PASSWORD` | Contraseña de «Acceso novios» |
| `TABLE_PREFIX` | Opcional. Prefijo de las tablas (por defecto `jm`). Evita mezclar datos si la cuenta de Storage se comparte con otra web |
| `RESEND_API_KEY` | Opcional. API key de [Resend](https://resend.com), para recibir un email por cada respuesta |
| `NOTIFY_EMAIL` | Email (o varios separados por comas) que recibe los avisos y el Excel |
| `CRON_SECRET` | Opcional. Clave inventada que protege el resumen semanal |
| `EMAIL_FROM` | Opcional. Remitente, si se verifica un dominio en Resend |

Resumen semanal por email (lunes 08:00 UTC): en GitHub → **Settings → Secrets and variables → Actions**, el secreto `CRON_SECRET` (mismo valor) y la variable `SITE_URL` con la dirección de la web, sin barra final. Si `SITE_URL` no existe, el workflow no hace nada.

## Datos que se guardan

- Tabla `<prefijo>respuestas`: una fila por formulario enviado.
- Tabla `<prefijo>gestion`: invitados, mesas, presupuesto, proveedores y tareas.

## Desarrollo local

La web no necesita compilación: `python3 -m http.server 4173` y abrir `http://localhost:4173`. El formulario y la zona privada necesitan la API de Azure, que solo funciona una vez desplegado.
