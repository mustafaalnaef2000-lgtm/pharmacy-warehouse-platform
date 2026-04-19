import React, { useState } from 'react';
import { Card, Badge, Button, Modal } from '../../components';
import './PromotionsPage.css';

const PromotionsPage = () => {
  const [promotions, setPromotions] = useState([
    {
      id: 1,
      name: 'عرض الأسبرين',
      discountPercent: 20,
      startDate: '2024-04-01',
      endDate: '2024-04-30',
      status: 'نشط',
      products: ['دواء الأسبرين', 'دواء الإيبوبروفين'],
    },
    {
      id: 2,
      name: 'عرض أدوية الزكام',
      discountPercent: 15,
      startDate: '2024-04-15',
      endDate: '2024-05-15',
      status: 'نشط',
      products: ['شراب السعال', 'أقراص السعال'],
    },
    {
      id: 3,
      name: 'عرض المكملات الغذائية',
      discountPercent: 25,
      startDate: '2024-03-01',
      endDate: '2024-03-31',
      status: 'منتهي',
      products: ['حبوب الفيتامين', 'كبسولات الكالسيوم'],
    },
    {
      id: 4,
      name: 'عرض الإسعافات الأولية',
      discountPercent: 10,
      startDate: '2024-04-20',
      endDate: '2024-05-20',
      status: 'نشط',
      products: ['ضمادات طبية', 'مرهم الجروح'],
    },
    {
      id: 5,
      name: 'عرض العيون',
      discountPercent: 18,
      startDate: '2024-02-01',
      endDate: '2024-02-28',
      status: 'منتهي',
      products: ['قطرات العيون', 'مرهم العيون'],
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const [allProducts] = useState([
    'دواء الأسبرين',
    'دواء الإيبوبروفين',
    'شراب السعال',
    'أقراص السعال',
    'حبوب الفيتامين',
    'كبسولات الكالسيوم',
    'ضمادات طبية',
    'مرهم الجروح',
    'قطرات العيون',
    'مرهم العيون',
    'حقن الأنسولين',
    'شراب الحمى للأطفال',
  ]);

  const [formData, setFormData] = useState({
    name: '',
    discountPercent: '',
    startDate: '',
    endDate: '',
    selectedProducts: [],
  });

  const openAddModal = () => {
    setIsEditing(false);
    setSelectedPromotion(null);
    setFormData({
      name: '',
      discountPercent: '',
      startDate: '',
      endDate: '',
      selectedProducts: [],
    });
    setShowModal(true);
  };

  const openEditModal = (promo) => {
    setIsEditing(true);
    setSelectedPromotion(promo);
    setFormData({
      name: promo.name,
      discountPercent: promo.discountPercent,
      startDate: promo.startDate,
      endDate: promo.endDate,
      selectedProducts: promo.products,
    });
    setShowModal(true);
  };

  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleProductToggle = (product) => {
    const updated = formData.selectedProducts.includes(product)
      ? formData.selectedProducts.filter((p) => p !== product)
      : [...formData.selectedProducts, product];
    setFormData({ ...formData, selectedProducts: updated });
  };

  const handleSavePromotion = () => {
    if (
      !formData.name.trim() ||
      !formData.discountPercent ||
      !formData.startDate ||
      !formData.endDate ||
      formData.selectedProducts.length === 0
    ) {
      alert('الرجاء ملء جميع الحقول واختيار منتجات واحدة على الأقل');
      return;
    }

    if (isEditing && selectedPromotion) {
      setPromotions(
        promotions.map((p) =>
          p.id === selectedPromotion.id
            ? {
                ...p,
                name: formData.name,
                discountPercent: parseInt(formData.discountPercent),
                startDate: formData.startDate,
                endDate: formData.endDate,
                products: formData.selectedProducts,
              }
            : p
        )
      );
      alert('تم تحديث العرض بنجاح');
    } else {
      const newPromotion = {
        id: Math.max(...promotions.map((p) => p.id), 0) + 1,
        name: formData.name,
        discountPercent: parseInt(formData.discountPercent),
        startDate: formData.startDate,
        endDate: formData.endDate,
        status: 'نشط',
        products: formData.selectedProducts,
      };
      setPromotions([...promotions, newPromotion]);
      alert('تم إنشاء العرض بنجاح');
    }

    setShowModal(false);
  };

  const handleDeletePromotion = (promo) => {
    setSelectedPromotion(promo);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setPromotions(promotions.filter((p) => p.id !== selectedPromotion.id));
    setShowDeleteConfirm(false);
    alert('تم حذف العرض بنجاح');
  };

  const getStatusBadgeVariant = (status) => {
    return status === 'نشط' ? 'success' : 'danger';
  };

  return (
    <div>
      <div className="container">
        <div className="header">
          <h1 className="pageTitle">إدارة العروض والخصومات</h1>
          <Button variant="primary" onClick={openAddModal}>
            + إنشاء عرض جديد
          </Button>
        </div>

        {/* Promotions Table */}
        <Card className="tableCard">
          <div className="tableWrapper">
            <table className="table">
              <thead>
                <tr className="tableHeader">
                  <th className="th">الإجراءات</th>
                  <th className="th">الحالة</th>
                  <th className="th">تاريخ النهاية</th>
                  <th className="th">تاريخ البداية</th>
                  <th className="th">نسبة الخصم</th>
                  <th className="th">اسم العرض</th>
                </tr>
              </thead>
              <tbody>
                {promotions.map((promo) => (
                  <tr key={promo.id} className="tableRow">
                    <td className="td">
                      <div className="actions">
                        <button
                          className="iconButton"
                          onClick={() => openEditModal(promo)}
                          title="تعديل"
                        >
                          ✏️
                        </button>
                        <button
                          className="iconButton"
                          onClick={() => handleDeletePromotion(promo)}
                          title="حذف"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                    <td className="td">
                      <Badge variant={getStatusBadgeVariant(promo.status)}>
                        {promo.status}
                      </Badge>
                    </td>
                    <td className="td">{promo.endDate}</td>
                    <td className="td">{promo.startDate}</td>
                    <td className="td">
                      <span className="discount">
                        {promo.discountPercent}%
                      </span>
                    </td>
                    <td className="td">{promo.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {promotions.length === 0 && (
              <div className="emptyState">
                <p>لا توجد عروض</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* Add/Edit Promotion Modal */}
      {showModal && (
        <Modal
          title={isEditing ? 'تعديل العرض' : 'إنشاء عرض جديد'}
          onClose={() => setShowModal(false)}
        >
          <div className="modalContent">
            <div className="formGroup">
              <label className="label">اسم العرض *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  handleInputChange('name', e.target.value)
                }
                placeholder="أدخل اسم العرض"
                className="input"
              />
            </div>

            <div className="twoColumns">
              <div className="formGroup">
                <label className="label">نسبة الخصم (%) *</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.discountPercent}
                  onChange={(e) =>
                    handleInputChange('discountPercent', e.target.value)
                  }
                  placeholder="أدخل نسبة الخصم"
                  className="input"
                />
              </div>

              <div className="formGroup">
                <label className="label">تاريخ البداية *</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    handleInputChange('startDate', e.target.value)
                  }
                  className="input"
                />
              </div>

              <div className="formGroup">
                <label className="label">تاريخ النهاية *</label>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    handleInputChange('endDate', e.target.value)
                  }
                  className="input"
                />
              </div>
            </div>

            <div className="formGroup">
              <label className="label">اختر المنتجات *</label>
              <div className="productsGrid">
                {allProducts.map((product) => (
                  <label key={product} className="checkboxLabel">
                    <input
                      type="checkbox"
                      checked={formData.selectedProducts.includes(product)}
                      onChange={() => handleProductToggle(product)}
                      className="checkbox"
                    />
                    <span className="checkboxText">{product}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="modalActions">
              <Button variant="primary" onClick={handleSavePromotion}>
                {isEditing ? 'حفظ التعديلات' : 'إنشاء العرض'}
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowModal(false)}
              >
                إلغاء
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <Modal
          title="تأكيد الحذف"
          onClose={() => setShowDeleteConfirm(false)}
        >
          <div className="modalContent">
            <p className="confirmText">
              هل أنت متأكد من رغبتك في حذف العرض "
              {selectedPromotion?.name}"؟
            </p>
            <div className="modalActions">
              <Button variant="danger" onClick={confirmDelete}>
                حذف
              </Button>
              <Button
                variant="secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                إلغاء
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PromotionsPage;
