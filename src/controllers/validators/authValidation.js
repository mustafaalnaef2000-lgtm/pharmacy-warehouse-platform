import * as yup from 'yup';

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email('صيغة البريد الإلكتروني غير صحيحة')
    .required('البريد الإلكتروني مطلوب'),
  password: yup
    .string()
    .required('كلمة المرور مطلوبة'),
});

export const registerStep1Schema = yup.object().shape({
  type: yup
    .string()
    .oneOf(['pharmacy', 'warehouse'], 'يرجى اختيار نوع الحساب')
    .required('نوع الحساب مطلوب'),
});

export const registerStep2Schema = yup.object().shape({
  name: yup
    .string()
    .min(3, 'اسم المنشأة يجب أن يكون 3 أحرف على الأقل')
    .required('اسم المنشأة مطلوب'),
  email: yup
    .string()
    .email('صيغة البريد الإلكتروني غير صحيحة')
    .required('البريد الإلكتروني مطلوب'),
  phone: yup
    .string()
    .matches(/^(05|5)\d{8}$/, 'صيغة رقم الهاتف غير صحيحة (مثال: 05xxxxxxxx)')
    .required('رقم الهاتف مطلوب'),
  password: yup
    .string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
    .matches(/[a-zA-Z]/, 'يجب أن تحتوي على حرف واحد على الأقل')
    .matches(/[0-9]/, 'يجب أن تحتوي على رقم واحد على الأقل')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'يجب أن تحتوي على رمز خاص واحد على الأقل')
    .required('كلمة المرور مطلوبة'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'كلمتا المرور غير متطابقتين')
    .required('تأكيد كلمة المرور مطلوب'),
  city: yup
    .string()
    .required('المدينة مطلوبة'),
  district: yup
    .string()
    .required('الحي مطلوب'),
});

export const registerStep3Schema = yup.object().shape({
  licenseNumber: yup
    .string()
    .min(5, 'رقم الترخيص غير صحيح')
    .required('رقم الترخيص مطلوب'),
  licenseFile: yup
    .mixed()
    .required('صورة الترخيص مطلوبة')
    .test('fileSize', 'حجم الملف يجب أن يكون أقل من 5 ميغابايت', (value) => {
      if (!value) return false;
      return value.size <= 5 * 1024 * 1024;
    }),
});

export const forgotPasswordSchema = yup.object().shape({
  email: yup
    .string()
    .email('صيغة البريد الإلكتروني غير صحيحة')
    .required('البريد الإلكتروني مطلوب'),
});

export const resetPasswordSchema = yup.object().shape({
  password: yup
    .string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
    .matches(/[a-zA-Z]/, 'يجب أن تحتوي على حرف واحد على الأقل')
    .matches(/[0-9]/, 'يجب أن تحتوي على رقم واحد على الأقل')
    .matches(/[!@#$%^&*(),.?":{}|<>]/, 'يجب أن تحتوي على رمز خاص واحد على الأقل')
    .required('كلمة المرور مطلوبة'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'كلمتا المرور غير متطابقتين')
    .required('تأكيد كلمة المرور مطلوب'),
});

export const changePasswordSchema = yup.object().shape({
  currentPassword: yup
    .string()
    .required('كلمة المرور الحالية مطلوبة'),
  newPassword: yup
    .string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف على الأقل')
    .matches(/[a-zA-Z]/, 'يجب أن تحتوي على حرف واحد على الأقل')
    .matches(/[0-9]/, 'يجب أن تحتوي على رقم واحد على الأقل')
    .required('كلمة المرور الجديدة مطلوبة'),
  confirmNewPassword: yup
    .string()
    .oneOf([yup.ref('newPassword')], 'كلمتا المرور غير متطابقتين')
    .required('تأكيد كلمة المرور مطلوب'),
});

export const getPasswordStrength = (password) => {
  if (!password) return { level: 0, label: '', color: '' };
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) score++;

  if (score <= 1) return { level: 1, label: 'ضعيفة', color: '#E74C3C' };
  if (score <= 3) return { level: 2, label: 'متوسطة', color: '#F39C12' };
  return { level: 3, label: 'قوية', color: '#27AE60' };
};
