import React, { useState, useMemo } from 'react';
import { Card, Badge, Button, SearchBar, Modal } from '../../components';
import './UsersManagePage.css';

const UsersManagePage = () => {
  const [activeTab, setActiveTab] = useState('users');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('الكل');
  const [statusFilter, setStatusFilter] = useState('الكل');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [users] = useState([
    {
      id: 1,
      name: 'أحمد محمد',
      type: 'صيدلية',
      email: 'ahmad@pharmacy.com',
      phone: '+966-12-345-6789',
      status: 'نشط',
      registrationDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'فاطمة علي',
      type: 'مستودع',
      email: 'fatima@warehouse.com',
      phone: '+966-12-345-6790',
      status: 'نشط',
      registrationDate: '2024-01-20',
    },
    {
      id: 3,
      name: 'محمود سعيد',
      type: 'صيدلية',
      email: 'mahmoud@pharmacy.com',
      phone: '+966-12-345-6791',
      status: 'معلق',
      registrationDate: '2024-02-10',
    },
    {
      id: 4,
      name: 'مريم جمال',
      type: 'مستودع',
      email: 'maryam@warehouse.com',
      phone: '+966-12-345-6792',
      status: 'نشط',
      registrationDate: '2024-02-15',
    },
    {
      id: 5,
      name: 'علي حسن',
      type: 'صيدلية',
      email: 'ali@pharmacy.com',
      phone: '+966-12-345-6793',
      status: 'مرفوض',
      registrationDate: '2024-03-01',
    },
    {
      id: 6,
      name: 'سارة إبراهيم',
      type: 'مستودع',
      email: 'sarah@warehouse.com',
      phone: '+966-12-345-6794',
      status: 'نشط',
      registrationDate: '2024-03-10',
    },
    {
      id: 7,
      name: 'عمر خالد',
      type: 'صيدلية',
      email: 'omar@pharmacy.com',
      phone: '+966-12-345-6795',
      status: 'معلق',
      registrationDate: '2024-03-15',
    },
    {
      id: 8,
      name: 'ليلى محمود',
      type: 'مستودع',
      email: 'leila@warehouse.com',
      phone: '+966-12-345-6796',
      status: 'نشط',
      registrationDate: '2024-03-20',
    },
    {
      id: 9,
      name: 'خالد أحمد',
      type: 'صيدلية',
      email: 'khaled@pharmacy.com',
      phone: '+966-12-345-6797',
      status: 'نشط',
      registrationDate: '2024-04-01',
    },
    {
      id: 10,
      name: 'نور علي',
      type: 'مستودع',
      email: 'noor@warehouse.com',
      phone: '+966-12-345-6798',
      status: 'نشط',
      registrationDate: '2024-04-10',
    },
    {
      id: 11,
      name: 'رشا محمد',
      type: 'صيدلية',
      email: 'rasha@pharmacy.com',
      phone: '+966-12-345-6799',
      status: 'معلق',
      registrationDate: '2024-04-15',
    },
    {
      id: 12,
      name: 'يوسف إبراهيم',
      type: 'مستودع',
      email: 'youssef@warehouse.com',
      phone: '+966-12-345-6800',
      status: 'نشط',
      registrationDate: '2024-04-18',
    },
  ]);

  const [pendingRegistrations] = useState([
    {
      id: 1,
      name: 'صيدلية النور',
      type: 'صيدلية',
      email: 'support@alnoor.com',
      phone: '+966-12-345-6801',
      licenseNum: 'LIC-2024-001',
      date: '2024-04-18',
    },
    {
      id: 2,
      name: 'مستودع الدواء العام',
      type: 'مستودع',
      email: 'info@warehouse.com',
      phone: '+966-12-345-6802',
      licenseNum: 'LIC-2024-002',
      date: '2024-04-17',
    },
    {
      id: 3,
      name: 'صيدلية الشفاء',
      type: 'صيدلية',
      email: 'contact@shifa.com',
      phone: '+966-12-345-6803',
      licenseNum: 'LIC-2024-003',
      date: '2024-04-16',
    },
    {
      id: 4,
      name: 'مستودع الصحة والعافية',
      type: 'مستودع',
      email: 'hello@health.com',
      phone: '+966-12-345-6804',
      licenseNum: 'LIC-2024-004',
      date: '2024-04-15',
    },
  ]);

  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const filteredUsers = useMemo(() => {
    let filtered = activeTab === 'users' ? users : pendingRegistrations;

    return filtered.filter((user) => {
      const matchesSearch =
        user.name.includes(searchTerm) ||
        user.email.includes(searchTerm);
      const matchesType =
        typeFilter === 'الكل' || user.type === typeFilter;

      if (activeTab === 'users') {
        const matchesStatus =
          statusFilter === 'الكل' || user.status === statusFilter;
        return matchesSearch && matchesType && matchesStatus;
      }

      return matchesSearch && matchesType;
    });
  }, [searchTerm, typeFilter, statusFilter, activeTab, users, pendingRegistrations]);

  const paginatedUsers = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredUsers.slice(start, end);
  }, [filteredUsers, currentPage]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setShowDetailsModal(true);
  };

  const handleActivate = (user) => {
    alert(`تم تفعيل حساب ${user.name}`);
  };

  const handleSuspend = (user) => {
    alert(`تم إيقاف حساب ${user.name}`);
  };

  const handleApprove = (user) => {
    alert(`تم قبول طلب ${user.name}`);
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert('الرجاء إدخال سبب الرفض');
      return;
    }
    alert(`تم رفض طلب ${selectedUser.name}`);
    setShowRejectModal(false);
    setRejectReason('');
  };

  const getStatusBadgeVariant = (status) => {
    const variants = {
      نشط: 'success',
      معلق: 'warning',
      مرفوض: 'danger',
    };
    return variants[status] || 'default';
  };

  const getTypeBadge = (type) => {
    return type === 'صيدلية' ? 'info' : 'warning';
  };

  return (
    <div>
      <div className="container">
        <h1 className="pageTitle">إدارة المستخدمين</h1>

        {/* Tabs */}
        <div className="tabs">
          <button
            className={`tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('users');
              setCurrentPage(1);
            }}
          >
            المستخدمون
          </button>
          <button
            className={`tab ${activeTab === 'registrations' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('registrations');
              setCurrentPage(1);
            }}
          >
            طلبات التسجيل
          </button>
        </div>

        {/* Filters */}
        <Card className="filterCard">
          <div className="searchBar">
            <SearchBar
              placeholder="بحث عن المستخدم..."
              value={searchTerm}
              onChange={setSearchTerm}
            />
          </div>

          <div className="filters">
            <div className="filterGroup">
              <label className="filterLabel">النوع</label>
              <select
                value={typeFilter}
                onChange={(e) => {
                  setTypeFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterSelect"
              >
                <option value="الكل">الكل</option>
                <option value="صيدلية">صيدلية</option>
                <option value="مستودع">مستودع</option>
              </select>
            </div>

            {activeTab === 'users' && (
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
                  <option value="معلق">معلق</option>
                  <option value="مرفوض">مرفوض</option>
                </select>
              </div>
            )}
          </div>
        </Card>

        {/* Users Table */}
        <Card className="tableCard">
          <div className="tableWrapper">
            <table className="table">
              <thead>
                <tr className="tableHeader">
                  {activeTab === 'registrations' && (
                    <th className="th">الإجراءات</th>
                  )}
                  {activeTab === 'users' && (
                    <th className="th">الإجراءات</th>
                  )}
                  {activeTab === 'users' && (
                    <th className="th">تاريخ التسجيل</th>
                  )}
                  {activeTab === 'registrations' && (
                    <th className="th">الترخيص</th>
                  )}
                  {activeTab === 'users' && (
                    <th className="th">الحالة</th>
                  )}
                  <th className="th">الهاتف</th>
                  <th className="th">البريد الإلكتروني</th>
                  <th className="th">النوع</th>
                  <th className="th">الاسم</th>
                </tr>
              </thead>
              <tbody>
                {paginatedUsers.map((user) => (
                  <tr key={user.id} className="tableRow">
                    <td className="td">
                      <div className="actions">
                        {activeTab === 'users' && (
                          <>
                            <button
                              className="actionButton"
                              onClick={() => handleViewDetails(user)}
                            >
                              عرض
                            </button>
                            {user.status === 'نشط' && (
                              <button
                                className="actionButton"
                                onClick={() => handleSuspend(user)}
                              >
                                إيقاف
                              </button>
                            )}
                            {user.status === 'معلق' && (
                              <button
                                className="actionButton"
                                onClick={() => handleActivate(user)}
                              >
                                تفعيل
                              </button>
                            )}
                          </>
                        )}
                        {activeTab === 'registrations' && (
                          <>
                            <Button
                              size="sm"
                              variant="success"
                              onClick={() => handleApprove(user)}
                            >
                              قبول
                            </Button>
                            <Button
                              size="sm"
                              variant="danger"
                              onClick={() => {
                                setSelectedUser(user);
                                setShowRejectModal(true);
                              }}
                            >
                              رفض
                            </Button>
                          </>
                        )}
                      </div>
                    </td>
                    {activeTab === 'users' && (
                      <td className="td">{user.registrationDate}</td>
                    )}
                    {activeTab === 'registrations' && (
                      <td className="td">{user.licenseNum}</td>
                    )}
                    {activeTab === 'users' && (
                      <td className="td">
                        <Badge variant={getStatusBadgeVariant(user.status)}>
                          {user.status}
                        </Badge>
                      </td>
                    )}
                    <td className="td">{user.phone}</td>
                    <td className="td">{user.email}</td>
                    <td className="td">
                      <Badge variant={getTypeBadge(user.type)}>
                        {user.type}
                      </Badge>
                    </td>
                    <td className="td">{user.name}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {paginatedUsers.length === 0 && (
              <div className="emptyState">
                <p>لا توجد نتائج</p>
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
      {showDetailsModal && selectedUser && (
        <Modal
          title={`تفاصيل المستخدم - ${selectedUser.name}`}
          onClose={() => setShowDetailsModal(false)}
        >
          <div className="modalContent">
            <div className="detailRow">
              <span className="label">الاسم:</span>
              <span className="value">{selectedUser.name}</span>
            </div>
            <div className="detailRow">
              <span className="label">النوع:</span>
              <span className="value">{selectedUser.type}</span>
            </div>
            <div className="detailRow">
              <span className="label">البريد الإلكتروني:</span>
              <span className="value">{selectedUser.email}</span>
            </div>
            <div className="detailRow">
              <span className="label">الهاتف:</span>
              <span className="value">{selectedUser.phone}</span>
            </div>
            {selectedUser.status && (
              <div className="detailRow">
                <span className="label">الحالة:</span>
                <Badge variant={getStatusBadgeVariant(selectedUser.status)}>
                  {selectedUser.status}
                </Badge>
              </div>
            )}
            <div className="detailRow">
              <span className="label">تاريخ التسجيل:</span>
              <span className="value">
                {selectedUser.registrationDate || selectedUser.date}
              </span>
            </div>
          </div>
        </Modal>
      )}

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
              className="textarea"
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

export default UsersManagePage;
