import api from './api';

export const videoService = {
  // Public
  getVideos: (params) => api.get('/videos', { params }).then((res) => res.data),

  // Admin
  createVideo: (data) => api.post('/admin/videos', data).then((res) => res.data),
  updateVideo: (id, data) => api.put(`/admin/videos/${id}`, data).then((res) => res.data),
  deleteVideo: (id) => api.delete(`/admin/videos/${id}`).then((res) => res.data),
  syncYouTube: () => api.post('/admin/videos/sync').then((res) => res.data),
};

