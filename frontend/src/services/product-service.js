import api from "../api/axios";


export const getAllProducts = (page = 1) => api.get(`/products?page=${page}`);
export const getProduct = (id) => api.get(`/products/${id}`);
export const addProduct = (data) => api.post("/products", data);
export const updateProduct = (id, data) => api.put(`/products/${id}`, data);
export const deleteProduct = (id) => api.delete(`/products/${id}`);
