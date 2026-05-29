import api from './axios';

export const getProducts = async (params) => {
  // params could be { category, minPrice, maxPrice, rating, inStock, search, sort, page }
  const response = await api.get('/products', { params });
  return response.data;
};

export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

export const addReview = async (id, data) => {
  const response = await api.post(`/products/${id}/reviews`, data);
  return response.data;
};
