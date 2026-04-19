import api from './api';

/**
 * خدمة المصادقة (وضع تجريبي - Mock Auth)
 * --------------------------------------
 * ملاحظة: لا يوجد خادم خلفي حقيقي. يتم حفظ الحسابات والجلسات في localStorage
 * لتمكين تجربة كاملة بدون backend. يمكن استبدال هذا الملف لاحقاً بخدمة حقيقية.
 */

const USERS_KEY = 'mockUsers';
const CURRENT_USER_KEY = 'user';
const TOKEN_KEY = 'authToken';

// حسابات تجريبية جاهزة (تُزرع تلقائياً عند أول تشغيل)
const DEMO_ACCOUNTS = [
  {
    id: 'demo-admin-1',
    type: 'admin',
    email: 'admin@demo.com',
    password: 'admin123',
    businessName: 'مدير النظام',
    phone: '+966500000001',
    city: 'الرياض',
    district: 'العليا',
    licenseNumber: 'ADM-0001',
    status: 'active',
    subscription: { plan: 'platinum', status: 'active' },
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'demo-pharmacy-1',
    type: 'pharmacy',
    email: 'pharmacy@demo.com',
    password: 'pharmacy123',
    businessName: 'صيدلية الشفاء',
    phone: '+966500000002',
    city: 'الرياض',
    district: 'النخيل',
    licenseNumber: 'PH-12345',
    status: 'active',
    subscription: { plan: 'gold', status: 'active' },
    createdAt: '2026-01-02T00:00:00.000Z',
  },
  {
    id: 'demo-warehouse-1',
    type: 'warehouse',
    email: 'warehouse@demo.com',
    password: 'warehouse123',
    businessName: 'مستودع الدواء المتحد',
    phone: '+966500000003',
    city: 'جدة',
    district: 'الروضة',
    licenseNumber: 'WH-98765',
    status: 'active',
    subscription: { plan: 'gold', status: 'active' },
    createdAt: '2026-01-03T00:00:00.000Z',
  },
];

const loadUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // ignore and reseed
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(DEMO_ACCOUNTS));
  return [...DEMO_ACCOUNTS];
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const sanitize = (user) => {
  if (!user) return null;
  const { password, ...safe } = user;
  return safe;
};

const makeToken = (user) =>
  `mock.${btoa(unescape(encodeURIComponent(user.id)))}.${Date.now()}`;

// تأكد من زرع الحسابات التجريبية عند تحميل الملف
loadUsers();

