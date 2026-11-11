import api from './api';

export const articleService = {
  // Public
  getArticles: (params) => api.get('/articles', { params }).then((res) => res.data),
  getArticleBySlug: (slug) => api.get(`/articles/${slug}`).then((res) => res.data),
  getRelatedArticles: (id) => api.get(`/articles/${id}/related`).then((res) => res.data),
  getTrendingArticles: (limit = 6) => api.get('/trending', { params: { limit } }).then((res) => res.data),
  searchArticles: (params) => api.get('/search', { params }).then((res) => res.data),
  recordView: (id, lang) => api.post(`/articles/${id}/view`, { lang }).then((res) => res.data),
  getComments: (articleId) => api.get(`/articles/${articleId}/comments`).then((res) => res.data),
  postComment: (articleId, data) => api.post(`/articles/${articleId}/comments`, data).then((res) => res.data),

  // Admin
  getAdminArticles: (params) => api.get('/admin/articles', { params }).then((res) => res.data),
  createArticle: (data) => api.post('/admin/articles', data).then((res) => res.data),
  updateArticle: (id, data) => api.put(`/admin/articles/${id}`, data).then((res) => res.data),
  deleteArticle: (id) => api.delete(`/admin/articles/${id}`).then((res) => res.data),
};

