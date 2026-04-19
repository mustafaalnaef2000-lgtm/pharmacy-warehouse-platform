/**
 * الحصول على الأحرف الأولى من الاسم
 */
export const getInitials = (name) => {
  if (!name) return '';
  const parts = name.trim().split(' ');
  if (parts.length === 0) return '';
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

/**
 * دمج أسماء الفئات (CSS classes)
 */
export const classNames = (...classes) => {
  return classes
    .filter((cls) => {
      if (typeof cls === 'string') return cls.trim().length > 0;
      if (typeof cls === 'object' && cls !== null) {
        return Object.values(cls).some((value) => value === true);
      }
      return false;
    })
    .map((cls) => {
      if (typeof cls === 'string') return cls.trim();
      if (typeof cls === 'object') {
        return Object.keys(cls)
          .filter((key) => cls[key] === true)
          .join(' ');
      }
      return '';
    })
    .join(' ');
};

/**
 * التحقق من صحة البريد الإلكتروني
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * التحقق من صحة رقم الهاتف
 */
export const isValidPhone = (phone) => {
  const phoneRegex = /^[0-9\s\-\+\(\)]{7,}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

/**
 * توليد رقم الطلب الفريد
 */
export const generateOrderNumber = () => {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `ORD-${timestamp}-${random}`;
};

/**
 * تأخير العملة (Debounce)
 */
export const debounce = (fn, delay = 300) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      fn(...args);
    }, delay);
  };
};

/**
 * الحصول على امتداد الملف
 */
export const getFileExtension = (filename) => {
  if (!filename) return '';
  const parts = filename.split('.');
  if (parts.length === 1) return '';
  return parts[parts.length - 1].toLowerCase();
};

/**
 * التحقق من نوع الملف
 */
export const isValidFileType = (filename, allowedTypes = []) => {
  if (allowedTypes.length === 0) return true;
  const extension = getFileExtension(filename);
  return allowedTypes.includes(extension);
};

/**
 * تنسيق حجم الملف (بصيغة مقروءة)
 */
export const formatFileSize = (bytes) => {
  if (typeof bytes !== 'number' || bytes === 0) return '0 بايت';

  const k = 1024;
  const sizes = ['بايت', 'كيلوبايت', 'ميجابايت', 'جيجابايت', 'تيرابايت'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return (bytes / Math.pow(k, i)).toFixed(2) + ' ' + sizes[i];
};

/**
 * نسخ النص إلى الحافظة
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('خطأ في نسخ النص:', error);
    return false;
  }
};

/**
 * تحميل ملف
 */
export const downloadFile = (content, filename, mimeType = 'text/plain') => {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
};

/**
 * التحقق من اتصال الإنترنت
 */
export const isOnline = () => {
  return navigator.onLine;
};

/**
 * الحصول على معاملات URL
 */
export const getQueryParams = (search) => {
  const params = new URLSearchParams(search);
  const result = {};
  params.forEach((value, key) => {
    result[key] = value;
  });
  return result;
};

/**
 * إنشاء معاملات URL
 */
export const createQueryString = (params) => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') {
      searchParams.append(key, value);
    }
  });
  return searchParams.toString();
};

/**
 * التحقق من وجود القيمة في المصفوفة
 */
export const includes = (arr, value) => {
  if (!Array.isArray(arr)) return false;
  return arr.includes(value);
};

/**
 * إزالة العناصر المكررة من المصفوفة
 */
export const uniqueArray = (arr) => {
  if (!Array.isArray(arr)) return [];
  return [...new Set(arr)];
};

/**
 * ترتيب المصفوفة
 */
export const sortArray = (arr, key, order = 'asc') => {
  if (!Array.isArray(arr)) return [];
  return [...arr].sort((a, b) => {
    const valA = a[key];
    const valB = b[key];

    if (typeof valA === 'string') {
      return order === 'asc'
        ? valA.localeCompare(valB, 'ar')
        : valB.localeCompare(valA, 'ar');
    }

    if (order === 'asc') return valA - valB;
    return valB - valA;
  });
};

/**
 * تجميع المصفوفة بناءً على مفتاح
 */
export const groupBy = (arr, key) => {
  if (!Array.isArray(arr)) return {};
  return arr.reduce((result, item) => {
    const groupKey = item[key];
    if (!result[groupKey]) {
      result[groupKey] = [];
    }
    result[groupKey].push(item);
    return result;
  }, {});
};

/**
 * انتظار الوقت المحدد (بالميلي ثانية)
 */
export const sleep = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * التحقق من كون الكائن فارغاً
 */
export const isEmpty = (obj) => {
  if (obj === null || obj === undefined) return true;
  if (typeof obj === 'string') return obj.trim().length === 0;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
};

/**
 * دمج الكائنات
 */
export const mergeObjects = (target, ...sources) => {
  return Object.assign({}, target, ...sources);
};

/**
 * استنساخ الكائن بعمق (Deep Clone)
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof Array) return obj.map((item) => deepClone(item));
  if (obj instanceof Object) {
    const cloned = {};
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }
};

export default {
  getInitials,
  classNames,
  isValidEmail,
  isValidPhone,
  generateOrderNumber,
  debounce,
  getFileExtension,
  isValidFileType,
  formatFileSize,
  copyToClipboard,
  downloadFile,
  isOnline,
  getQueryParams,
  createQueryString,
  includes,
  uniqueArray,
  sortArray,
  groupBy,
  sleep,
  isEmpty,
  mergeObjects,
  deepClone,
};
