import React, { useState } from 'react';
import { Card, Button } from '../../components';
import './NotificationsPage.css';

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'request',
      icon: '📦',
      title: 'طلب جديد وارد',
      message: 'استلمت طلب رقم #ORD-001 من صيدلية النور',
      time: '5 دقائق',
      read: false,
    },
    {
      id: 2,
      type: 'request',
      icon: '✅',
      title: 'تم قبول الطلب',
      message: 'تم قبول طلبك رقم #ORD-002 من قبل المستودع',
      time: 'ساعة واحدة',
      read: false,
    },
    {
      id: 3,
      type: 'system',
      icon: '🔔',
      title: 'تنبيه النظام',
      message: 'انتهت صلاحية اشتراكك قريباً',
      time: '3 ساعات',
      read: false,
    },
    {
      id: 4,
      type: 'request',
      icon: '🚚',
      title: 'جاهز للتسليم',
      message: 'الطلب رقم #ORD-003 جاهز للتسليم اليوم',
      time: 'أمس',
      read: true,
    },
    {
      id: 5,
      type: 'system',
      icon: '⚠️',
      title: 'تنبيه المخزون',
      message: 'المخزون منخفض للمنتج: دواء الأسبرين',
      time: 'أمس',
      read: true,
    },
    {
      id: 6,
      type: 'request',
      icon: '📝',
      title: 'فاتورة جديدة',
      message: 'تم إنشاء فاتورة جديدة لطلبك رقم #ORD-004',
      time: '2024-04-16',
      read: true,
    },
    {
      id: 7,
      type: 'system',
      icon: '✨',
      title: 'ترحيب',
      message: 'أهلا وسهلا بك في منصة الصيدليات والمستودعات',
      time: '2024-04-15',
      read: true,
    },
    {
      id: 8,
      type: 'request',
      icon: '✅',
      title: 'تم التسليم',
      message: 'تم تسليم الطلب رقم #ORD-005 بنجاح',
      time: '2024-04-14',
      read: true,
    },
  ]);

  const [filterTab, setFilterTab] = useState('الكل');

  const filteredNotifications = notifications.filter((notif) => {
    if (filterTab === 'الكل') return true;
    if (filterTab === 'غير مقروءة') return !notif.read;
    if (filterTab === 'طلبات') return notif.type === 'request';
    if (filterTab === 'نظام') return notif.type === 'system';
    return true;
  });

  const handleMarkAsRead = (id) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(
      notifications.map((notif) => ({ ...notif, read: true }))
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div>
      <div className="container">
        <div className="header">
          <h1 className="pageTitle">الإشعارات</h1>
          {unreadCount > 0 && (
            <Button
              variant="secondary"
              size="sm"
              onClick={handleMarkAllAsRead}
            >
              تمييز الكل كمقروء
            </Button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="tabs">
          {['الكل', 'غير مقروءة', 'طلبات', 'نظام'].map((tab) => (
            <button
              key={tab}
              className={`tab ${filterTab === tab ? 'active' : ''}`}
              onClick={() => setFilterTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        {filteredNotifications.length > 0 ? (
          <div className="notificationsList">
            {filteredNotifications.map((notif) => (
              <Card
                key={notif.id}
                className={`notificationItem ${
                  !notif.read ? 'unread' : ''
                }`}
                onClick={() => !notif.read && handleMarkAsRead(notif.id)}
              >
                <div className="itemContent">
                  <span className="notifIcon">{notif.icon}</span>
                  <div className="textContent">
                    <h3 className="title">{notif.title}</h3>
                    <p className="message">{notif.message}</p>
                    <span className="time">{notif.time}</span>
                  </div>
                </div>
                <button
                  className="deleteButton"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(notif.id);
                  }}
                  title="حذف"
                >
                  🗑️
                </button>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="emptyState">
            <div className="emptyContent">
              <span className="emptyIcon">📭</span>
              <p className="emptyText">لا توجد إشعارات</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
