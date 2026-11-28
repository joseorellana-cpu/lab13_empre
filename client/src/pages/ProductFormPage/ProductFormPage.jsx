import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import categoryService from "../../services/categoryService";
import productService from "../../services/productService";
import { getErrorMessage, getFieldErrors } from "../../utils/getErrorMessage";

const EMPTY = { name: "", description: "", price: "", stock: "0", category_id: "", image: null };

// Create (/productos/nuevo) and edit (/productos/:id/editar) with the same form and the same services.
// Controlled form; the category list is loaded from the API; on success it goes back to the catalog.
export default function ProductFormPage() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setLoading(true);
    const requests = [categoryService.list({ signal })];
    if (editing) requests.push(productService.get(id, { signal }));

    Promise.all(requests)
      .then(([categoryList, product]) => {
        setCategories(categoryList);
        setForm(
          product
            ? {
                name: product.name,
                description: product.description,
                price: product.price,
                stock: String(product.stock),
                category_id: String(product.category.id),
                image: null,
              }
            : EMPTY
        );
        setLoading(false);
      })
      .catch((err) => {
        if (signal.aborted) return;
        setLoadError(getErrorMessage(err));
        setLoading(false);
      });
    return () => controller.abort();
  }, [id, editing]);

  function handleChange(event) {
    const { name, value, files } = event.target;
    setForm((current) => ({ ...current, [name]: files ? files[0] ?? null : value }));
    // The person is correcting this field: its old error message goes away.
    setFieldErrors((current) => {
      if (!current[name]) return current;
      const { [name]: _fixed, ...rest } = current;
      return rest;
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    const payload = {
      name: form.name,
      description: form.description,
      price: form.price,
      stock: form.stock === "" ? 0 : Number(form.stock),
      category_id: form.category_id,
      image: form.image,
    };
    try {
      if (editing) await productService.update(id, payload);
      else await productService.create(payload);
      navigate("/"); // back to the catalog, which loads again without reloading the page
    } catch (err) {
      setError(getErrorMessage(err));
      setFieldErrors(getFieldErrors(err));
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="card">
        <div className="spinner" role="status" aria-label="Cargando" />
      </div>
    );
  }
  if (loadError) {
    return (
      <div className="card error-box" role="alert">
        {loadError} <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div className="card form-card">
      <h1>{editing ? "Editar producto" : "Nuevo producto"}</h1>
      {error && (
        <div className="error-box" role="alert">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Nombre</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} disabled={submitting} />
          {fieldErrors.name && <div className="error-text">{fieldErrors.name}</div>}
        </div>
        <div className="field">
          <label htmlFor="category_id">Categoría</label>
          <select id="category_id" name="category_id" value={form.category_id} onChange={handleChange} disabled={submitting}>
            <option value="">— Elige una categoría —</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          {fieldErrors.category_id && <div className="error-text">{fieldErrors.category_id}</div>}
        </div>
        <div className="field">
          <label htmlFor="description">Descripción</label>
          <textarea id="description" name="description" value={form.description} onChange={handleChange} disabled={submitting} />
        </div>
        <div className="field-row">
          <div className="field">
            <label htmlFor="price">Precio (S/)</label>
            <input id="price" name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} disabled={submitting} />
            {fieldErrors.price && <div className="error-text">{fieldErrors.price}</div>}
          </div>
          <div className="field">
            <label htmlFor="stock">Existencias</label>
            <input id="stock" name="stock" type="number" min="0" value={form.stock} onChange={handleChange} disabled={submitting} />
            {fieldErrors.stock && <div className="error-text">{fieldErrors.stock}</div>}
          </div>
        </div>
        <div className="field">
          <label htmlFor="image">
            Imagen {editing && <span className="muted">(déjala vacía para conservar la actual)</span>}
          </label>
          <input id="image" name="image" type="file" accept="image/*" onChange={handleChange} disabled={submitting} />
          {fieldErrors.image && <div className="error-text">{fieldErrors.image}</div>}
        </div>
        <div className="form-actions">
          <Link className="btn btn-secondary" to="/">
            Cancelar
          </Link>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Guardando…" : editing ? "Guardar cambios" : "Crear producto"}
          </button>
        </div>
      </form>
    </div>
  );
}
