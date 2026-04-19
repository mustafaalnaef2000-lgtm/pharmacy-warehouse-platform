import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, DataTable, Badge, Button, Pagination } from '../../components';
import { AiOutlineEye } from 'react-icons/ai';
import './OrdersPage.css';

const OrdersPage = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [searchOrderNumber, setSearchOrderNumber] = useState('');

  const itemsPerPage = 10;

  const [orders] = useState([
    {
      id: 1,
      orderNumber: '#ORD-001',
      date: '2024-04-18',
      warehouse: 'مستودع جدة الرئيسي',
      total: 5230,
      status: 'جديد',
    },
    {
      id: 2,
      orderNumber: '#ORD-002',
      date: '2024-04-17',
      warehouse: 'مستودع الرياض',
      total: 3450,
      status: 'قيد التجهيز',
    },
    {
      id: 3,
      orderNumber: '#ORD-003',
      date: '2024-04-16',
      warehouse: 'مستودع جدة الرئيسي',
      total: 7890,
      status: 'جاهز',
    },
    {
      id: 4,
      orderNumber: '#ORD-004',
      date: '2024-04-15',
      warehouse: 'مستودع الدمام',
      total: 2100,
      status: 'تم التسليم',
    },
    {
      id: 5,
      orderNumber: '#ORD-005',
      date: '2024-04-14',
      warehouse: 'مستودع جدة الرئيسي',
      total: 4560,
      status: 'مكتمل',
    },
    {
      id: 6,
      orderNumber: '#ORD-006',
      date: '2024-04-13',
      warehouse: 'مستودع الرياض',
      total: 6780,
      status: 'قيد التجهيز',
    },
    {
      id: 7,
      orderNumber: '#ORD-007',
      date: '2024-04-12',
      warehouse: 'مستودع الدمام',
      total: 3290,
      status: 'مكتمل',
    },
    {
      id: 8,
      orderNumber: '#ORD-008',
      date: '2024-04-11',
      warehouse: 'مستودع جدة الرئيسي',
      total: 8120,
      status: 'تم التسليم',
    },
    {
      id: 9,
      orderNumber: '#ORD-009',
      date: '2024-04-10',
      warehouse: 'مستودع الرياض',
      total: 4450,
      status: 'مكتمل',
    },
    {
      id: 10,
      orderNumber: '#ORD-010',
      date: '2024-04-09',
      warehouse: 'مستودع الدمام',
      total: 5670,
      status: 'مكتمل',
    },
    {
      id: 11,
      orderNumber: '#ORD-011',
      date: '2024-04-08',
      warehouse: 'مستودع جدة الرئيسي',
      total: 3890,
      status: 'جاهز',
    },
    {
      id: 12,
      orderNumber: '#ORD-012',
      date: '2024-04-07',
      warehouse: 'مستودع الرياض',
      total: 7230,
      status: 'مكتمل',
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

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      if (filterStatus !== 'all' && order.status !== filterStatus) {
        return false;
      }

      if (searchOrderNumber && !order.orderNumber.includes(searchOrderNumber)) {
        return false;
      }

      if (dateFrom && new Date(order.date) < new Date(dateFrom)) {
        return false;
      }

      if (dateTo && new Date(order.date) > new Date(dateTo)) {
        return false;
      }

      return true;
    });
  }, [orders, filterStatus, searchOrderNumber, dateFrom, dateTo]);

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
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
      key: 'warehouse',
      label: 'المستودع',
    },
    {
      key: 'total',
      label: 'الإجمالي',
      render: (value) => `${value} ر.س`,
    },
    {
      key: 'status',
      label: 'الحالة',
      render: (value) => (
        <Badge text={value} variant={getStatusVariant(value)} size="sm" />
      ),
    },
    {
      key: 'id',
      label: 'إجراء',
      render: (value) => (
        <button
          className="viewBtn"
          onClick={() => navigate(`/pharmacy/orders/${value}`)}
          title="عرض التفاصيل"
        >
          <AiOutlineEye />
        </button>
      ),
    },
  ];

  const handleResetFilters = () => {
    setFilterStatus('all');
    setSearchOrderNumber('');
    setDateFrom('');
    setDateTo('');
    setCurrentPage(1);
  };

  return (
    <div className="ordersContainer">
        <div className="header">
          <h1 className="title">الطلبات</h1>
          <p className="subtitle">إدارة جميع طلباتك</p>
        </div>

        {/* Filters */}
        <Card className="filterCard">
          <div className="filterGrid">
            <div className="filterGroup">
              <label className="filterLabel">الحالة</label>
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterSelect"
              >
                <option value="all">الكل</option>
                <option value="جديد">جديد</option>
                <option value="قيد التجهيز">قيد التجهيز</option>
                <option value="جاهز">جاهز</option>
                <option value="تم التسليم">تم التسليم</option>
                <option value="مكتمل">مكتمل</option>
              </select>
            </div>

            <div className="filterGroup">
              <label className="filterLabel">من التاريخ</label>
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => {
                  setDateFrom(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterInput"
              />
            </div>

            <div className="filterGroup">
              <label className="filterLabel">إلى التاريخ</label>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => {
                  setDateTo(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterInput"
              />
            </div>

            <div className="filterGroup">
              <label className="filterLabel">رقم الطلب</label>
              <input
                type="text"
                placeholder="ابحث عن رقم الطلب"
                value={searchOrderNumber}
                onChange={(e) => {
                  setSearchOrderNumber(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterInput"
              />
            </div>

            <div className="filterGroup">
              <label className="filterLabel">&nbsp;</label>
              <Button variant="secondary" onClick={handleResetFilters}>
                إعادة تعيين
              </Button>
            </div>
          </div>
        </Card>

        {/* Orders Table */}
        <Card>
          <DataTable
            columns={columns}
            data={paginatedOrders}
            sortable={false}
            emptyMessage="لا توجد طلبات"
            onRowClick={(order) => navigate(`/pharmacy/orders/${order.id}`)}
          />
        </Card>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="paginationWrapper">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
    </div>
  );
};

export default OrdersPage;
