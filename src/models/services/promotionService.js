import api from './api';

const promotionService = {
  /**
   * الحصول على قائمة العروض الترويجية
   */
  getPromotions: async (params = {}) => {
    try {
      const response = await api.get('/promotions', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * إنشاء عرض ترويجي جديد
   */
  createPromotion: async (data) => {
    try {
      const response = await api.post('/promotions', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحديث عرض ترويجي
   */
  updatePromotion: async (id, data) => {
    try {
      const response = await api.put(`/promotions/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * حذف عرض ترويجي
   */
  deletePromotion: async (id) => {
    try {
      const response = await api.delete(`/promotions/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على العروض الترويجية النشطة
   */
  getActivePromotions: async () => {
    try {
      const response = await api.get('/promotions/active');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default promotionService;
