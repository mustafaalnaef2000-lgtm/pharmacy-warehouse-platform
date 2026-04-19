import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card } from '../../components';
import { AiOutlineDelete, AiOutlineMinus, AiOutlinePlus } from 'react-icons/ai';
import { useCart } from '../../../models/hooks';
import './CartPage.css';

const CartPage = () => {
  const navigate = useNavigate();
  const { items, totalAmount, removeFromCart, updateQuantity, clearCart } = useCart();

  // Group items by warehouse
  const warehouseGroups = {};
  items.forEach((item) => {
    if (!warehouseGroups[item.warehouseId]) {
      warehouseGroups[item.warehouseId] = {
        warehouseName: item.warehouse?.name || 'مستودع',
        items: [],
        subtotal: 0,
      };
    }
    const groupItem = warehouseGroups[item.warehouseId];
    groupItem.items.push(item);
    groupItem.subtotal += item.price * item.quantity;
  });

  const handleRemoveItem = (productId, warehouseId) => {
    removeFromCart(productId, warehouseId);
  };

  const handleQuantityChange = (productId, warehouseId, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(productId, warehouseId, newQuantity);
    }
  };

  if (items.length === 0) {
    return (
      <div className="cartContainer">
        <div className="emptyCart">
          <div className="emptyIcon">🛒</div>
          <h2 className="emptyTitle">سلة المشتريات فارغة</h2>
          <p className="emptyMessage">
            لم تقم بإضافة أي منتجات حتى الآن
          </p>
          <Link to="/pharmacy/catalog" className="continueShopping">
            متابعة التسوق
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cartContainer">
      <h1 className="title">سلة المشتريات</h1>

      <div className="contentWrapper">
        <div className="itemsSection">
          {Object.values(warehouseGroups).map((group, index) => (
            <Card
              key={index}
              title={group.warehouseName}
              className="warehouseGroup"
            >
              <div className="itemsTable">
                {group.items.map((item) => (
                  <div key={`${item.productId}-${item.warehouseId}`} className="cartItem">
                    <div className="itemImage">
                      <img
                        src="https://via.placeholder.com/60x60?text=Product"
                        alt={item.productName}
                        className="image"
                      />
                    </div>

                    <div className="itemDetails">
                      <h4 className="itemName">{item.productName}</h4>
                      <p className="itemPrice">{item.price} ر.س</p>
                    </div>

                    <div className="quantityControl">
                      <button
                        className="quantityBtn"
                        onClick={() =>
                          handleQuantityChange(
                            item.productId,
                            item.warehouseId,
                            item.quantity - 1
                          )
                        }
                      >
                        <AiOutlineMinus />
                      </button>
                      <span className="quantityValue">{item.quantity}</span>
                      <button
                        className="quantityBtn"
                        onClick={() =>
                          handleQuantityChange(
                            item.productId,
                            item.warehouseId,
                            item.quantity + 1
                          )
                        }
                      >
                        <AiOutlinePlus />
                      </button>
                    </div>

                    <div className="itemSubtotal">
                      <span className="subtotalLabel">المجموع:</span>
                      <span className="subtotalValue">
                        {(item.price * item.quantity).toFixed(2)} ر.س
                      </span>
                    </div>

                    <button
                      className="removeBtn"
                      onClick={() =>
                        handleRemoveItem(item.productId, item.warehouseId)
                      }
                      title="حذف المنتج"
                    >
                      <AiOutlineDelete />
                    </button>
                  </div>
                ))}

                <div className="warehouseSubtotal">
                  <span>المجموع الفرعي:</span>
                  <span className="subtotalAmount">
                    {group.subtotal.toFixed(2)} ر.س
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Summary Card */}
        <div className="summarySection">
          <Card title="ملخص الطلب">
            <div className="summaryContent">
              <div className="summaryRow">
                <span className="label">عدد المنتجات:</span>
                <span className="value">{items.length}</span>
              </div>

              <div className="summaryRow">
                <span className="label">إجمالي المبلغ:</span>
                <span className="totalAmount">
                  {totalAmount.toFixed(2)} ر.س
                </span>
              </div>

              <div className="buttonGroup">
                <Button fullWidth variant="primary" size="lg" onClick={() => navigate('/pharmacy/orders')}>
                  تأكيد الطلب
                </Button>

                <Link to="/pharmacy/catalog" className="continueLink">
                  متابعة التسوق
                </Link>
              </div>

              <button
                className="clearCartBtn"
                onClick={clearCart}
              >
                حذف جميع العناصر
              </button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
