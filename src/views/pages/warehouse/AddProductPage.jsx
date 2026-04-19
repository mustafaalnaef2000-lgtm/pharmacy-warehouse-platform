import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Card, Button, InputField, FileUpload } from '../../components';
import './AddProductPage.css';

const AddProductPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEditing = !!id;
  const [loading, setLoading] = useState(false);

  const existingProduct = location.state?.product;

  const [formData, setFormData] = useState({
    // Section 1: Basic Data
    tradeName: existingProduct?.name || '',
    scientificName: '',
    manufacturer: '',
    countryOfOrigin: '',
    // Section 2: Identification
    barcode: '',
    sku: '',
    category: '',
    dosageForm: '',
    // Section 3: Inventory
    concentration: '',
    packageSize: '',
    wholesalePrice: '',
    quantity: '',
    minOrderQuantity: '',
    expiryDate: '',
    // Section 4: Additional
    productImage: null,
    description: '',
    isActive: true,
  });

  const [errors, setErrors] = useState({});

  const categories = [
    'مسكنات الألم',
    'أدوية الزكام',
    'مطهرات',
    'المكملات الغذائية',
    'الإسعافات الأولية',
    'الأدوية المتخصصة',
    'أدوية الأطفال',
    'العناية بالعيون',
  ];

  const dosageForms = [
    'حبوب',
    'شراب',
    'ضمادات',
    'كريم',
    'قطرات',
    'حقن',
    'مرهم',
    'بخاخ',
  ];

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.tradeName.trim())
      newErrors.tradeName = 'الاسم التجاري مطلوب';
    if (!formData.manufacturer.trim())
      newErrors.manufacturer = 'الشركة المصنعة مطلوبة';
    if (!formData.category)
      newErrors.category = 'يجب اختيار تصنيف';
    if (!formData.dosageForm)
      newErrors.dosageForm = 'يجب اختيار الشكل الصيدلاني';
    if (!formData.wholesalePrice)
      newErrors.wholesalePrice = 'سعر الجملة مطلوب';
    if (!formData.quantity)
      newErrors.quantity = 'الكمية مطلوبة';
    if (!formData.minOrderQuantity)
      newErrors.minOrderQuantity = 'الحد الأدنى للطلب مطلوب';
    if (!formData.expiryDate)
      newErrors.expiryDate = 'تاريخ الصلاحية مطلوب';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      alert(
        isEditing
          ? 'تم تحديث المنتج بنجاح'
          : 'تم إضافة المنتج بنجاح'
      );
      setLoading(false);
      navigate('/warehouse/products');
    }, 1500);
  };

  const handleCancel = () => {
    navigate('/warehouse/products');
  };

  return (
    <div>
      <div className="container">
        <h1 className="pageTitle">
          {isEditing ? 'تعديل المنتج' : 'إضافة منتج جديد'}
        </h1>

        <form onSubmit={handleSubmit}>
          {/* Section 1: Basic Data */}
          <Card className="section">
            <h2 className="sectionTitle">البيانات الأساسية</h2>
            <div className="grid">
              <InputField
                label="الاسم التجاري *"
                value={formData.tradeName}
                onChange={(e) =>
                  handleInputChange('tradeName', e.target.value)
                }
                error={errors.tradeName}
                placeholder="أدخل الاسم التجاري للمنتج"
              />
              <InputField
                label="الاسم العلمي"
                value={formData.scientificName}
                onChange={(e) =>
                  handleInputChange('scientificName', e.target.value)
                }
                placeholder="أدخل الاسم العلمي"
              />
              <InputField
                label="الشركة المصنعة *"
                value={formData.manufacturer}
                onChange={(e) =>
                  handleInputChange('manufacturer', e.target.value)
                }
                error={errors.manufacturer}
                placeholder="أدخل اسم الشركة المصنعة"
              />
              <InputField
                label="بلد المنشأ"
                value={formData.countryOfOrigin}
                onChange={(e) =>
                  handleInputChange('countryOfOrigin', e.target.value)
                }
                placeholder="أدخل بلد المنشأ"
              />
            </div>
          </Card>

          {/* Section 2: Identification */}
          <Card className="section">
            <h2 className="sectionTitle">بيانات التعريف</h2>
            <div className="grid">
              <InputField
                label="رقم الباركود"
                value={formData.barcode}
                onChange={(e) =>
                  handleInputChange('barcode', e.target.value)
                }
                placeholder="أدخل رقم الباركود"
              />
              <InputField
                label="رقم SKU"
                value={formData.sku}
                onChange={(e) =>
                  handleInputChange('sku', e.target.value)
                }
                placeholder="أدخل رقم SKU"
              />
              <div className="formGroup">
                <label className="label">التصنيف *</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    handleInputChange('category', e.target.value)
                  }
                  className={`select ${
                    errors.category ? 'error' : ''
                  }`}
                >
                  <option value="">اختر التصنيف</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <span className="errorText">
                    {errors.category}
                  </span>
                )}
              </div>
              <div className="formGroup">
                <label className="label">
                  الشكل الصيدلاني *
                </label>
                <select
                  value={formData.dosageForm}
                  onChange={(e) =>
                    handleInputChange('dosageForm', e.target.value)
                  }
                  className={`select ${
                    errors.dosageForm ? 'error' : ''
                  }`}
                >
                  <option value="">اختر الشكل الصيدلاني</option>
                  {dosageForms.map((form) => (
                    <option key={form} value={form}>
                      {form}
                    </option>
                  ))}
                </select>
                {errors.dosageForm && (
                  <span className="errorText">
                    {errors.dosageForm}
                  </span>
                )}
              </div>
            </div>
          </Card>

          {/* Section 3: Inventory */}
          <Card className="section">
            <h2 className="sectionTitle">بيانات المخزون</h2>
            <div className="grid">
              <InputField
                label="التركيز/الجرعة"
                value={formData.concentration}
                onChange={(e) =>
                  handleInputChange('concentration', e.target.value)
                }
                placeholder="مثال: 500 ملغ"
              />
              <InputField
                label="حجم العبوة"
                value={formData.packageSize}
                onChange={(e) =>
                  handleInputChange('packageSize', e.target.value)
                }
                placeholder="مثال: 30 حبة"
              />
              <InputField
                label="سعر الجملة *"
                type="number"
                value={formData.wholesalePrice}
                onChange={(e) =>
                  handleInputChange('wholesalePrice', e.target.value)
                }
                error={errors.wholesalePrice}
                placeholder="أدخل السعر"
              />
              <InputField
                label="الكمية *"
                type="number"
                value={formData.quantity}
                onChange={(e) =>
                  handleInputChange('quantity', e.target.value)
                }
                error={errors.quantity}
                placeholder="أدخل الكمية"
              />
              <InputField
                label="الحد الأدنى للطلب *"
                type="number"
                value={formData.minOrderQuantity}
                onChange={(e) =>
                  handleInputChange('minOrderQuantity', e.target.value)
                }
                error={errors.minOrderQuantity}
                placeholder="أدخل الحد الأدنى"
              />
              <InputField
                label="تاريخ الصلاحية *"
                type="date"
                value={formData.expiryDate}
                onChange={(e) =>
                  handleInputChange('expiryDate', e.target.value)
                }
                error={errors.expiryDate}
              />
            </div>
          </Card>

          {/* Section 4: Additional */}
          <Card className="section">
            <h2 className="sectionTitle">إضافات</h2>
            <div className="fullWidth">
              <FileUpload
                label="صورة المنتج"
                onFileSelect={(file) =>
                  handleInputChange('productImage', file)
                }
                accept="image/*"
              />
            </div>
            <div className="fullWidth">
              <label className="label">وصف إضافي</label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  handleInputChange('description', e.target.value)
                }
                placeholder="أدخل وصف إضافي للمنتج"
                className="textarea"
                rows="4"
              />
            </div>
            <div className="toggleContainer">
              <label className="toggleLabel">
                حالة المنتج
              </label>
              <label className="switch">
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) =>
                    handleInputChange('isActive', e.target.checked)
                  }
                  className="checkbox"
                />
                <span className="slider"></span>
              </label>
              <span className="toggleText">
                {formData.isActive ? 'نشط' : 'معطل'}
              </span>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="actions">
            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="submitButton"
            >
              حفظ المنتج
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleCancel}
            >
              إلغاء
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductPage;
