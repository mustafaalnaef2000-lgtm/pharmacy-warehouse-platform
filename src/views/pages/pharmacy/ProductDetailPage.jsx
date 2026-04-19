import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, Badge, Button, StarRating } from '../../components';
import { AiOutlineMinus, AiOutlinePlus } from 'react-icons/ai';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const [product] = useState({
    id: id || 1,
    name: 'باراسيتامول',
    scientificName: 'Paracetamol',
    manufacturer: 'صيدليات الحياة',
    countryOfOrigin: 'المملكة العربية السعودية',
    category: 'مسكنات',
    form: 'أقراص',
    dosage: '500 ملغ',
    packSize: '20 قرص',
    price: 25.5,
    stock: 150,
    expiryDate: '2025-12-31',
    barcode: '9876543210123',
    sku: 'PARA-500-20',
    description:
      'باراسيتامول هو مسكن للآلام خافض للحرارة يستخدم لتخفيف الآلام البسيطة إلى المتوسطة والحمى. يعمل بسرعة وفعالية لتسكين الصداع والآلام العضلية والأسنان.',
    image: 'https://via.placeholder.com/400x400?text=Paracetamol',
    warehouse: {
      id: 1,
      name: 'مستودع جدة الرئيسي',
      rating: 4.5,
      city: 'جدة',
    },
    minOrderQty: 5,
  });

  const handleQuantityChange = (value) => {
    if (value >= product.minOrderQty) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    // Logic to add to cart
    console.log(`Added ${quantity} of ${product.name} to cart`);
  };

  const getStockStatus = () => {
    if (product.stock > 50) return 'متاح بكثرة';
    if (product.stock > 10) return 'متاح محدود';
    return 'آخر المخزون';
  };

  const getStockVariant = () => {
    if (product.stock > 50) return 'success';
    if (product.stock > 10) return 'warning';
    return 'danger';
  };

  return (
    <div className="productDetailContainer">
        <div className="breadcrumb">
          <Link to="/pharmacy/catalog">الكتالوج</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        <div className="mainContent">
          {/* Product Image Section */}
          <div className="imageSection">
            <div className="imageContainer">
              <img
                src={product.image}
                alt={product.name}
                className="productImage"
              />
            </div>
          </div>

          {/* Product Info Section */}
          <div className="infoSection">
            <div className="header">
              <h1 className="productName">{product.name}</h1>
              <p className="scientificName">{product.scientificName}</p>
            </div>

            <div className="badges">
              <Badge text={product.category} variant="primary" size="sm" />
              <Badge text={product.form} variant="info" size="sm" />
            </div>

            <div className="details">
              <div className="detailRow">
                <span className="label">الجرعة:</span>
                <span className="value">{product.dosage}</span>
              </div>
              <div className="detailRow">
                <span className="label">حجم العبوة:</span>
                <span className="value">{product.packSize}</span>
              </div>
              <div className="detailRow">
                <span className="label">الشركة المصنعة:</span>
                <span className="value">{product.manufacturer}</span>
              </div>
              <div className="detailRow">
                <span className="label">بلد الصنع:</span>
                <span className="value">{product.countryOfOrigin}</span>
              </div>
            </div>

            {/* Price Section */}
            <div className="priceSection">
              <div className="priceBox">
                <span className="price">{product.price} ر.س</span>
                <span className="minOrder">
                  الحد الأدنى للطلب: {product.minOrderQty}
                </span>
              </div>

              <Badge
                text={getStockStatus()}
                variant={getStockVariant()}
              />
            </div>

            {/* Quantity Selector */}
            <div className="quantitySection">
              <label className="quantityLabel">الكمية:</label>
              <div className="quantityControl">
                <button
                  className="quantityBtn"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= product.minOrderQty}
                >
                  <AiOutlineMinus />
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => handleQuantityChange(parseInt(e.target.value))}
                  className="quantityInput"
                  min={product.minOrderQty}
                />
                <button
                  className="quantityBtn"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= product.stock}
                >
                  <AiOutlinePlus />
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              fullWidth
              size="lg"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              أضف للسلة
            </Button>

            {/* Warehouse Info Card */}
            <Card title="معلومات المستودع" className="warehouseCard">
              <div className="warehouseInfo">
                <h4 className="warehouseName">{product.warehouse.name}</h4>
                <p className="warehouseCity">{product.warehouse.city}</p>
                <div className="warehouseRating">
                  <StarRating
                    rating={product.warehouse.rating}
                    readOnly
                    showValue
                    size="sm"
                  />
                </div>
              </div>
            </Card>

            {/* Additional Info */}
            <div className="additionalInfo">
              <div className="infoItem">
                <span className="label">تاريخ الانتهاء:</span>
                <span className="value">
                  {new Date(product.expiryDate).toLocaleDateString('ar-SA')}
                </span>
              </div>
              <div className="infoItem">
                <span className="label">الباركود:</span>
                <span className="value">{product.barcode}</span>
              </div>
              <div className="infoItem">
                <span className="label">SKU:</span>
                <span className="value">{product.sku}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="descriptionSection">
          <h3 className="sectionTitle">الوصف</h3>
          <p className="description">{product.description}</p>
        </div>
    </div>
  );
};

export default ProductDetailPage;
