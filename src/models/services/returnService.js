import api from './api';

const returnService = {
  /**
   * طلب استرجاع منتج
   */
  createReturn: async (orderId, data) => {
    try {
      const response = await api.post(`/returns/order/${orderId}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على قائمة طلبات الاسترجاع
   */
  getReturns: async (params = {}) => {
    try {
      const response = await api.get('/returns', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحديث حالة طلب الاسترجاع
   */
  updateReturnStatus: async (id, status) => {
    try {
      const response = await api.patch(`/returns/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default returnService;
