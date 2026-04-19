import * as yup from 'yup';

export const productSchema = yup.object().shape({
  nameAr: yup
    .string()
    .min(2, 'اسم المنتج يجب أن يكون حرفين على الأقل')
    .required('الاسم التجاري مطلوب'),
  scientificName: yup
    .string()
    .required('الاسم العلمي مطلوب'),
  manufacturer: yup
    .string()
    .required('الشركة المصنعة مطلوبة'),
  originCountry: yup
    .string()
    .required('بلد المنشأ مطلوب'),
  barcode: yup
    .string()
    .min(8, 'رقم الباركود غير صحيح')
    .required('رقم الباركود مطلوب'),
  sku: yup
    .string()
    .required('رقم SKU مطلوب'),
  category: yup
    .string()
    .required('التصنيف الدوائي مطلوب'),
  form: yup
    .string()
    .required('الشكل الصيدلاني مطلوب'),
  dosage: yup
    .string()
    .required('التركيز/الجرعة مطلوب'),
  packSize: yup
    .number()
    .typeError('يجب إدخال رقم صحيح')
    .positive('حجم العبوة يجب أن يكون أكبر من صفر')
    .integer('يجب أن يكون رقماً صحيحاً')
    .required('حجم العبوة مطلوب'),
  price: yup
    .number()
    .typeError('يجب إدخال رقم صحيح')
    .positive('السعر يجب أن يكون أكبر من صفر')
    .required('سعر الجملة مطلوب'),
  stockQty: yup
    .number()
    .typeError('يجب إدخال رقم صحيح')
    .min(0, 'الكمية لا يمكن أن تكون سالبة')
    .integer('يجب أن يكون رقماً صحيحاً')
    .required('الكمية المتوفرة مطلوبة'),
  minOrderQty: yup
    .number()
    .typeError('يجب إدخال رقم صحيح')
    .positive('الحد الأدنى يجب أن يكون أكبر من صفر')
    .integer('يجب أن يكون رقماً صحيحاً')
    .required('الحد الأدنى للطلب مطلوب'),
  expiryDate: yup
    .date()
    .typeError('تاريخ الصلاحية غير صحيح')
    .min(new Date(), 'تاريخ الصلاحية يجب أن يكون في المستقبل')
    .required('تاريخ الصلاحية مطلوب'),
  description: yup
    .string()
    .max(500, 'الوصف يجب ألا يتجاوز 500 حرف'),
});

export const promotionSchema = yup.object().shape({
  discountPercentage: yup
    .number()
    .typeError('يجب إدخال رقم')
    .min(1, 'نسبة الخصم يجب أن تكون 1% على الأقل')
    .max(99, 'نسبة الخصم يجب أن تكون أقل من 100%')
    .required('نسبة الخصم مطلوبة'),
  startDate: yup
    .date()
    .typeError('تاريخ البداية غير صحيح')
    .required('تاريخ البداية مطلوب'),
  endDate: yup
    .date()
    .typeError('تاريخ النهاية غير صحيح')
    .min(yup.ref('startDate'), 'تاريخ النهاية يجب أن يكون بعد تاريخ البداية')
    .required('تاريخ النهاية مطلوب'),
  products: yup
    .array()
    .min(1, 'يجب اختيار منتج واحد على الأقل')
    .required('يجب اختيار المنتجات'),
});
