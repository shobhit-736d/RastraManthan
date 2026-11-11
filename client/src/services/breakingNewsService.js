import api from './api';

export const breakingNewsService = {
  // Public
  getActiveBreakingNews: () => api.get('/breaking-news').then((res) => res.data),

  // Admin
  getAllBreakingNews: () => api.get('/admin/breaking-news').then((res) => res.data),
  createBreakingNews: (data) => api.post('/admin/breaking-news', data).then((res) => res.data),
  updateBreakingNews: (id, data) => api.put(`/admin/breaking-news/${id}`, data).then((res) => res.data),
  toggleBreakingNews: (id) => api.patch(`/admin/breaking-news/${id}/toggle`).then((res) => res.data),
  deleteBreakingNews: (id) => api.delete(`/admin/breaking-news/${id}`).then((res) => res.data),
};

