import apiClient from "./apiClient";

const productModel = {
  getAll: () => apiClient.get("/products"),

  getById: (id) => apiClient.get(`/products/${id}`),

  search: (name) => apiClient.get(`/products/search?name=${name}`),

  getImage: (id) =>
    apiClient.get(`/product/${id}/image`, { responseType: "blob" }),

  create: (formData) =>
    apiClient.post("/product", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  update: (id, formData) =>
    apiClient.put(`/product/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  delete: (id) => apiClient.delete(`/product/${id}`),
};

export default productModel;
