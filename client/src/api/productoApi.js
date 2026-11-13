import axios from "axios";

// Direccion base UNA sola vez: viene de variable de entorno.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

export const productoApi = {
  list: (signal) => api.get("/productos/", { signal }),
  create: (data) => api.post("/productos/", data),
  remove: (id) => api.delete(`/productos/${id}/`),
};