const authService = {
  /**
   * الحسابات التجريبية (للعرض في صفحة الدخول)
   */
  demoAccounts: DEMO_ACCOUNTS.map(({ password, ...u }) => ({
    ...u,
    password: DEMO_ACCOUNTS.find((d) => d.id === u.id).password,
  })),

  /**
   * تسجيل الدخول
   */
  login: async (email, password) => {
    await new Promise((r) => setTimeout(r, 300));
    const users = loadUsers();
    const user = users.find(
      (u) =>
        u.email.trim().toLowerCase() === String(email).trim().toLowerCase() &&
        u.password === password
    );
    if (!user) {
      const err = new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
      err.status = 401;
      throw err;
    }
    if (user.status === 'pending') {
      const err = new Error('الحساب قيد المراجعة من الإدارة');
      err.status = 403;
      throw err;
    }
    const token = makeToken(user);
    const safeUser = sanitize(user);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return { token, user: safeUser };
  },

  /**
   * التسجيل (إنشاء حساب جديد)
   */
  register: async (data) => {
    await new Promise((r) => setTimeout(r, 500));
    const users = loadUsers();

    const email = String(data.email || '').trim().toLowerCase();
    if (!email || !data.password) {
      const err = new Error('البريد الإلكتروني وكلمة المرور مطلوبان');
      err.status = 400;
      throw err;
    }

    if (users.some((u) => u.email.toLowerCase() === email)) {
      const err = new Error('هذا البريد الإلكتروني مسجّل مسبقاً');
      err.status = 409;
      throw err;
    }

    const type = data.accountType === 'warehouse' ? 'warehouse' : 'pharmacy';

    // ملف الترخيص (File) لا يمكن تخزينه في localStorage - نحفظ بياناته الوصفية فقط
    const licenseFileMeta = data.licenseFile
      ? {
          name: data.licenseFile.name,
          size: data.licenseFile.size,
          type: data.licenseFile.type,
        }
      : null;

    const newUser = {
      id: `user-${Date.now()}`,
      type,
      email,
      password: data.password,
      businessName: data.businessName || '',
      phone: data.phone || '',
      city: data.city || '',
      district: data.district || '',
      licenseNumber: data.licenseNumber || '',
      licenseFile: licenseFileMeta,
      status: 'active', // في الوضع التجريبي الحساب مفعّل مباشرة
      subscription: { plan: 'trial', status: 'active' },
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const token = makeToken(newUser);
    const safeUser = sanitize(newUser);
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return { token, user: safeUser, message: 'تم إنشاء الحساب بنجاح' };
  },

  /**
   * تسجيل الخروج
   */
  logout: async () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
    return { success: true };
  },

  /**
   * طلب إعادة تعيين كلمة المرور
   */
  forgotPassword: async (email) => {
    await new Promise((r) => setTimeout(r, 300));
    const users = loadUsers();
    const exists = users.some(
      (u) => u.email.toLowerCase() === String(email).trim().toLowerCase()
    );
    // لا نكشف وجود البريد من عدمه
    return {
      success: true,
      message: exists
        ? 'تم إرسال رابط إعادة التعيين إلى بريدك الإلكتروني'
        : 'إذا كان البريد مسجّلاً، سيتم إرسال رابط إعادة التعيين',
    };
  },

  /**
   * إعادة تعيين كلمة المرور
   */
  resetPassword: async (token, password) => {
    await new Promise((r) => setTimeout(r, 300));
    return { success: true, message: 'تم تحديث كلمة المرور' };
  },

  /**
   * الحصول على بيانات الملف الشخصي
   */
  getProfile: async () => {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) {
      const err = new Error('غير مسجل الدخول');
      err.status = 401;
      throw err;
    }
    return { user: JSON.parse(raw) };
  },

  /**
   * تحديث بيانات الملف الشخصي
   */
  updateProfile: async (data) => {
    await new Promise((r) => setTimeout(r, 300));
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) {
      const err = new Error('غير مسجل الدخول');
      err.status = 401;
      throw err;
    }
    const current = JSON.parse(raw);
    const users = loadUsers();
    const idx = users.findIndex((u) => u.id === current.id);
    if (idx === -1) {
      const err = new Error('المستخدم غير موجود');
      err.status = 404;
      throw err;
    }
    const updated = { ...users[idx], ...data, id: current.id, email: users[idx].email, password: users[idx].password };
    users[idx] = updated;
    saveUsers(users);
    const safeUser = sanitize(updated);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return { user: safeUser };
  },

  /**
   * تغيير كلمة المرور
   */
  changePassword: async (data) => {
    await new Promise((r) => setTimeout(r, 300));
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    if (!raw) {
      const err = new Error('غير مسجل الدخول');
      err.status = 401;
      throw err;
    }
    const current = JSON.parse(raw);
    const users = loadUsers();
    const idx = users.findIndex((u) => u.id === current.id);
    if (idx === -1 || users[idx].password !== data.currentPassword) {
      const err = new Error('كلمة المرور الحالية غير صحيحة');
      err.status = 400;
      throw err;
    }
    users[idx].password = data.newPassword;
    saveUsers(users);
    return { success: true, message: 'تم تغيير كلمة المرور' };
  },

  /**
   * إعادة ضبط الحسابات التجريبية (مفيدة في التطوير)
   */
  resetDemoData: () => {
    localStorage.removeItem(USERS_KEY);
    loadUsers();
  },
};

export default authService;
