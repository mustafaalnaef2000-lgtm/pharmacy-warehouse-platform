/**
 * ثوابت التطبيق
 */

// حالات الطلب
export const ORDER_STATUSES = {
  PENDING: {
    key: 'pending',
    label: 'قيد الانتظار',
    color: '#F39C12',
  },
  CONFIRMED: {
    key: 'confirmed',
    label: 'مؤكد',
    color: '#3498DB',
  },
  PROCESSING: {
    key: 'processing',
    label: 'قيد المعالجة',
    color: '#9B59B6',
  },
  SHIPPED: {
    key: 'shipped',
    label: 'مرسل',
    color: '#2980B9',
  },
  DELIVERED: {
    key: 'delivered',
    label: 'تم التسليم',
    color: '#27AE60',
  },
  CANCELLED: {
    key: 'cancelled',
    label: 'ملغي',
    color: '#E74C3C',
  },
  RETURNED: {
    key: 'returned',
    label: 'مرجوع',
    color: '#95A5A6',
  },
};

// أدوار المستخدم
export const USER_ROLES = {
  ADMIN: 'admin',
  WAREHOUSE_MANAGER: 'warehouse_manager',
  PHARMACY_OWNER: 'pharmacy_owner',
  SALES_REP: 'sales_rep',
  CUSTOMER: 'customer',
};

// خطط الاشتراك
export const SUBSCRIPTION_PLANS = {
  BASIC: {
    id: 'basic',
    name: 'أساسي',
    price: 99.99,
    period: 'شهري',
    features: [
      'الإدارة الأساسية',
      'المبيعات المحدودة',
      'دعم البريد الإلكتروني',
    ],
  },
  PROFESSIONAL: {
    id: 'professional',
    name: 'احترافي',
    price: 199.99,
    period: 'شهري',
    features: [
      'إدارة متقدمة',
      'مبيعات غير محدودة',
      'دعم الهاتف',
      'تحليلات مخصصة',
    ],
  },
  ENTERPRISE: {
    id: 'enterprise',
    name: 'مؤسسي',
    price: 499.99,
    period: 'شهري',
    features: [
      'إدارة شاملة',
      'مبيعات غير محدودة',
      'دعم VIP',
      'تحليلات متقدمة',
      'API مخصص',
    ],
  },
};

// فئات المنتجات
export const PRODUCT_CATEGORIES = [
  { id: 1, name: 'الأدوية', slug: 'medicines' },
  { id: 2, name: 'الفيتامينات', slug: 'vitamins' },
  { id: 3, name: 'مستحضرات العناية', slug: 'skincare' },
  { id: 4, name: 'معدات طبية', slug: 'medical-equipment' },
  { id: 5, name: 'المكملات الغذائية', slug: 'supplements' },
  { id: 6, name: 'منتجات النظافة', slug: 'hygiene' },
];

// أشكال المنتجات
export const PRODUCT_FORMS = [
  { id: 1, name: 'أقراص', slug: 'tablets' },
  { id: 2, name: 'كبسولات', slug: 'capsules' },
  { id: 3, name: 'محاليل', slug: 'solutions' },
  { id: 4, name: 'مراهم', slug: 'ointments' },
  { id: 5, name: 'حقن', slug: 'injections' },
  { id: 6, name: 'بخاخات', slug: 'sprays' },
  { id: 7, name: 'قطرات', slug: 'drops' },
];

// إعدادات الترقيم
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 10,
  DEFAULT_LIMIT: 50,
  MAX_PAGE_SIZE: 100,
};

