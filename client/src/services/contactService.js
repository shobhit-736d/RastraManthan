import api from './api';

export const contactService = {
  // Public: Send contact message to newsroom
  submitMessage: async (payload) => {
    const res = await api.post('/contact', payload);
    return res.data;
  },

  // Admin: Get all contact messages
  getMessages: async (params = {}) => {
    const res = await api.get('/admin/contact-messages', { params });
    return res.data;
  },

  // Admin: Get single message
  getMessageById: async (id) => {
    const res = await api.get(`/admin/contact-messages/${id}`);
    return res.data;
  },

  // Admin: Update status / notes
  updateStatus: async (id, payload) => {
    const res = await api.put(`/admin/contact-messages/${id}`, payload);
    return res.data;
  },

  // Admin: Delete message
  deleteMessage: async (id) => {
    const res = await api.delete(`/admin/contact-messages/${id}`);
    return res.data;
  },
};

