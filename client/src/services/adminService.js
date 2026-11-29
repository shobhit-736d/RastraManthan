import api from './api';

export const adminService = {
  // Dashboard Analytics
  getDashboardAnalytics: () => api.get('/admin/analytics/dashboard').then((res) => res.data),

  // Media Library
  getMedia: (params) => api.get('/admin/media', { params }).then((res) => res.data),
  uploadMedia: (formData) =>
    api.post('/admin/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((res) => res.data),
  deleteMedia: (id) => api.delete(`/admin/media/${id}`).then((res) => res.data),

  // Authors
  getAuthors: () => api.get('/authors').then((res) => res.data),
  getAdminAuthors: () => api.get('/admin/authors').then((res) => res.data),
  createAuthor: (data) => api.post('/admin/authors', data).then((res) => res.data),
  updateAuthor: (id, data) => api.put(`/admin/authors/${id}`, data).then((res) => res.data),
  deleteAuthor: (id) => api.delete(`/admin/authors/${id}`).then((res) => res.data),

  // Own Credentials & Profile (All Roles)
  updateOwnCredentials: (data) => api.put('/auth/credentials', data).then((res) => res.data),
  changePassword: (data) => api.post('/auth/change-password', data).then((res) => res.data),

  // Staff Users (Super Admin)
  getUsers: () => api.get('/admin/users').then((res) => res.data),
  createUser: (data) => api.post('/admin/users', data).then((res) => res.data),
  updateUser: (id, data) => api.patch(`/admin/users/${id}`, data).then((res) => res.data),

  // Site Settings
  getSettings: () => api.get('/settings').then((res) => res.data),
  updateSettings: (data) => api.put('/admin/settings', data).then((res) => res.data),

  // Comments moderation
  getComments: (params) => api.get('/admin/comments', { params }).then((res) => res.data),
  updateCommentStatus: (id, status) => api.patch(`/admin/comments/${id}/status`, { status }).then((res) => res.data),
  deleteComment: (id) => api.delete(`/admin/comments/${id}`).then((res) => res.data),
};

