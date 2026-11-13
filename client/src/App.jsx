import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import ProductoList from "./pages/ProductoList";
import ProductoForm from "./pages/ProductoForm";

export default function App() {
  return (
    <div className="container">
      <nav>
        <Link to="/">Productos</Link>
        <Link to="/nuevo">Nuevo producto</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ProductoList />} />
        <Route path="/nuevo" element={<ProductoForm />} />
      </Routes>
    </div>
  );
}
