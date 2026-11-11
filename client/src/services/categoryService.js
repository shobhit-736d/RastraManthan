import api from './api';

export const categoryService = {
  // Public
  getCategories: () => api.get('/categories').then((res) => res.data),
  getCategoryArticles: (slug, params) => api.get(`/categories/${slug}/articles`, { params }).then((res) => res.data),

  // Admin
  getAdminCategories: () => api.get('/admin/categories').then((res) => res.data),
  createCategory: (data) => api.post('/admin/categories', data).then((res) => res.data),
  updateCategory: (id, data) => api.put(`/admin/categories/${id}`, data).then((res) => res.data),
  deleteCategory: (id) => api.delete(`/admin/categories/${id}`).then((res) => res.data),
};

