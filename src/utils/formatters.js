import { DEFAULT_CURRENCY, CURRENCY_SYMBOLS, ORDER_STATUSES } from './constants';

/**
 * تنسيق العملات
 */
export const formatCurrency = (amount, currency = DEFAULT_CURRENCY) => {
  const symbol = CURRENCY_SYMBOLS[currency] || currency;
  const formatted = new Intl.NumberFormat('ar-SA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${formatted} ${symbol}`;
};

/**
 * تنسيق التاريخ
 */
export const formatDate = (date) => {
  if (!date) return '';
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

/**
 * تنسيق التاريخ والوقت
 */
export const formatDateTime = (date) => {
  if (!date) return '';
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

/**
 * تنسيق رقم الهاتف
 */
export const formatPhone = (phone) => {
  if (!phone) return '';
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  if (cleaned.length === 12) {
    return `+${cleaned.slice(0, 2)}-${cleaned.slice(2, 5)}-${cleaned.slice(5, 8)}-${cleaned.slice(8)}`;
  }
  return phone;
};

/**
 * الحصول على لون حالة الطلب
 */
export const getStatusColor = (status) => {
  const statusObj = Object.values(ORDER_STATUSES).find(
    (s) => s.key === status
  );
  return statusObj?.color || '#95A5A6';
};

/**
 * الحصول على تسمية حالة الطلب
 */
export const getStatusLabel = (status) => {
  const statusObj = Object.values(ORDER_STATUSES).find(
    (s) => s.key === status
  );
  return statusObj?.label || status;
};

/**
 * اختصار النص
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
};

/**
 * تنسيق نسبة مئوية
 */
export const formatPercentage = (value, decimals = 0) => {
  if (typeof value !== 'number') return '';
  return `${value.toFixed(decimals)}%`;
};

/**
 * تنسيق الأرقام الكبيرة (مثل عدد المبيعات)
 */
export const formatNumber = (num) => {
  if (typeof num !== 'number') return '';
  return new Intl.NumberFormat('ar-SA').format(num);
};

/**
 * تحويل البادئة واللاحقة من English إلى Arabic
 */
export const formatTimeAgo = (date) => {
  if (!date) return '';
  const now = new Date();
  const dateObj = new Date(date);
  const seconds = Math.floor((now - dateObj) / 1000);

  if (seconds < 60) return `قبل ${seconds} ثانية`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `قبل ${minutes} دقيقة`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `قبل ${hours} ساعة`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `قبل ${days} يوم`;
  const months = Math.floor(days / 30);
  if (months < 12) return `قبل ${months} شهر`;
  const years = Math.floor(months / 12);
  return `قبل ${years} سنة`;
};

/**
 * تنسيق حجم الملف
 */
export const formatFileSize = (bytes) => {
  if (typeof bytes !== 'number' || bytes === 0) return '0 بايت';

  const k = 1024;
  const sizes = ['بايت', 'كيلوبايت', 'ميجابايت', 'جيجابايت'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = (bytes / Math.pow(k, i)).toFixed(2);

  return `${value} ${sizes[i]}`;
};

/**
 * تنسيق عنوان (اجعل الحرف الأول كبير)
 */
export const formatTitle = (text) => {
  if (!text) return '';
  return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
};

/**
 * تنسيق الاسم الكامل
 */
export const formatFullName = (firstName, lastName) => {
  return `${firstName || ''} ${lastName || ''}`.trim();
};

/**
 * تنسيق البريد الإلكتروني (إخفاء جزء منه)
 */
export const formatEmailForDisplay = (email) => {
  if (!email) return '';
  const [local, domain] = email.split('@');
  if (!local || local.length <= 2) return email;
  const visible = local.substring(0, 2);
  const hidden = '*'.repeat(Math.max(local.length - 2, 3));
  return `${visible}${hidden}@${domain}`;
};

export default {
  formatCurrency,
  formatDate,
  formatDateTime,
  formatPhone,
  formatPercentage,
  formatNumber,
  formatTimeAgo,
  formatFileSize,
  formatTitle,
  formatFullName,
  formatEmailForDisplay,
  getStatusColor,
  getStatusLabel,
  truncateText,
};
