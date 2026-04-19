import api from './api';

const subscriptionService = {
  /**
   * الحصول على قائمة خطط الاشتراك
   */
  getPlans: async () => {
    try {
      const response = await api.get('/subscriptions/plans');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على الاشتراك الحالي
   */
  getCurrentSubscription: async () => {
    try {
      const response = await api.get('/subscriptions/current');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الاشتراك في خطة
   */
  subscribe: async (planId, paymentData) => {
    try {
      const response = await api.post('/subscriptions/subscribe', {
        planId,
        paymentData,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * إلغاء الاشتراك
   */
  cancelSubscription: async () => {
    try {
      const response = await api.post('/subscriptions/cancel');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تجديد الاشتراك
   */
  renewSubscription: async () => {
    try {
      const response = await api.post('/subscriptions/renew');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default subscriptionService;
