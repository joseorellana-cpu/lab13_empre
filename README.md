# Laboratorio 13 – Estructura de una aplicación de comercio electrónico

Proyecto acumulativo del curso **Desarrollo de Aplicaciones Empresariales** (Tecsup, 4-C24-A). Parte del proyecto de
la semana 12 y lo convierte en la base de una tienda: un **catálogo** con categorías y productos servido por Django
REST Framework y consumido por React a través de una **capa de servicios**.

## Reparto entre servidor y cliente

| Pieza | Dónde vive | Qué hace |
|---|---|---|
| Modelos `Category` y `Product` | `server/catalog/models.py` | Los datos y sus reglas (precio ≥ 0, existencias ≥ 0, una categoría por producto, no se borra una categoría con productos). |
| Administrador | `server/catalog/admin.py` | Alta y mantenimiento del catálogo con listados, filtros, búsqueda y miniatura de la imagen. |
| Serializadores | `server/catalog/serializers.py` | El producto **anida su categoría** al leer (una sola petición trae lo que pinta la tarjeta); al escribir recibe `category_id`. |
| ViewSets y router | `server/catalog/views.py`, `urls.py` | `/api/categories/` y `/api/products/` (CRUD) con filtro `?category=<id>`; `select_related` evita una consulta por producto. |
| Cliente de Axios | `client/src/services/apiClient.js` | La **única** instancia de Axios y la dirección base (`VITE_API_URL`). |
| Servicios | `client/src/services/productService.js`, `categoryService.js` | Listar, obtener uno, crear, modificar y eliminar. Ningún componente llama a Axios. |
| Páginas | `client/src/pages/CatalogPage`, `ProductFormPage` | Catálogo (tres estados, filtro por categoría, borrar) y alta/edición con el mismo formulario. |
| Componentes | `client/src/components/ProductCard`, `CategoryFilter`, `ErrorBoundary` | Piezas de interfaz sin acceso a la red. |

El servidor decide **qué es válido** (los mensajes de validación vienen de la API); el cliente decide **cómo se ve** y
nunca escribe una dirección a mano.

## Estructura

```
lab13_empre/
├── server/                      # Django + DRF
│   ├── config/                  # settings.py (CORS, MEDIA), urls.py
│   ├── catalog/                 # app del catálogo (S13)
│   │   ├── management/commands/seed_catalog.py
│   │   ├── models.py  serializers.py  views.py  urls.py  admin.py  tests.py
│   └── productos/               # recurso de la semana 12 (se conserva)
├── client/                      # React + Vite
│   └── src/
│       ├── services/            # apiClient.js, productService.js, categoryService.js
│       ├── pages/               # CatalogPage/, ProductFormPage/
│       ├── components/          # ProductCard/, CategoryFilter/, ErrorBoundary/
│       └── utils/getErrorMessage.js
└── docs/                        # entregable, capturas y evidencias
```

## Cómo levantarlo

### Servidor (Django)
```bash
cd server
python -m venv .venv
.\.venv\Scripts\activate        # Windows  (Linux/macOS: source .venv/bin/activate)
pip install -r requirements.txt
cp .env.example .env            # y completa los valores
python manage.py migrate
python manage.py seed_catalog   # 3 categorías y 9 productos con imagen
python manage.py createsuperuser
python manage.py runserver 8000
```
API en `http://127.0.0.1:8000/api/`, administrador en `http://127.0.0.1:8000/admin/`. Las imágenes subidas se guardan en
`server/media/` (no se versiona; `seed_catalog` las vuelve a generar).

### Cliente (React)
```bash
cd client
npm install
cp .env.example .env            # VITE_API_URL=http://127.0.0.1:8000/api
npm run dev
```
Cliente en `http://localhost:5173/`. CORS solo admite ese origen (`CORS_ALLOWED_ORIGINS` en `server/.env`).

## API

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/api/categories/` | Categorías (para el filtro y el formulario) |
| POST | `/api/categories/` | Crear categoría |
| GET/PATCH/PUT/DELETE | `/api/categories/{id}/` | Detalle, modificar, borrar (409 si tiene productos) |
| GET | `/api/products/` | Productos con la categoría anidada |
| GET | `/api/products/?category={id}` | Productos de una categoría |
| POST | `/api/products/` | Crear producto (JSON o multipart con imagen) |
| GET/PATCH/PUT/DELETE | `/api/products/{id}/` | Detalle, modificar, borrar |
| GET | `/api/health/` | Comprobación de vida |

## Verificación
```bash
cd server && python manage.py test catalog     # 8 pruebas de la API
cd client && npm run build
```

## Observaciones
- No hay credenciales en el código: todo sale de `.env` (ver `.env.example`).
- La categoría elegida en el catálogo vive en la dirección (`/?categoria=<id>`), así que sobrevive a recargar la página.
- Tras crear, editar o borrar, el catálogo refleja el cambio sin recargar la página (navegación de React y estado local).
