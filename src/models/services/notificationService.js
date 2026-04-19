import api from './api';

const notificationService = {
  /**
   * الحصول على قائمة الإشعارات
   */
  getNotifications: async (params = {}) => {
    try {
      const response = await api.get('/notifications', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحديد إشعار واحد كمقروء
   */
  markAsRead: async (id) => {
    try {
      const response = await api.patch(`/notifications/${id}/mark-read`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحديد جميع الإشعارات كمقروءة
   */
  markAllAsRead: async () => {
    try {
      const response = await api.patch('/notifications/mark-all-read');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * حذف إشعار
   */
  deleteNotification: async (id) => {
    try {
      const response = await api.delete(`/notifications/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على عدد الإشعارات غير المقروءة
   */
  getUnreadCount: async () => {
    try {
      const response = await api.get('/notifications/unread-count');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحديث تفضيلات الإشعارات
   */
  updatePreferences: async (data) => {
    try {
      const response = await api.put('/notifications/preferences', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default notificationService;
