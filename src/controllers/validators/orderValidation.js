import * as yup from 'yup';

export const orderNoteSchema = yup.object().shape({
  notes: yup
    .string()
    .max(500, 'الملاحظات يجب ألا تتجاوز 500 حرف'),
});

export const rejectReasonSchema = yup.object().shape({
  reason: yup
    .string()
    .min(10, 'سبب الرفض يجب أن يكون 10 أحرف على الأقل')
    .max(500, 'سبب الرفض يجب ألا يتجاوز 500 حرف')
    .required('يرجى كتابة سبب الرفض'),
});

export const reviewSchema = yup.object().shape({
  rating: yup
    .number()
    .min(1, 'يرجى اختيار التقييم')
    .max(5, 'التقييم يجب أن يكون بين 1 و 5')
    .required('التقييم مطلوب'),
  comment: yup
    .string()
    .max(1000, 'التعليق يجب ألا يتجاوز 1000 حرف'),
});

export const returnRequestSchema = yup.object().shape({
  items: yup
    .array()
    .min(1, 'يجب اختيار منتج واحد على الأقل للإرجاع')
    .of(
      yup.object().shape({
        productId: yup.string().required(),
        quantity: yup
          .number()
          .positive('الكمية يجب أن تكون أكبر من صفر')
          .required('الكمية مطلوبة'),
        reason: yup
          .string()
          .min(5, 'سبب الإرجاع يجب أن يكون 5 أحرف على الأقل')
          .required('سبب الإرجاع مطلوب'),
      })
    ),
});

export const messageSchema = yup.object().shape({
  message: yup
    .string()
    .min(1, 'الرسالة لا يمكن أن تكون فارغة')
    .max(2000, 'الرسالة يجب ألا تتجاوز 2000 حرف')
    .required('يرجى كتابة رسالة'),
});
