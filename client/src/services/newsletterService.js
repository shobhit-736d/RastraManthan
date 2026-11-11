import api from './api';

export const newsletterService = {
  // Public
  subscribe: (data) => api.post('/newsletter/subscribe', data).then((res) => res.data),
  unsubscribe: (data) => api.post('/newsletter/unsubscribe', data).then((res) => res.data),

  // Admin
  getSubscribers: (params) => api.get('/admin/newsletter', { params }).then((res) => res.data),
};

