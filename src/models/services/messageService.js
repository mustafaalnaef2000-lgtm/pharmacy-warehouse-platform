import api from './api';

const messageService = {
  /**
   * الحصول على الرسائل
   */
  getMessages: async (orderId, params = {}) => {
    try {
      const response = await api.get(`/messages/order/${orderId}`, { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * إرسال رسالة
   */
  sendMessage: async (orderId, message) => {
    try {
      const response = await api.post(`/messages/order/${orderId}`, {
        message,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default messageService;
