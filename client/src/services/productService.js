// Everything the app does with products goes through here. Each function returns the DATA (response.data),
// never the whole Axios response, so the pages do not depend on how Axios answers.
import apiClient from "./apiClient";

const BASE = "/products/";

// With an image file the product travels as multipart/form-data; without it, as JSON.
function toPayload(product) {
  if (!(product.image instanceof File)) {
    const { image, ...rest } = product;
    return rest;
  }
  const form = new FormData();
  Object.entries(product).forEach(([key, value]) => {
    if (value !== undefined && value !== null) form.append(key, value);
  });
  return form;
}

const productService = {
  /** GET /products/ (optionally ?category=<id>) -> array of products with the category nested. */
  list: ({ category, signal } = {}) =>
    apiClient.get(BASE, { params: category ? { category } : undefined, signal }).then((r) => r.data),

  /** GET /products/<id>/ -> one product. */
  get: (id, { signal } = {}) => apiClient.get(`${BASE}${id}/`, { signal }).then((r) => r.data),

  /** POST /products/ -> the created product. */
  create: (product) => apiClient.post(BASE, toPayload(product)).then((r) => r.data),

  /** PATCH /products/<id>/ -> the updated product (only the fields sent change). */
  update: (id, product) => apiClient.patch(`${BASE}${id}/`, toPayload(product)).then((r) => r.data),

  /** DELETE /products/<id>/ -> nothing. */
  remove: (id) => apiClient.delete(`${BASE}${id}/`).then(() => undefined),
};

export default productService;
