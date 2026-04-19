import React, { useState } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { Card, Badge, Button, Modal } from '../../components';
import './OrderDetailPage.css';

const OrderDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const orderData = location.state?.order;

  const [order] = useState(
    orderData || {
      id: 1,
      orderNum: '#ORD-001',
      pharmacy: 'صيدلية الشفاء',
      date: '2024-04-18',
      status: 'جديد',
      total: '₪ 2,450',
      itemCount: 5,
    }
  );

  const [products] = useState([
    {
      id: 1,
      name: 'دواء الأسبرين',
      quantity: 2,
      unitPrice: '₪ 15.50',
      total: '₪ 31.00',
    },
    {
      id: 2,
      name: 'شراب السعال',
      quantity: 1,
      unitPrice: '₪ 8.75',
      total: '₪ 8.75',
    },
    {
      id: 3,
      name: 'مرهم الجروح',
      quantity: 3,
      unitPrice: '₪ 12.00',
      total: '₪ 36.00',
    },
    {
      id: 4,
      name: 'حبوب الفيتامين',
      quantity: 4,
      unitPrice: '₪ 22.00',
      total: '₪ 88.00',
    },
  ]);

  const [pharmacyInfo] = useState({
    name: 'صيدلية الشفاء',
    phone: '+966-12-345-6789',
    email: 'info@alfafa.com',
    address: 'الرياض، حي النخيل، شارع الملك فهد',
  });

  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'صيدلية الشفاء',
      message: 'هل يمكن إضافة منتجات إضافية للطلب؟',
      time: '2024-04-18 10:30',
      isOwn: false,
    },
    {
      id: 2,
      sender: 'المستودع',
      message: 'نعم، يمكننا إضافة المزيد من المنتجات',
      time: '2024-04-18 10:35',
      isOwn: true,
    },
  ]);

  const [messageInput, setMessageInput] = useState('');

  const statusSteps = ['جديد', 'قيد التجهيز', 'جاهز للتسليم', 'تم التسليم'];
  const currentStepIndex = statusSteps.indexOf(order.status);

  const getStatusBadgeVariant = (status) => {
    const variants = {
      جديد: 'warning',
      'قيد التجهيز': 'info',
      'جاهز للتسليم': 'success',
      'تم التسليم': 'success',
    };
    return variants[status] || 'default';
  };

  const handleAccept = () => {
    alert('تم قبول الطلب بنجاح');
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert('الرجاء إدخال سبب الرفض');
      return;
    }
    alert(`تم رفض الطلب: ${rejectReason}`);
    setShowRejectModal(false);
    setRejectReason('');
  };

  const handleMarkReady = () => {
    alert('تم تحديث الطلب إلى: جاهز للتسليم');
  };

  const handleMarkDelivered = () => {
    alert('تم تحديث الطلب إلى: تم التسليم');
  };

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      sender: 'المستودع',
      message: messageInput,
      time: new Date().toLocaleString('ar-SA'),
      isOwn: true,
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');
  };

  return (
    <div>
      <div className="container">
        <div className="header">
          <Button
            variant="outline"
            onClick={() => navigate('/warehouse/orders')}
            className="backButton"
          >
            ← العودة
          </Button>
          <div className="headerTitle">
            <h1 className="pageTitle">تفاصيل الطلب</h1>
            <Badge variant={getStatusBadgeVariant(order.status)}>
              {order.status}
            </Badge>
          </div>
        </div>

        {/* Order Header Info */}
        <Card className="orderHeader">
          <div className="orderInfo">
            <div className="infoGroup">
              <span className="label">رقم الطلب</span>
              <span className="value">{order.orderNum}</span>
            </div>
            <div className="infoGroup">
              <span className="label">الصيدلية</span>
              <span className="value">{order.pharmacy}</span>
            </div>
            <div className="infoGroup">
              <span className="label">التاريخ</span>
              <span className="value">{order.date}</span>
            </div>
            <div className="infoGroup">
              <span className="label">الإجمالي</span>
              <span className="value">{order.total}</span>
            </div>
          </div>
        </Card>

        {/* Timeline/Status */}
        <Card className="timelineCard">
          <h2 className="sectionTitle">حالة الطلب</h2>
          <div className="timeline">
            {statusSteps.map((step, index) => (
              <div
                key={step}
                className={`timelineStep ${
                  index <= currentStepIndex ? 'active' : ''
                }`}
              >
                <div className="stepCircle">{index + 1}</div>
                <div className="stepLabel">{step}</div>
              </div>
            ))}
          </div>
        </Card>

        <div className="twoColumn">
          {/* Products */}
          <Card className="section">
            <h2 className="sectionTitle">المنتجات</h2>
            <div className="tableWrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th>الإجمالي</th>
                    <th>السعر</th>
                    <th>الكمية</th>
                    <th>المنتج</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.id}>
                      <td>{product.total}</td>
                      <td>{product.unitPrice}</td>
                      <td>{product.quantity}</td>
                      <td>{product.name}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="summary">
              <div className="summaryRow">
                <span className="summaryLabel">عدد المنتجات:</span>
                <span className="summaryValue">{products.length}</span>
              </div>
              <div className="summaryRow">
                <span className="summaryLabel">إجمالي الكمية:</span>
                <span className="summaryValue">
                  {products.reduce((acc, p) => acc + p.quantity, 0)}
                </span>
              </div>
              <div className="summaryRow total">
                <span className="summaryLabel">الإجمالي:</span>
                <span className="summaryValue">{order.total}</span>
              </div>
            </div>
          </Card>

          {/* Pharmacy Info */}
          <Card className="section">
            <h2 className="sectionTitle">معلومات الصيدلية</h2>
            <div className="pharmacyInfo">
              <div className="infoItem">
                <span className="itemLabel">الاسم</span>
                <span className="itemValue">{pharmacyInfo.name}</span>
              </div>
              <div className="infoItem">
                <span className="itemLabel">الهاتف</span>
                <a href={`tel:${pharmacyInfo.phone}`} className="link">
                  {pharmacyInfo.phone}
                </a>
              </div>
              <div className="infoItem">
                <span className="itemLabel">البريد الإلكتروني</span>
                <a href={`mailto:${pharmacyInfo.email}`} className="link">
                  {pharmacyInfo.email}
                </a>
              </div>
              <div className="infoItem">
                <span className="itemLabel">العنوان</span>
                <span className="itemValue">{pharmacyInfo.address}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        {order.status === 'جديد' && (
          <Card className="actionCard">
            <div className="actions">
              <Button variant="success" size="lg" onClick={handleAccept}>
                قبول الطلب
              </Button>
              <Button
                variant="danger"
                size="lg"
                onClick={() => setShowRejectModal(true)}
              >
                رفض الطلب
              </Button>
            </div>
          </Card>
        )}

        {order.status === 'قيد التجهيز' && (
          <Card className="actionCard">
            <div className="actions">
              <Button variant="success" size="lg" onClick={handleMarkReady}>
                جاهز للتسليم
              </Button>
            </div>
          </Card>
        )}

        {order.status === 'جاهز للتسليم' && (
          <Card className="actionCard">
            <div className="actions">
              <Button variant="success" size="lg" onClick={handleMarkDelivered}>
                تم التسليم
              </Button>
            </div>
          </Card>
        )}

        {/* Messages Section */}
        <Card className="messagesCard">
          <h2 className="sectionTitle">الرسائل</h2>
          <div className="messagesContainer">
            <div className="messagesList">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`message ${
                    msg.isOwn ? 'own' : 'other'
                  }`}
                >
                  <div className="messageBubble">
                    <p className="messageText">{msg.message}</p>
                    <span className="messageTime">{msg.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="messageInput">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
                placeholder="اكتب رسالتك..."
                className="input"
              />
              <Button variant="primary" onClick={handleSendMessage}>
                إرسال
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <Modal
          title="رفض الطلب"
          onClose={() => {
            setShowRejectModal(false);
            setRejectReason('');
          }}
        >
          <div className="modalContent">
            <p>الرجاء إدخال سبب الرفض:</p>
            <textarea
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              placeholder="أدخل سبب الرفض..."
              className="reasonTextarea"
              rows="4"
            />
            <div className="modalActions">
              <Button variant="danger" onClick={handleReject}>
                تأكيد الرفض
              </Button>
              <Button
                variant="secondary"
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectReason('');
                }}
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

export default OrderDetailPage;
