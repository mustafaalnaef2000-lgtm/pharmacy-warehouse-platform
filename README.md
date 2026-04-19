# منصة ربط الصيدليات بمستودعات الأدوية

[![CI](https://github.com/mustafaalnaef2000-lgtm/pharmacy-warehouse-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/mustafaalnaef2000-lgtm/pharmacy-warehouse-platform/actions/workflows/ci.yml)
[![License: Proprietary](https://img.shields.io/badge/license-proprietary-red.svg)](./LICENSE)
[![Made by Eng. Mustafa Al-Nayef](https://img.shields.io/badge/made%20by-Eng.%20Mustafa%20Al--Nayef-0B5F82.svg)](#)

منصة تجارية موثوقة تربط الصيدليات بمستودعات الأدوية لتسهيل عمليات الشراء
والبيع والتوزيع بكفاءة وسرعة، مع نظام فواتير إلكترونية ومتابعة لحظية للطلبات.

## الحقوق

> **© 2026 المهندس مصطفى النايف — جميع الحقوق محفوظة.**
>
> © 2026 Eng. Mustafa Al-Nayef. All rights reserved.

هذا المشروع مملوك بالكامل للمهندس **مصطفى النايف**. لا يُسمح بنسخ أو توزيع أو
تعديل أو استخدام أي جزء من المصدر لأغراض تجارية أو غير تجارية دون إذن كتابي
مسبق من المؤلف. راجع ملف [`LICENSE`](./LICENSE) للتفاصيل الكاملة.

## التقنيات المستخدمة

- **React 19** + **React Router 7**
- **Vite 8** للبناء والتطوير
- **Recharts** للرسوم البيانية
- **React Hook Form + Yup** للنماذج والتحقق
- **React Icons** + **React Toastify**
- نظام تصميم داخلي (CSS Variables + CSS Modules)

## تشغيل المشروع

```bash
npm install
npm run dev      # تشغيل بيئة التطوير
npm run build    # بناء الإصدار الإنتاجي
npm run preview  # معاينة البناء
npm run lint     # فحص الكود
```

## الحسابات التجريبية

| الدور | البريد | كلمة المرور |
| --- | --- | --- |
| مدير النظام | `admin@demo.com` | `admin123` |
| صيدلية | `pharmacy@demo.com` | `pharmacy123` |
| مستودع | `warehouse@demo.com` | `warehouse123` |

## بنية المشروع

```
src/
├── controllers/   # الحراس والمسارات والتحقق
├── models/        # الخدمات، السياق (Context)، الـ Hooks
├── views/         # الصفحات والمكونات والتخطيطات
└── styles/        # نظام التصميم (variables, global, rtl)
```

---

**Developed with care by Eng. Mustafa Al-Nayef — المهندس مصطفى النايف**
