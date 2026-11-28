// Everything the app does with categories goes through here (same contract as productService).
import apiClient from "./apiClient";

const BASE = "/categories/";

const categoryService = {
  list: ({ signal } = {}) => apiClient.get(BASE, { signal }).then((r) => r.data),
  get: (id, { signal } = {}) => apiClient.get(`${BASE}${id}/`, { signal }).then((r) => r.data),
  create: (category) => apiClient.post(BASE, category).then((r) => r.data),
  update: (id, category) => apiClient.patch(`${BASE}${id}/`, category).then((r) => r.data),
  remove: (id) => apiClient.delete(`${BASE}${id}/`).then(() => undefined),
};

export default categoryService;
