import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, Badge, Button, DataTable, Modal, StarRating } from '../../components';
import { AiOutlineDownload, AiOutlineSend } from 'react-icons/ai';
import './OrderDetailPage.css';

const OrderDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'العميل',
      message: 'متى سيتم تجهيز الطلب؟',
      timestamp: '2024-04-18 10:30',
    },
    {
      id: 2,
      sender: 'المستودع',
      message: 'سيتم التجهيز اليوم والتسليم غدا',
      timestamp: '2024-04-18 11:00',
    },
  ]);
  const [messageText, setMessageText] = useState('');

  const [order] = useState({
    id: id || 1,
    orderNumber: '#ORD-001',
    date: '2024-04-18',
    status: 'جديد',
    statusSteps: [
      { step: 'جديد', completed: true, date: '2024-04-18' },
      { step: 'قيد التجهيز', completed: false, date: null },
      { step: 'جاهز', completed: false, date: null },
      { step: 'تم التسليم', completed: false, date: null },
      { step: 'مكتمل', completed: false, date: null },
    ],
    items: [
      {
        id: 1,
        name: 'باراسيتامول',
        quantity: 10,
        unitPrice: 25.5,
        total: 255,
      },
      {
        id: 2,
        name: 'أموكسيسيلين',
        quantity: 5,
        unitPrice: 45.0,
        total: 225,
      },
      {
        id: 3,
        name: 'فيتامين سي',
        quantity: 20,
        unitPrice: 35.0,
        total: 700,
      },
    ],
    subtotal: 1180,
    tax: 177,
    total: 1357,
    warehouse: {
      id: 1,
      name: 'مستودع جدة الرئيسي',
      city: 'جدة',
      address: 'شارع الملك فهد، الحمراء',
      phone: '+966 50 1234567',
      rating: 4.5,
    },
  });

  const getCurrentStepIndex = () => {
    return order.statusSteps.findIndex((step) => step.completed);
  };

  const itemColumns = [
    {
      key: 'name',
      label: 'اسم المنتج',
    },
    {
      key: 'quantity',
      label: 'الكمية',
    },
    {
      key: 'unitPrice',
      label: 'السعر الواحد',
      render: (value) => `${value} ر.س`,
    },
    {
      key: 'total',
      label: 'الإجمالي',
      render: (value) => `${value} ر.س`,
    },
  ];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: 'العميل',
        message: messageText,
        timestamp: new Date().toLocaleString('ar-SA'),
      };
      setMessages([...messages, newMessage]);
      setMessageText('');
    }
  };

  const handleRating = () => {
    if (rating > 0) {
      console.log(`Rating submitted: ${rating} stars, Review: ${review}`);
      setIsModalOpen(false);
      setRating(0);
      setReview('');
    }
  };

  const getStatusVariant = (status) => {
    switch (status) {
      case 'جديد':
        return 'info';
      case 'قيد التجهيز':
        return 'warning';
      case 'جاهز':
        return 'primary';
      case 'تم التسليم':
        return 'success';
      case 'مكتمل':
        return 'success';
      default:
        return 'gray';
    }
  };

  return (
    <div className="orderDetailContainer">
        <div className="breadcrumb">
          <Link to="/pharmacy/orders">الطلبات</Link>
          <span>/</span>
          <span>{order.orderNumber}</span>
        </div>

        {/* Header */}
        <div className="header">
          <div className="headerContent">
            <h1 className="title">{order.orderNumber}</h1>
            <p className="date">
              {new Date(order.date).toLocaleDateString('ar-SA')}
            </p>
          </div>
          <Badge
            text={order.status}
            variant={getStatusVariant(order.status)}
          />
        </div>

        {/* Status Timeline */}
        <Card title="حالة الطلب" className="statusCard">
          <div className="timeline">
            {order.statusSteps.map((step, index) => (
              <div key={index} className="timelineStep">
                <div
                  className={`stepCircle ${
                    step.completed ? 'completed' : ''
                  }`}
                >
                  {step.completed ? '✓' : index + 1}
                </div>
                <div className="stepContent">
                  <h4 className="stepLabel">{step.step}</h4>
                  {step.date && (
                    <p className="stepDate">
                      {new Date(step.date).toLocaleDateString('ar-SA')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Items Table */}
        <Card title="المنتجات" className="itemsCard">
          <DataTable
            columns={itemColumns}
            data={order.items}
            sortable={false}
          />
        </Card>

        {/* Order Summary */}
        <div className="summarySection">
          <Card title="ملخص الطلب" className="summaryCard">
            <div className="summaryContent">
              <div className="summaryRow">
                <span>المجموع الفرعي:</span>
                <span>{order.subtotal} ر.س</span>
              </div>
              <div className="summaryRow">
                <span>الضريبة:</span>
                <span>{order.tax} ر.س</span>
              </div>
              <div className={`summaryRow total`}>
                <span>الإجمالي:</span>
                <span>{order.total} ر.س</span>
              </div>
            </div>
          </Card>

          {/* Warehouse Info */}
          <Card title="معلومات المستودع">
            <div className="warehouseInfo">
              <h4 className="warehouseName">{order.warehouse.name}</h4>
              <p className="warehouseCity">{order.warehouse.city}</p>
              <p className="warehouseAddress">
                {order.warehouse.address}
              </p>
              <p className="warehousePhone">
                {order.warehouse.phone}
              </p>
              <div className="warehouseRating">
                <StarRating
                  rating={order.warehouse.rating}
                  readOnly
                  showValue
                  size="sm"
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="actionsSection">
          {order.status === 'جديد' && (
            <Button variant="danger">إلغاء الطلب</Button>
          )}
          {order.status === 'تم التسليم' && (
            <Button onClick={() => setIsModalOpen(true)}>
              تأكيد الاستلام
            </Button>
          )}
          {order.status === 'مكتمل' && (
            <Button onClick={() => setIsModalOpen(true)}>
              تقييم المستودع
            </Button>
          )}
          <Button variant="secondary" icon={AiOutlineDownload}>
            تحميل الفاتورة
          </Button>
        </div>

        {/* Messages Section */}
        <Card title="الرسائل" className="messagesCard">
          <div className="messagesList">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`message ${
                  msg.sender === 'العميل' ? 'sent' : 'received'
                }`}
              >
                <div className="messageBubble">
                  <p className="messageText">{msg.message}</p>
                  <span className="messageTime">{msg.timestamp}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="messageInput">
            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="أكتب رسالتك..."
              className="inputField"
            />
            <button
              onClick={handleSendMessage}
              className="sendBtn"
              title="إرسال"
            >
              <AiOutlineSend />
            </button>
          </div>
        </Card>

        {/* Rating Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="تقييم المستودع"
          size="md"
        >
          <div className="modalContent">
            <div className="ratingSection">
              <p className="ratingLabel">ما رأيك في المستودع؟</p>
              <StarRating
                rating={rating}
                onChange={setRating}
                size="lg"
              />
            </div>

            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="أضف تعليق (اختياري)..."
              className="reviewTextarea"
              rows={4}
            />
          </div>

          <div className="modalFooter">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              إلغاء
            </Button>
            <Button onClick={handleRating} disabled={rating === 0}>
              إرسال التقييم
            </Button>
          </div>
        </Modal>
    </div>
  );
};

export default OrderDetailPage;
