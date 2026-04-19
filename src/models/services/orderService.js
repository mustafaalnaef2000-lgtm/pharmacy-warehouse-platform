import api from './api';

const orderService = {
  /**
   * إنشاء طلب جديد
   */
  createOrder: async (data) => {
    try {
      const response = await api.post('/orders', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على قائمة الطلبات
   */
  getOrders: async (params = {}) => {
    try {
      const response = await api.get('/orders', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على طلب بواسطة المعرف
   */
  getOrderById: async (id) => {
    try {
      const response = await api.get(`/orders/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحديث حالة الطلب
   */
  updateOrderStatus: async (id, status, reason = '') => {
    try {
      const response = await api.patch(`/orders/${id}/status`, {
        status,
        reason,
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * إلغاء الطلب
   */
  cancelOrder: async (id) => {
    try {
      const response = await api.post(`/orders/${id}/cancel`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على إحصائيات الطلبات
   */
  getOrderStats: async () => {
    try {
      const response = await api.get('/orders/stats');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default orderService;
