import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { Card, Badge, Button } from '../../components';
import './DashboardPage.css';

const DashboardPage = () => {
  const [statCards] = useState([
    {
      id: 1,
      label: 'الطلبات الواردة',
      value: 28,
      icon: '📥',
      color: '#3b82f6',
    },
    {
      id: 2,
      label: 'إجمالي المبيعات',
      value: '₪ 125,450',
      icon: '💰',
      color: '#10b981',
    },
    {
      id: 3,
      label: 'المنتجات النشطة',
      value: 342,
      icon: '📦',
      color: '#f59e0b',
    },
    {
      id: 4,
      label: 'تنبيهات المخزون',
      value: 12,
      icon: '⚠️',
      color: '#ef4444',
    },
  ]);

  const [chartData] = useState([
    { month: 'يناير', sales: 24000 },
    { month: 'فبراير', sales: 31000 },
    { month: 'مارس', sales: 28000 },
    { month: 'أبريل', sales: 35000 },
    { month: 'مايو', sales: 42000 },
    { month: 'يونيو', sales: 45000 },
  ]);

  const [recentOrders] = useState([
    {
      id: 1,
      orderNum: '#ORD-001',
      pharmacyName: 'صيدلية الشفاء',
      amount: '₪ 2,450',
      date: '2024-04-18',
      status: 'جديد',
    },
    {
      id: 2,
      orderNum: '#ORD-002',
      pharmacyName: 'صيدلية النور',
      amount: '₪ 3,120',
      date: '2024-04-17',
      status: 'قيد التجهيز',
    },
    {
      id: 3,
      orderNum: '#ORD-003',
      pharmacyName: 'صيدلية الأمل',
      amount: '₪ 1,890',
      date: '2024-04-16',
      status: 'جاهز للتسليم',
    },
    {
      id: 4,
      orderNum: '#ORD-004',
      pharmacyName: 'صيدلية الصحة',
      amount: '₪ 2,760',
      date: '2024-04-15',
      status: 'تم التسليم',
    },
  ]);

  const [alerts] = useState([
    {
      id: 1,
      type: 'low-stock',
      productName: 'دواء الأسبرين',
      currentQty: 45,
      unit: 'عبوة',
      priority: 'orange',
    },
    {
      id: 2,
      type: 'low-stock',
      productName: 'شراب السعال',
      currentQty: 12,
      unit: 'زجاجة',
      priority: 'orange',
    },
    {
      id: 3,
      type: 'expiry',
      productName: 'مرهم الجروح',
      expiryDate: '2024-05-15',
      currentQty: 78,
      priority: 'red',
    },
    {
      id: 4,
      type: 'low-stock',
      productName: 'حبوب الفيتامين',
      currentQty: 8,
      unit: 'علبة',
      priority: 'orange',
    },
  ]);

  const handleAccept = (order) => {
    alert(`تم قبول الطلب ${order.orderNum}`);
  };

  const handleReject = (order) => {
    alert(`تم رفض الطلب ${order.orderNum}`);
  };

  const getStatusBadgeVariant = (status) => {
    const variants = {
      'جديد': 'warning',
      'قيد التجهيز': 'info',
      'جاهز للتسليم': 'success',
      'تم التسليم': 'success',
    };
    return variants[status] || 'default';
  };

  return (
    <div>
      <div className="dashboardContainer">
        <h1 className="pageTitle">لوحة تحكم المستودع</h1>

        {/* Stat Cards */}
        <div className="statsGrid">
          {statCards.map((card) => (
            <Card key={card.id} className="statCard">
              <div className="cardHeader">
                <span className="cardIcon">{card.icon}</span>
                <span className="cardLabel">{card.label}</span>
              </div>
              <div className="cardValue">{card.value}</div>
            </Card>
          ))}
        </div>

        {/* Chart Section */}
        <Card className="chartCard">
          <h2 className="sectionTitle">المبيعات حسب الشهر</h2>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chartData} margin={{ top: 8, right: 12, left: 12, bottom: 0 }}>
              <defs>
                <linearGradient id="salesBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E88B0" stopOpacity={1} />
                  <stop offset="100%" stopColor="#0B5F82" stopOpacity={1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" stroke="#64748B" tick={{ fontSize: 12 }} />
              <YAxis stroke="#64748B" tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  borderRadius: 10,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 14px 28px -6px rgba(15, 23, 42, 0.10)',
                  direction: 'rtl',
                }}
                cursor={{ fill: 'rgba(11, 95, 130, 0.06)' }}
              />
              <Legend />
              <Bar dataKey="sales" fill="url(#salesBar)" name="المبيعات" radius={[8, 8, 0, 0]}>
                {chartData.map((_, i) => (
                  <Cell key={i} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Recent Orders and Alerts */}
        <div className="twoColumnSection">
          {/* Recent Orders */}
          <Card className="section">
            <h2 className="sectionTitle">آخر الطلبات الواردة</h2>
            <div className="ordersList">
              {recentOrders.map((order) => (
                <div key={order.id} className="orderItem">
                  <div className="orderInfo">
                    <div className="orderHeader">
                      <span className="orderNum">{order.orderNum}</span>
                      <Badge variant={getStatusBadgeVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </div>
                    <p className="pharmacyName">{order.pharmacyName}</p>
                    <div className="orderMeta">
                      <span>{order.date}</span>
                      <span className="amount">{order.amount}</span>
                    </div>
                  </div>
                  {order.status === 'جديد' && (
                    <div className="actionButtons">
                      <Button
                        size="sm"
                        variant="success"
                        onClick={() => handleAccept(order)}
                      >
                        قبول
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleReject(order)}
                      >
                        رفض
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Alerts */}
          <Card className="section">
            <h2 className="sectionTitle">تنبيهات</h2>
            <div className="alertsList">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`alertItem alert-${alert.priority}`}
                >
                  <div className="alertIcon">
                    {alert.priority === 'orange' ? '⚠️' : '⛔'}
                  </div>
                  <div className="alertContent">
                    <h4 className="alertTitle">{alert.productName}</h4>
                    {alert.type === 'low-stock' && (
                      <p className="alertMessage">
                        المخزون منخفض: {alert.currentQty} {alert.unit}
                      </p>
                    )}
                    {alert.type === 'expiry' && (
                      <p className="alertMessage">
                        قرب الانتهاء: {alert.expiryDate}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
