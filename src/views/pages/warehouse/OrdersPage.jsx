import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge, Button, SearchBar } from '../../components';
import './OrdersPage.css';

const OrdersPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('الكل');
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const [orders] = useState([
    {
      id: 1,
      orderNum: '#ORD-001',
      pharmacy: 'صيدلية الشفاء',
      date: '2024-04-18',
      itemCount: 5,
      total: '₪ 2,450',
      status: 'جديد',
    },
    {
      id: 2,
      orderNum: '#ORD-002',
      pharmacy: 'صيدلية النور',
      date: '2024-04-17',
      itemCount: 3,
      total: '₪ 3,120',
      status: 'قيد التجهيز',
    },
    {
      id: 3,
      orderNum: '#ORD-003',
      pharmacy: 'صيدلية الأمل',
      date: '2024-04-16',
      itemCount: 7,
      total: '₪ 1,890',
      status: 'جاهز للتسليم',
    },
    {
      id: 4,
      orderNum: '#ORD-004',
      pharmacy: 'صيدلية الصحة',
      date: '2024-04-15',
      itemCount: 4,
      total: '₪ 2,760',
      status: 'تم التسليم',
    },
    {
      id: 5,
      orderNum: '#ORD-005',
      pharmacy: 'صيدلية الرحمة',
      date: '2024-04-14',
      itemCount: 6,
      total: '₪ 4,120',
      status: 'جديد',
    },
    {
      id: 6,
      orderNum: '#ORD-006',
      pharmacy: 'صيدلية الحياة',
      date: '2024-04-13',
      itemCount: 2,
      total: '₪ 1,230',
      status: 'قيد التجهيز',
    },
    {
      id: 7,
      orderNum: '#ORD-007',
      pharmacy: 'صيدلية الأمان',
      date: '2024-04-12',
      itemCount: 8,
      total: '₪ 3,450',
      status: 'تم التسليم',
    },
    {
      id: 8,
      orderNum: '#ORD-008',
      pharmacy: 'صيدلية الطب',
      date: '2024-04-11',
      itemCount: 5,
      total: '₪ 2,890',
      status: 'جاهز للتسليم',
    },
    {
      id: 9,
      orderNum: '#ORD-009',
      pharmacy: 'صيدلية النجاح',
      date: '2024-04-10',
      itemCount: 4,
      total: '₪ 2,340',
      status: 'جديد',
    },
    {
      id: 10,
      orderNum: '#ORD-010',
      pharmacy: 'صيدلية الثقة',
      date: '2024-04-09',
      itemCount: 3,
      total: '₪ 1,950',
      status: 'قيد التجهيز',
    },
    {
      id: 11,
      orderNum: '#ORD-011',
      pharmacy: 'صيدلية العافية',
      date: '2024-04-08',
      itemCount: 6,
      total: '₪ 3,670',
      status: 'تم التسليم',
    },
    {
      id: 12,
      orderNum: '#ORD-012',
      pharmacy: 'صيدلية الدواء',
      date: '2024-04-07',
      itemCount: 5,
      total: '₪ 2,580',
      status: 'جاهز للتسليم',
    },
  ]);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.orderNum.includes(searchTerm) ||
        order.pharmacy.includes(searchTerm);
      const matchesStatus =
        statusFilter === 'الكل' || order.status === statusFilter;
      const matchesDateFrom =
        !dateRange.from || new Date(order.date) >= new Date(dateRange.from);
      const matchesDateTo =
        !dateRange.to || new Date(order.date) <= new Date(dateRange.to);

      return (
        matchesSearch && matchesStatus && matchesDateFrom && matchesDateTo
      );
    });
  }, [searchTerm, statusFilter, dateRange, orders]);

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredOrders.slice(start, end);
  }, [filteredOrders, currentPage]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);

  const handleOrderClick = (order) => {
    navigate(`/warehouse/orders/${order.id}`, { state: { order } });
  };

  const getStatusBadgeVariant = (status) => {
    const variants = {
      جديد: 'warning',
      'قيد التجهيز': 'info',
      'جاهز للتسليم': 'success',
      'تم التسليم': 'success',
    };
    return variants[status] || 'default';
  };

  const handleAccept = (e, order) => {
    e.stopPropagation();
    alert(`تم قبول الطلب ${order.orderNum}`);
  };

  const handleReject = (e, order) => {
    e.stopPropagation();
    alert(`تم رفض الطلب ${order.orderNum}`);
  };

  return (
    <div>
      <div className="container">
        <h1 className="pageTitle">إدارة الطلبات</h1>

        {/* Filters Card */}
        <Card className="filterCard">
          <div className="filterContent">
            <div className="searchSection">
              <SearchBar
                placeholder="بحث بالرقم أو اسم الصيدلية..."
                value={searchTerm}
                onChange={setSearchTerm}
              />
            </div>

            <div className="filters">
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
                  <option value="جديد">جديد</option>
                  <option value="قيد التجهيز">قيد التجهيز</option>
                  <option value="جاهز للتسليم">جاهز للتسليم</option>
                  <option value="تم التسليم">تم التسليم</option>
                </select>
              </div>

              <div className="filterGroup">
                <label className="filterLabel">من التاريخ</label>
                <input
                  type="date"
                  value={dateRange.from}
                  onChange={(e) => {
                    setDateRange({ ...dateRange, from: e.target.value });
                    setCurrentPage(1);
                  }}
                  className="filterSelect"
                />
              </div>

              <div className="filterGroup">
                <label className="filterLabel">إلى التاريخ</label>
                <input
                  type="date"
                  value={dateRange.to}
                  onChange={(e) => {
                    setDateRange({ ...dateRange, to: e.target.value });
                    setCurrentPage(1);
                  }}
                  className="filterSelect"
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Orders Table */}
        <Card className="tableCard">
          <div className="tableWrapper">
            <table className="table">
              <thead>
                <tr className="tableHeader">
                  <th className="th">الإجراءات</th>
                  <th className="th">الحالة</th>
                  <th className="th">الإجمالي</th>
                  <th className="th">عدد المنتجات</th>
                  <th className="th">التاريخ</th>
                  <th className="th">الصيدلية</th>
                  <th className="th">رقم الطلب</th>
                </tr>
              </thead>
              <tbody>
                {paginatedOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="tableRow"
                    onClick={() => handleOrderClick(order)}
                  >
                    <td className="td">
                      {order.status === 'جديد' && (
                        <div className="actions">
                          <Button
                            size="sm"
                            variant="success"
                            onClick={(e) => handleAccept(e, order)}
                          >
                            قبول
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={(e) => handleReject(e, order)}
                          >
                            رفض
                          </Button>
                        </div>
                      )}
                    </td>
                    <td className="td">
                      <Badge variant={getStatusBadgeVariant(order.status)}>
                        {order.status}
                      </Badge>
                    </td>
                    <td className="td">{order.total}</td>
                    <td className="td">{order.itemCount}</td>
                    <td className="td">{order.date}</td>
                    <td className="td">{order.pharmacy}</td>
                    <td className="td">
                      <strong>{order.orderNum}</strong>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {paginatedOrders.length === 0 && (
              <div className="emptyState">
                <p>لا توجد طلبات</p>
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
    </div>
  );
};

export default OrdersPage;
