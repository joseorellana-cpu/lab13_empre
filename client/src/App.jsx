import { Link, NavLink, Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage/CatalogPage";
import ProductFormPage from "./pages/ProductFormPage/ProductFormPage";

export default function App() {
  return (
    <>
      <header className="topbar">
        <Link to="/" className="brand">
          Tienda Tecsup
        </Link>
        <nav>
          <NavLink to="/" end>
            Catálogo
          </NavLink>
          <NavLink to="/productos/nuevo">Nuevo producto</NavLink>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/productos/nuevo" element={<ProductFormPage />} />
          <Route path="/productos/:id/editar" element={<ProductFormPage />} />
          <Route
            path="*"
            element={
              <p className="empty">
                Página no encontrada. <Link to="/">Ir al catálogo</Link>
              </p>
            }
          />
        </Routes>
      </main>
    </>
  );
}
