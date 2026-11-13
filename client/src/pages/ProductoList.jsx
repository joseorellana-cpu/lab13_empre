import React, { useState } from "react";
import { useProductos } from "../hooks/useProductos";
import { productoApi } from "../api/productoApi";
import { getErrorMessage } from "../utils/getErrorMessage";

export default function ProductoList() {
  const { data, loading, error, reload, setData } = useProductos();
  const [deleting, setDeleting] = useState(null);
  const [deleteError, setDeleteError] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;
    setDeleting(id);
    setDeleteError(null);
    try {
      await productoApi.remove(id);
      // Actualiza el estado local sin recargar la pagina
      setData((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      setDeleteError(getErrorMessage(err));
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="card">
      <h2>Listado de productos</h2>

      {loading && (
        <div>
          <div className="spinner" />
          <div className="skeleton" style={{ width: "100%", marginBottom: 8 }} />
          <div className="skeleton" style={{ width: "80%", marginBottom: 8 }} />
          <div className="skeleton" style={{ width: "90%" }} />
        </div>
      )}

      {!loading && error && (
        <div className="error-box">
          <p>{getErrorMessage(error)}</p>
          <button className="btn btn-secondary" onClick={() => reload()}>
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && data.length === 0 && (
        <div className="empty">Sin registros</div>
      )}

      {!loading && !error && data.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Descripcion</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.nombre}</td>
                <td>{p.descripcion}</td>
                <td>{p.precio}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    disabled={deleting === p.id}
                    onClick={() => handleDelete(p.id)}
                  >
                    {deleting === p.id ? "Eliminando..." : "Eliminar"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {deleteError && (
        <div className="error-box" style={{ marginTop: 12 }}>
          {deleteError}
        </div>
      )}
    </div>
  );
}
