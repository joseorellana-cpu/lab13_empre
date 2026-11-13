import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { productoApi } from "../api/productoApi";
import { getErrorMessage, getFieldErrors } from "../utils/getErrorMessage";

export default function ProductoForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: "", descripcion: "", precio: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      await productoApi.create({
        nombre: form.nombre,
        descripcion: form.descripcion,
        precio: form.precio === "" ? 0 : Number(form.precio),
      });
      setSuccess(true);
      setTimeout(() => navigate("/"), 600);
    } catch (err) {
      setError(getErrorMessage(err));
      setFieldErrors(getFieldErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="card">
      <h2>Nuevo producto</h2>
      {error && <div className="error-box">{error}</div>}
      {success && <p style={{ color: "#16a34a" }}>Producto creado. Redirigiendo...</p>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label htmlFor="nombre">Nombre</label>
          <input
            id="nombre"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            disabled={submitting}
          />
          {fieldErrors.nombre && <div className="error-text">{fieldErrors.nombre}</div>}
        </div>
        <div className="field">
          <label htmlFor="descripcion">Descripcion</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={form.descripcion}
            onChange={handleChange}
            disabled={submitting}
          />
          {fieldErrors.descripcion && <div className="error-text">{fieldErrors.descripcion}</div>}
        </div>
        <div className="field">
          <label htmlFor="precio">Precio</label>
          <input
            id="precio"
            name="precio"
            type="number"
            step="0.01"
            value={form.precio}
            onChange={handleChange}
            disabled={submitting}
          />
          {fieldErrors.precio && <div className="error-text">{fieldErrors.precio}</div>}
        </div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Enviando..." : "Crear"}
        </button>
      </form>
    </div>
  );
}
