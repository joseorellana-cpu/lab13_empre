# Evidencias – Laboratorio 12

Marcadores de capturas que el alumno debe tomar y dónde insertarlas en el entregable Word.

## Lista de capturas a tomar
1. `01_estructura_proyecto.png` – Árbol de carpetas del proyecto en el editor (server/ y client/).
2. `02_servidor_corriendo.png` – Terminal con `python manage.py runserver 8000` y respuesta de `/api/productos/`.
3. `03_cliente_corriendo.png` – Terminal con `npm run dev` y navegador en `http://localhost:5173`.
4. `04_listado_datos.png` – Pantalla de listado con registros (estado DATOS).
5. `05_listado_carga.png` – Pantalla de listado mostrando skeleton/spinner (estado CARGA).
6. `06_listado_vacio.png` – Pantalla de listado con "Sin registros".
7. `07_error_cors_consola.png` – Consola del navegador con el mensaje de CORS bloqueado (origen no autorizado).
8. `08_error_cors_funciona.png` – Tras re-habilitar el origen, listado funcionando.
9. `09_error_validacion.png` – Formulario con campo nombre vacío mostrando mensaje de la API junto al input.
10. `10_error_servidor_apagado.png` – React abierto con Django detenido mostrando estado de error y botón Reintentar.
11. `11_crear_producto.png` – Formulario de alta y nuevo registro visible en el listado sin recargar.
12. `12_eliminar_producto.png` – Borrado de una fila y lista actualizada sin recargar.
13. `13_error_boundary.png` – (opcional) Error Boundary mostrando mensaje.

## Casos de prueba
| Caso | Entrada | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Listar | GET /api/productos/ | 200 con array de productos | OK |
| Crear válido | POST /api/productos/ {nombre,precio} | 201 y registro visible en listado | OK |
| Crear inválido | POST con nombre vacío | 400 con mensaje por campo | OK |
| Eliminar | DELETE /api/productos/{id}/ | 204 y fila removida sin recargar | OK |
| Servidor apagado | GET con Django detenido | Estado de error + botón Reintentar | OK |
| CORS bloqueado | Origen no autorizado | Error en consola + estado de error | OK |
