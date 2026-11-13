# Laboratorio 12 – Servicios Web (Ajax y Axios)

Proyecto acumulativo del curso **Desarrollo de Aplicaciones Empresariales** (Tecsup, 4-C24-A). Consiste en un backend Django REST Framework y un frontend React (Vite) que consumen el recurso **Producto** mediante Axios, con manejo de los tres estados (carga, datos, error) y configuración segura de CORS.

## Requisitos
- Python 3.12+ (probado en 3.13)
- Node.js 20+ (probado en 24)
- npm 10+

## Estructura
```
lab12_ empre/
├── server/        # Backend Django REST
├── client/        # Frontend React (Vite)
├── evidencias/    # Marcadores de capturas
└── README.md
```

## Cómo levantar el servidor (Django)
```bash
cd server
python -m venv .venv
# Windows
.\.venv\Scripts\activate
# Linux/macOS
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py runserver 8000
```
El servidor queda en `http://127.0.0.1:8000/` y la API en `http://127.0.0.1:8000/api/`.

## Cómo levantar el cliente (React)
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
El cliente queda en `http://localhost:5173/`.

## Variables de entorno
### server/.env
| Variable | Descripción | Valor por defecto |
|---|---|---|
| `DJANGO_SECRET_KEY` | Clave secreta de Django | `dev-inseguro-solo-desarrollo` |
| `DJANGO_DEBUG` | Modo debug | `true` |
| `DJANGO_ALLOWED_HOSTS` | Hosts permitidos | `127.0.0.1,localhost` |
| `CORS_ALLOWED_ORIGINS` | Orígenes permitidos por CORS (coma) | `http://localhost:5173` |

### client/.env
| Variable | Descripción | Valor por defecto |
|---|---|---|
| `VITE_API_URL` | URL base de la API | `http://127.0.0.1:8000/api` |

## Qué origen espera cada uno
- El **servidor** espera peticiones desde `http://localhost:5173` (el origen del cliente React). Nunca se usa el comodin de origen.
- El **cliente** espera la API en `http://127.0.0.1:8000/api/`.

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/health/` | Health check |
| GET | `/api/productos/` | Listar productos |
| POST | `/api/productos/` | Crear producto |
| GET | `/api/productos/{id}/` | Detalle |
| PUT/PATCH | `/api/productos/{id}/` | Actualizar |
| DELETE | `/api/productos/{id}/` | Eliminar |

## Verificación
```bash
cd server && python manage.py check
cd client && npm run build
```

## Observaciones / problemas conocidos
- Si el servidor está apagado, la pantalla de listado muestra el estado de error con botón "Reintentar" (no pantalla en blanco) gracias al Error Boundary.
- CORS está restringido a `http://localhost:5173`; si cambias el puerto del cliente, actualiza `CORS_ALLOWED_ORIGINS`.
- La base de datos es SQLite local (`db.sqlite3`), ignorada por git.
- No se incluyen credenciales en el código: todo se lee de `.env`.
