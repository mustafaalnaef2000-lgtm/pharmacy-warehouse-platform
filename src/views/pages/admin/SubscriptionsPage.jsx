import React, { useState, useMemo } from 'react';
import { Card, Badge, SearchBar, Modal } from '../../components';
import './SubscriptionsPage.css';

const SubscriptionsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [planFilter, setPlanFilter] = useState('الكل');
  const [statusFilter, setStatusFilter] = useState('الكل');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSub, setSelectedSub] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const itemsPerPage = 10;

  const [subscriptions] = useState([
    {
      id: 1,
      user: 'صيدلية الشفاء',
      type: 'صيدلية',
      plan: 'برونز',
      startDate: '2024-01-15',
      endDate: '2024-07-15',
      status: 'نشط',
      amount: '₪ 499',
      remainingDays: 88,
      history: [
        { date: '2024-01-15', action: 'تفعيل', amount: '₪ 499' },
      ],
    },
    {
      id: 2,
      user: 'مستودع الدواء العام',
      type: 'مستودع',
      plan: 'فضة',
      startDate: '2024-02-10',
      endDate: '2024-08-10',
      status: 'نشط',
      amount: '₪ 999',
      remainingDays: 114,
      history: [
        { date: '2024-02-10', action: 'تفعيل', amount: '₪ 999' },
      ],
    },
    {
      id: 3,
      user: 'صيدلية النور',
      type: 'صيدلية',
      plan: 'ذهب',
      startDate: '2024-03-01',
      endDate: '2025-03-01',
      status: 'نشط',
      amount: '₪ 1,999',
      remainingDays: 348,
      history: [
        { date: '2024-03-01', action: 'تفعيل', amount: '₪ 1,999' },
      ],
    },
    {
      id: 4,
      user: 'صيدلية الأمل',
      type: 'صيدلية',
      plan: 'برونز',
      startDate: '2023-12-01',
      endDate: '2024-06-01',
      status: 'منتهي',
      amount: '₪ 499',
      remainingDays: 0,
      history: [
        { date: '2023-12-01', action: 'تفعيل', amount: '₪ 499' },
      ],
    },
    {
      id: 5,
      user: 'مستودع الصحة والعافية',
      type: 'مستودع',
      plan: 'تجريبية',
      startDate: '2024-04-10',
      endDate: '2024-05-10',
      status: 'نشط',
      amount: 'مجاني',
      remainingDays: 22,
      history: [
        { date: '2024-04-10', action: 'تفعيل', amount: 'مجاني' },
      ],
    },
    {
      id: 6,
      user: 'صيدلية الصحة',
      type: 'صيدلية',
      plan: 'فضة',
      startDate: '2024-03-15',
      endDate: '2024-09-15',
      status: 'نشط',
      amount: '₪ 999',
      remainingDays: 150,
      history: [
        { date: '2024-03-15', action: 'تفعيل', amount: '₪ 999' },
      ],
    },
    {
      id: 7,
      user: 'صيدلية الرحمة',
      type: 'صيدلية',
      plan: 'برونز',
      startDate: '2023-11-01',
      endDate: '2024-05-01',
      status: 'منتهي',
      amount: '₪ 499',
      remainingDays: 0,
      history: [
        { date: '2023-11-01', action: 'تفعيل', amount: '₪ 499' },
      ],
    },
    {
      id: 8,
      user: 'مستودع الحياة',
      type: 'مستودع',
      plan: 'ذهب',
      startDate: '2024-01-01',
      endDate: '2025-01-01',
      status: 'نشط',
      amount: '₪ 1,999',
      remainingDays: 257,
      history: [
        { date: '2024-01-01', action: 'تفعيل', amount: '₪ 1,999' },
      ],
    },
    {
      id: 9,
      user: 'صيدلية الأمان',
      type: 'صيدلية',
      plan: 'تجريبية',
      startDate: '2024-04-15',
      endDate: '2024-05-15',
      status: 'نشط',
      amount: 'مجاني',
      remainingDays: 27,
      history: [
        { date: '2024-04-15', action: 'تفعيل', amount: 'مجاني' },
      ],
    },
    {
      id: 10,
      user: 'صيدلية الطب',
      type: 'صيدلية',
      plan: 'فضة',
      startDate: '2024-04-01',
      endDate: '2024-10-01',
      status: 'نشط',
      amount: '₪ 999',
      remainingDays: 166,
      history: [
        { date: '2024-04-01', action: 'تفعيل', amount: '₪ 999' },
      ],
    },
  ]);

  const [statCards] = useState([
    {
      label: 'اشتراكات نشطة',
      value: subscriptions.filter((s) => s.status === 'نشط').length,
      color: '#10b981',
    },
    {
      label: 'إيرادات الشهر',
      value: '₪ 8,450',
      color: '#3b82f6',
    },
    {
      label: 'اشتراكات منتهية',
      value: subscriptions.filter((s) => s.status === 'منتهي').length,
      color: '#ef4444',
    },
    {
      label: 'تجريبية',
      value: subscriptions.filter((s) => s.plan === 'تجريبية').length,
      color: '#f59e0b',
    },
  ]);

  const filteredSubs = useMemo(() => {
    return subscriptions.filter((sub) => {
      const matchesSearch =
        sub.user.includes(searchTerm) ||
        sub.type.includes(searchTerm);
      const matchesPlan =
        planFilter === 'الكل' || sub.plan === planFilter;
      const matchesStatus =
        statusFilter === 'الكل' || sub.status === statusFilter;

      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [searchTerm, planFilter, statusFilter, subscriptions]);

  const paginatedSubs = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredSubs.slice(start, end);
  }, [filteredSubs, currentPage]);

  const totalPages = Math.ceil(filteredSubs.length / itemsPerPage);

  const getStatusBadge = (status) => {
    return status === 'نشط' ? 'success' : 'danger';
  };

  const getPlanBadge = (plan) => {
    const variants = {
      برونز: 'warning',
      فضة: 'info',
      ذهب: 'success',
      تجريبية: 'secondary',
    };
    return variants[plan] || 'default';
  };

  return (
    <div>
      <div className="container">
        <h1 className="pageTitle">إدارة الاشتراكات</h1>

        {/* Stats */}
        <div className="statsGrid">
          {statCards.map((card, idx) => (
            <Card key={idx} className="statCard">
              <div className="cardLabel">{card.label}</div>
              <div className="cardValue">{card.value}</div>
            </Card>
          ))}
        </div>

        {/* Filters */}
        <Card className="filterCard">
          <div className="searchBar">
            <SearchBar
              placeholder="بحث عن مستخدم..."
              value={searchTerm}
              onChange={setSearchTerm}
            />
          </div>

          <div className="filters">
            <div className="filterGroup">
              <label className="filterLabel">الخطة</label>
              <select
                value={planFilter}
                onChange={(e) => {
                  setPlanFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterSelect"
              >
                <option value="الكل">الكل</option>
                <option value="برونز">برونز</option>
                <option value="فضة">فضة</option>
                <option value="ذهب">ذهب</option>
                <option value="تجريبية">تجريبية</option>
              </select>
            </div>

            <div className="filterGroup">
              <label className="filterLabel">الحالة</label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterSelect"
              >
                <option value="الكل">الكل</option>
                <option value="نشط">نشط</option>
                <option value="منتهي">منتهي</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Subscriptions Table */}
        <Card className="tableCard">
          <div className="tableWrapper">
            <table className="table">
              <thead>
                <tr className="tableHeader">
                  <th className="th">الإجراءات</th>
                  <th className="th">الحالة</th>
                  <th className="th">تاريخ الانتهاء</th>
                  <th className="th">تاريخ البداية</th>
                  <th className="th">الخطة</th>
                  <th className="th">المبلغ</th>
                  <th className="th">النوع</th>
                  <th className="th">المستخدم</th>
                </tr>
              </thead>
              <tbody>
                {paginatedSubs.map((sub) => (
                  <tr key={sub.id} className="tableRow">
                    <td className="td">
                      <button
                        className="viewButton"
                        onClick={() => {
                          setSelectedSub(sub);
                          setShowModal(true);
                        }}
                      >
                        عرض التفاصيل
                      </button>
                    </td>
                    <td className="td">
                      <Badge variant={getStatusBadge(sub.status)}>
                        {sub.status}
                      </Badge>
                    </td>
                    <td className="td">{sub.endDate}</td>
                    <td className="td">{sub.startDate}</td>
                    <td className="td">
                      <Badge variant={getPlanBadge(sub.plan)}>
                        {sub.plan}
                      </Badge>
                    </td>
                    <td className="td">{sub.amount}</td>
                    <td className="td">{sub.type}</td>
                    <td className="td">{sub.user}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {paginatedSubs.length === 0 && (
              <div className="emptyState">
                <p>لا توجد اشتراكات</p>
              </div>
            )}
          </div>
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="paginationContainer">
            <div className="pagination">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="paginationButton"
              >
                السابق
              </button>
              <span className="pageInfo">
                صفحة {currentPage} من {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="paginationButton"
              >
                التالي
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {showModal && selectedSub && (
        <Modal
          title={`تفاصيل الاشتراك - ${selectedSub.user}`}
          onClose={() => setShowModal(false)}
        >
          <div className="modalContent">
            <div className="detailsGrid">
              <div className="detailItem">
                <span className="label">المستخدم</span>
                <span className="value">{selectedSub.user}</span>
              </div>
              <div className="detailItem">
                <span className="label">النوع</span>
                <span className="value">{selectedSub.type}</span>
              </div>
              <div className="detailItem">
                <span className="label">الخطة</span>
                <Badge variant={getPlanBadge(selectedSub.plan)}>
                  {selectedSub.plan}
                </Badge>
              </div>
              <div className="detailItem">
                <span className="label">الحالة</span>
                <Badge variant={getStatusBadge(selectedSub.status)}>
                  {selectedSub.status}
                </Badge>
              </div>
              <div className="detailItem">
                <span className="label">تاريخ البداية</span>
                <span className="value">{selectedSub.startDate}</span>
              </div>
              <div className="detailItem">
                <span className="label">تاريخ الانتهاء</span>
                <span className="value">{selectedSub.endDate}</span>
              </div>
              <div className="detailItem">
                <span className="label">الأيام المتبقية</span>
                <span className="value">{selectedSub.remainingDays}</span>
              </div>
              <div className="detailItem">
                <span className="label">المبلغ</span>
                <span className="value">{selectedSub.amount}</span>
              </div>
            </div>

            {selectedSub.remainingDays > 0 && (
              <div className="progressBar">
                <div
                  className="progressFill"
                  style={{
                    width: `${(selectedSub.remainingDays / 365) * 100}%`,
                  }}
                ></div>
              </div>
            )}

            <h3 className="historyTitle">السجل</h3>
            <div className="history">
              {selectedSub.history.map((entry, idx) => (
                <div key={idx} className="historyItem">
                  <span className="historyDate">{entry.date}</span>
                  <span className="historyAction">{entry.action}</span>
                  <span className="historyAmount">{entry.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default SubscriptionsPage;
