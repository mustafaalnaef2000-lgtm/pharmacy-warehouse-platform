import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, Badge, DataTable } from '../../components';
import './DashboardPage.css';

const DashboardPage = () => {
  const [statCards] = useState([
    {
      id: 1,
      label: 'إجمالي الطلبات',
      value: 1250,
      change: 12,
      icon: '📦',
    },
    {
      id: 2,
      label: 'المبالغ المنفقة',
      value: '45,230',
      change: 8,
      icon: '💰',
    },
    {
      id: 3,
      label: 'الطلبات النشطة',
      value: 45,
      change: -5,
      icon: '⚡',
    },
    {
      id: 4,
      label: 'المنتجات المطلوبة',
      value: 320,
      change: 15,
      icon: '📊',
    },
  ]);

  const [chartData] = useState([
    { month: 'يناير', orders: 45, amount: 12000 },
    { month: 'فبراير', orders: 52, amount: 15000 },
    { month: 'مارس', orders: 38, amount: 10500 },
    { month: 'أبريل', orders: 61, amount: 18000 },
    { month: 'مايو', orders: 55, amount: 16500 },
    { month: 'يونيو', orders: 67, amount: 20000 },
    { month: 'يوليو', orders: 72, amount: 22000 },
  ]);

  const [recentOrders] = useState([
    {
      id: 1,
      orderNumber: '#ORD-001',
      date: '2024-04-18',
      status: 'جديد',
      amount: '5,230 ر.س',
    },
    {
      id: 2,
      orderNumber: '#ORD-002',
      date: '2024-04-17',
      status: 'قيد التجهيز',
      amount: '3,450 ر.س',
    },
    {
      id: 3,
      orderNumber: '#ORD-003',
      date: '2024-04-16',
      status: 'جاهز',
      amount: '7,890 ر.س',
    },
    {
      id: 4,
      orderNumber: '#ORD-004',
      date: '2024-04-15',
      status: 'تم التسليم',
      amount: '2,100 ر.س',
    },
    {
      id: 5,
      orderNumber: '#ORD-005',
      date: '2024-04-14',
      status: 'مكتمل',
      amount: '4,560 ر.س',
    },
  ]);

  const [topProducts] = useState([
    {
      id: 1,
      name: 'باراسيتامول',
      count: 245,
      percentage: 95,
    },
    {
      id: 2,
      name: 'أموكسيسيلين',
      count: 198,
      percentage: 78,
    },
    {
      id: 3,
      name: 'إيبوبروفين',
      count: 175,
      percentage: 68,
    },
    {
      id: 4,
      name: 'فيتامين سي',
      count: 156,
      percentage: 60,
    },
  ]);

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

  const orderColumns = [
    {
      key: 'orderNumber',
      label: 'رقم الطلب',
    },
    {
      key: 'date',
      label: 'التاريخ',
      render: (value) => new Date(value).toLocaleDateString('ar-SA'),
    },
    {
      key: 'status',
      label: 'الحالة',
      render: (value) => (
        <Badge text={value} variant={getStatusVariant(value)} size="sm" />
      ),
    },
    {
      key: 'amount',
      label: 'الإجمالي',
    },
  ];

  return (
    <div>
      <div className="dashboardContainer">
        <div className="header">
          <h1 className="title">لوحة التحكم</h1>
          <p className="subtitle">مرحبا بك في صيدليات المستودع</p>
        </div>

        {/* Stat Cards */}
        <div className="statsGrid">
          {statCards.map((stat) => (
            <div key={stat.id} className="statCard">
              <div className="statIcon">{stat.icon}</div>
              <div className="statContent">
                <p className="statLabel">{stat.label}</p>
                <h3 className="statValue">{stat.value}</h3>
                <div className="statChange">
                  <span className={stat.change >= 0 ? 'positive' : 'negative'}>
                    {stat.change >= 0 ? '↑' : '↓'} {Math.abs(stat.change)}%
                  </span>
                  <span className="changeLabel">من الشهر السابق</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Chart Section */}
        <div className="chartSection">
          <Card title="حركة الطلبات خلال الشهر">
            <ResponsiveContainer width="100%" height={380}>
              <LineChart data={chartData} margin={{ top: 8, right: 12, left: 12, bottom: 0 }}>
                <defs>
                  <linearGradient id="ordersStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0B5F82" />
                    <stop offset="100%" stopColor="#10B981" />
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
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="url(#ordersStroke)"
                  strokeWidth={3}
                  name="عدد الطلبات"
                  dot={{ fill: '#0B5F82', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Bottom Section - Two Columns */}
        <div className="bottomSection">
          <div className="leftColumn">
            <Card title="آخر 5 طلبات">
              <DataTable
                columns={orderColumns}
                data={recentOrders}
                sortable={false}
              />
            </Card>
          </div>

          <div className="rightColumn">
            <Card title="أكثر المنتجات طلباً">
              <div className="productsList">
                {topProducts.map((product) => (
                  <div key={product.id} className="productItem">
                    <div className="productInfo">
                      <p className="productName">{product.name}</p>
                      <p className="productCount">{product.count} طلب</p>
                    </div>
                    <div className="productBar">
                      <div
                        className="barFill"
                        style={{ width: `${product.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
