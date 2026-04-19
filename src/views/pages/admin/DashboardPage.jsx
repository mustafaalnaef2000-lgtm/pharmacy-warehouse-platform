import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, Badge, Button } from '../../components';
import './DashboardPage.css';

const DashboardPage = () => {
  const [statCards] = useState([
    {
      id: 1,
      label: 'إجمالي المستخدمين',
      value: 1250,
      icon: '👥',
      color: '#3b82f6',
    },
    {
      id: 2,
      label: 'الطلبات',
      value: 5432,
      icon: '📦',
      color: '#10b981',
    },
    {
      id: 3,
      label: 'إيرادات الاشتراكات',
      value: '₪ 125,450',
      icon: '💰',
      color: '#f59e0b',
    },
    {
      id: 4,
      label: 'التسجيلات المعلقة',
      value: 18,
      icon: '⏳',
      color: '#ef4444',
    },
  ]);

  const [chartData] = useState([
    { month: 'يناير', users: 800, orders: 1200 },
    { month: 'فبراير', users: 920, orders: 1400 },
    { month: 'مارس', users: 1050, orders: 1600 },
    { month: 'أبريل', users: 1150, orders: 1800 },
    { month: 'مايو', users: 1220, orders: 2000 },
    { month: 'يونيو', users: 1250, orders: 2200 },
    { month: 'يوليو', users: 1280, orders: 2400 },
    { month: 'أغسطس', users: 1320, orders: 2600 },
    { month: 'سبتمبر', users: 1380, orders: 2800 },
    { month: 'أكتوبر', users: 1420, orders: 3000 },
    { month: 'نوفمبر', users: 1450, orders: 3200 },
    { month: 'ديسمبر', users: 1500, orders: 3400 },
  ]);

  const [pendingRegistrations] = useState([
    {
      id: 1,
      name: 'صيدلية النور',
      type: 'صيدلية',
      date: '2024-04-18',
      licenseNum: 'LIC-2024-001',
    },
    {
      id: 2,
      name: 'مستودع الدواء العام',
      type: 'مستودع',
      date: '2024-04-17',
      licenseNum: 'LIC-2024-002',
    },
    {
      id: 3,
      name: 'صيدلية الشفاء',
      type: 'صيدلية',
      date: '2024-04-16',
      licenseNum: 'LIC-2024-003',
    },
    {
      id: 4,
      name: 'مستودع الصحة والعافية',
      type: 'مستودع',
      date: '2024-04-15',
      licenseNum: 'LIC-2024-004',
    },
  ]);

  const [platformActivity] = useState({
    activeNow: 342,
    todayOrders: 87,
    todayRevenue: '₪ 12,450',
  });

  const handleApproveRegistration = (registration) => {
    alert(`تم قبول تسجيل ${registration.name}`);
  };

  const handleRejectRegistration = (registration) => {
    alert(`تم رفض تسجيل ${registration.name}`);
  };

  const getTypeBadge = (type) => {
    return type === 'صيدلية' ? 'info' : 'warning';
  };

  return (
    <div>
      <div className="dashboardContainer">
        <h1 className="pageTitle">لوحة تحكم الإدارة</h1>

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
          <h2 className="sectionTitle">نمو المستخدمين والطلبات</h2>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData} margin={{ top: 8, right: 12, left: 12, bottom: 0 }}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0B5F82" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#0B5F82" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.7} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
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
              <Area
                type="monotone"
                dataKey="users"
                stroke="#0B5F82"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorUsers)"
                name="المستخدمون"
              />
              <Area
                type="monotone"
                dataKey="orders"
                stroke="#10B981"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorOrders)"
                name="الطلبات"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Two Column Section */}
        <div className="twoColumnSection">
          {/* Pending Registrations */}
          <Card className="section">
            <h2 className="sectionTitle">طلبات التسجيل المعلقة</h2>
            <div className="registrationsList">
              {pendingRegistrations.map((reg) => (
                <div key={reg.id} className="registrationItem">
                  <div className="regInfo">
                    <div className="regHeader">
                      <span className="regName">{reg.name}</span>
                      <Badge variant={getTypeBadge(reg.type)}>
                        {reg.type}
                      </Badge>
                    </div>
                    <p className="regMeta">
                      الترخيص: {reg.licenseNum}
                    </p>
                    <p className="regDate">{reg.date}</p>
                  </div>
                  <div className="actionButtons">
                    <Button
                      size="sm"
                      variant="success"
                      onClick={() => handleApproveRegistration(reg)}
                    >
                      قبول
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleRejectRegistration(reg)}
                    >
                      رفض
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Platform Activity */}
          <Card className="section">
            <h2 className="sectionTitle">نشاط المنصة</h2>
            <div className="activityStats">
              <div className="activityItem">
                <div className="activityValue">
                  {platformActivity.activeNow}
                </div>
                <div className="activityLabel">
                  مستخدمون نشطون الآن
                </div>
              </div>
              <div className="activityItem">
                <div className="activityValue">
                  {platformActivity.todayOrders}
                </div>
                <div className="activityLabel">طلبات اليوم</div>
              </div>
              <div className="activityItem">
                <div className="activityValue">
                  {platformActivity.todayRevenue}
                </div>
                <div className="activityLabel">إيراد اليوم</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