// رسائل الخطأ
export const ERROR_MESSAGES = {
  INVALID_EMAIL: 'البريد الإلكتروني غير صحيح',
  INVALID_PASSWORD: 'كلمة المرور غير صحيحة',
  INVALID_PHONE: 'رقم الهاتف غير صحيح',
  USER_NOT_FOUND: 'المستخدم غير موجود',
  USER_ALREADY_EXISTS: 'المستخدم موجود بالفعل',
  UNAUTHORIZED: 'غير مصرح',
  FORBIDDEN: 'ممنوع',
  NOT_FOUND: 'غير موجود',
  SERVER_ERROR: 'خطأ في الخادم',
  NETWORK_ERROR: 'خطأ في الاتصال',
  VALIDATION_ERROR: 'خطأ في التحقق من البيانات',
  CART_EMPTY: 'السلة فارغة',
  PRODUCT_OUT_OF_STOCK: 'المنتج غير متوفر',
  INSUFFICIENT_INVENTORY: 'المخزون غير كافي',
};

// الرسائل الناجحة
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'تم تسجيل الدخول بنجاح',
  REGISTER_SUCCESS: 'تم التسجيل بنجاح',
  LOGOUT_SUCCESS: 'تم تسجيل الخروج بنجاح',
  PROFILE_UPDATED: 'تم تحديث الملف الشخصي بنجاح',
  PASSWORD_CHANGED: 'تم تغيير كلمة المرور بنجاح',
  ORDER_CREATED: 'تم إنشاء الطلب بنجاح',
  ORDER_CANCELLED: 'تم إلغاء الطلب بنجاح',
  PRODUCT_ADDED: 'تم إضافة المنتج بنجاح',
  PRODUCT_UPDATED: 'تم تحديث المنتج بنجاح',
  PRODUCT_DELETED: 'تم حذف المنتج بنجاح',
};

// حالات الفاتورة
export const INVOICE_STATUSES = {
  DRAFT: { key: 'draft', label: 'مسودة', color: '#95A5A6' },
  ISSUED: { key: 'issued', label: 'صادرة', color: '#3498DB' },
  PAID: { key: 'paid', label: 'مدفوعة', color: '#27AE60' },
  OVERDUE: { key: 'overdue', label: 'متأخرة', color: '#E74C3C' },
  CANCELLED: { key: 'cancelled', label: 'ملغاة', color: '#7F8C8D' },
};

// حالات طلب الاسترجاع
export const RETURN_STATUSES = {
  REQUESTED: { key: 'requested', label: 'مطلوب', color: '#F39C12' },
  APPROVED: { key: 'approved', label: 'موافق عليه', color: '#3498DB' },
  REJECTED: { key: 'rejected', label: 'مرفوض', color: '#E74C3C' },
  RECEIVED: { key: 'received', label: 'تم الاستقبال', color: '#2980B9' },
  PROCESSED: { key: 'processed', label: 'معالج', color: '#27AE60' },
};

// فترات الصلاحية
export const VALIDITY_PERIODS = [
  { id: 1, label: 'أسبوع', days: 7 },
  { id: 2, label: 'شهر', days: 30 },
  { id: 3, label: 'ثلاثة أشهر', days: 90 },
  { id: 4, label: 'ستة أشهر', days: 180 },
  { id: 5, label: 'سنة', days: 365 },
];

// الصور الافتراضية
export const DEFAULT_IMAGES = {
  PRODUCT: '/images/product-placeholder.png',
  WAREHOUSE: '/images/warehouse-placeholder.png',
  USER: '/images/user-placeholder.png',
  PHARMACY: '/images/pharmacy-placeholder.png',
};

// رموز العملات
export const CURRENCY_SYMBOLS = {
  SAR: '﷼',
  USD: '$',
  EUR: '€',
  AED: 'د.إ',
  KWD: 'د.ك',
  QAR: 'ر.ق',
  BHD: 'د.ب',
  OMR: 'ر.ع.',
  JOD: 'د.ا',
};

// العملة الافتراضية
export const DEFAULT_CURRENCY = 'SAR';

export default {
  ORDER_STATUSES,
  USER_ROLES,
  SUBSCRIPTION_PLANS,
  PRODUCT_CATEGORIES,
  PRODUCT_FORMS,
  PAGINATION,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  INVOICE_STATUSES,
  RETURN_STATUSES,
  VALIDITY_PERIODS,
  DEFAULT_IMAGES,
  CURRENCY_SYMBOLS,
  DEFAULT_CURRENCY,
};
