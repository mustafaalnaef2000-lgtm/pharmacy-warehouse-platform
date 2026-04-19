import api from './api';

const reviewService = {
  /**
   * إنشاء تقييم جديد
   */
  createReview: async (orderId, data) => {
    try {
      const response = await api.post(`/reviews/order/${orderId}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على التقييمات
   */
  getReviews: async (warehouseId, params = {}) => {
    try {
      const response = await api.get(`/reviews/warehouse/${warehouseId}`, {
        params,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الرد على تقييم
   */
  replyToReview: async (reviewId, reply) => {
    try {
      const response = await api.post(`/reviews/${reviewId}/reply`, {
        reply,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default reviewService;
