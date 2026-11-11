import api from './api';

export const adService = {
  // Public
  getAdsByPlacement: (placement) => api.get(`/ads/${placement}`).then((res) => res.data),
  recordClick: (id) => api.post(`/ads/${id}/click`).then((res) => res.data),

  // Admin
  getAllAds: () => api.get('/admin/ads').then((res) => res.data),
  createAd: (data) => api.post('/admin/ads', data).then((res) => res.data),
  updateAd: (id, data) => api.put(`/admin/ads/${id}`, data).then((res) => res.data),
  deleteAd: (id) => api.delete(`/admin/ads/${id}`).then((res) => res.data),
};

