// The ONLY Axios instance of the app. The API's base address is configured here, once (VITE_API_URL in .env).
// Components never import axios: they call the services (productService, categoryService).
import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: { Accept: "application/json" },
});

export default apiClient;
