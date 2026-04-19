import api from './api';

const invoiceService = {
  /**
   * الحصول على قائمة الفواتير
   */
  getInvoices: async (params = {}) => {
    try {
      const response = await api.get('/invoices', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على فاتورة بواسطة المعرف
   */
  getInvoiceById: async (id) => {
    try {
      const response = await api.get(`/invoices/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحميل الفاتورة بصيغة PDF
   */
  downloadInvoicePDF: async (id) => {
    try {
      const response = await api.get(`/invoices/${id}/download`, {
        responseType: 'blob',
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * إرسال الفاتورة عبر البريد الإلكتروني
   */
  sendInvoiceEmail: async (id) => {
    try {
      const response = await api.post(`/invoices/${id}/send-email`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default invoiceService;
