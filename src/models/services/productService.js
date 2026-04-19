import api from './api';

const productService = {
  /**
   * الحصول على قائمة المنتجات
   */
  getProducts: async (params = {}) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على منتج بواسطة المعرف
   */
  getProductById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * إنشاء منتج جديد
   */
  createProduct: async (data) => {
    try {
      const response = await api.post('/products', data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * تحديث منتج
   */
  updateProduct: async (id, data) => {
    try {
      const response = await api.put(`/products/${id}`, data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * حذف منتج
   */
  deleteProduct: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * الحصول على قائمة الفئات
   */
  getCategories: async () => {
    try {
      const response = await api.get('/products/categories');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * البحث عن المنتجات
   */
  searchProducts: async (query, params = {}) => {
    try {
      const response = await api.get('/products/search', {
        params: {
          q: query,
          ...params,
        },
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default productService;
