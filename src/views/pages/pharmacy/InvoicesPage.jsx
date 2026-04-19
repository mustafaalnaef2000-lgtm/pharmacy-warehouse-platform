import React, { useState, useMemo } from 'react';
import { Card, DataTable, Badge, Button, Modal } from '../../components';
import { AiOutlineDownload, AiOutlineMail } from 'react-icons/ai';
import './InvoicesPage.css';

const InvoicesPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [warehouseFilter, setWarehouseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const itemsPerPage = 10;

  const [invoices] = useState([
    {
      id: 1,
      invoiceNumber: '#INV-001',
      date: '2024-04-18',
      warehouse: 'مستودع جدة الرئيسي',
      amount: 552,
      status: 'مدفوع',
      dueDate: '2024-05-18',
      details: {
        items: [
          { name: 'باراسيتامول', qty: 10, price: 25.5, total: 255 },
          { name: 'أموكسيسيلين', qty: 5, price: 45.0, total: 225 },
        ],
        subtotal: 480,
        tax: 72,
        total: 552,
      },
    },
    {
      id: 2,
      invoiceNumber: '#INV-002',
      date: '2024-04-17',
      warehouse: 'مستودع الرياض',
      amount: 3450,
      status: 'في الانتظار',
      dueDate: '2024-05-17',
      details: {
        items: [
          { name: 'فيتامين سي', qty: 20, price: 35.0, total: 700 },
        ],
        subtotal: 700,
        tax: 105,
        total: 3450,
      },
    },
    {
      id: 3,
      invoiceNumber: '#INV-003',
      date: '2024-04-16',
      warehouse: 'مستودع جدة الرئيسي',
      amount: 7890,
      status: 'مدفوع',
      dueDate: '2024-05-16',
      details: {
        items: [
          { name: 'إيبوبروفين', qty: 15, price: 30.0, total: 450 },
        ],
        subtotal: 450,
        tax: 67.5,
        total: 7890,
      },
    },
    {
      id: 4,
      invoiceNumber: '#INV-004',
      date: '2024-04-15',
      warehouse: 'مستودع الدمام',
      amount: 2100,
      status: 'متأخر',
      dueDate: '2024-04-15',
      details: {
        items: [
          { name: 'الأسبرين', qty: 25, price: 20.0, total: 500 },
        ],
        subtotal: 500,
        tax: 75,
        total: 2100,
      },
    },
    {
      id: 5,
      invoiceNumber: '#INV-005',
      date: '2024-04-14',
      warehouse: 'مستودع جدة الرئيسي',
      amount: 4560,
      status: 'مدفوع',
      dueDate: '2024-05-14',
      details: {
        items: [
          { name: 'كلوروفينيرامين', qty: 30, price: 25.0, total: 750 },
        ],
        subtotal: 750,
        tax: 112.5,
        total: 4560,
      },
    },
    {
      id: 6,
      invoiceNumber: '#INV-006',
      date: '2024-04-13',
      warehouse: 'مستودع الرياض',
      amount: 6780,
      status: 'في الانتظار',
      dueDate: '2024-05-13',
      details: {
        items: [
          { name: 'لوراتاديين', qty: 12, price: 35.0, total: 420 },
        ],
        subtotal: 420,
        tax: 63,
        total: 6780,
      },
    },
    {
      id: 7,
      invoiceNumber: '#INV-007',
      date: '2024-04-12',
      warehouse: 'مستودع الدمام',
      amount: 3290,
      status: 'مدفوع',
      dueDate: '2024-05-12',
      details: {
        items: [
          { name: 'أوميبرازول', qty: 8, price: 55.0, total: 440 },
        ],
        subtotal: 440,
        tax: 66,
        total: 3290,
      },
    },
    {
      id: 8,
      invoiceNumber: '#INV-008',
      date: '2024-04-11',
      warehouse: 'مستودع جدة الرئيسي',
      amount: 8120,
      status: 'في الانتظار',
      dueDate: '2024-05-11',
      details: {
        items: [
          { name: 'ميتفورمين', qty: 18, price: 45.0, total: 810 },
        ],
        subtotal: 810,
        tax: 121.5,
        total: 8120,
      },
    },
    {
      id: 9,
      invoiceNumber: '#INV-009',
      date: '2024-04-10',
      warehouse: 'مستودع الرياض',
      amount: 4450,
      status: 'مدفوع',
      dueDate: '2024-05-10',
      details: {
        items: [
          { name: 'الليسينوبريل', qty: 6, price: 60.0, total: 360 },
        ],
        subtotal: 360,
        tax: 54,
        total: 4450,
      },
    },
    {
      id: 10,
      invoiceNumber: '#INV-010',
      date: '2024-04-09',
      warehouse: 'مستودع الدمام',
      amount: 5670,
      status: 'متأخر',
      dueDate: '2024-04-09',
      details: {
        items: [
          { name: 'أتينولول', qty: 14, price: 50.0, total: 700 },
        ],
        subtotal: 700,
        tax: 105,
        total: 5670,
      },
    },
  ]);

  const [summaryCards] = useState([
    {
      label: 'إجمالي الفواتير',
      value: invoices.length,
      icon: '📋',
    },
    {
      label: 'إجمالي المبلغ هذا الشهر',
      value: `${invoices.reduce((sum, inv) => sum + inv.amount, 0)} ر.س`,
      icon: '💰',
    },
  ]);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      if (statusFilter !== 'all' && invoice.status !== statusFilter) {
        return false;
      }

      if (warehouseFilter !== 'all' && invoice.warehouse !== warehouseFilter) {
        return false;
      }

      if (dateFrom && new Date(invoice.date) < new Date(dateFrom)) {
        return false;
      }

      if (dateTo && new Date(invoice.date) > new Date(dateTo)) {
        return false;
      }

      return true;
    });
  }, [invoices, statusFilter, warehouseFilter, dateFrom, dateTo]);

  const totalPages = Math.ceil(filteredInvoices.length / itemsPerPage);
  const paginatedInvoices = filteredInvoices.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusVariant = (status) => {
    switch (status) {
      case 'مدفوع':
        return 'success';
      case 'في الانتظار':
        return 'warning';
      case 'متأخر':
        return 'danger';
      default:
        return 'gray';
    }
  };

  const columns = [
    {
      key: 'invoiceNumber',
      label: 'رقم الفاتورة',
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
      key: 'amount',
      label: 'المبلغ',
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
      label: 'إجراءات',
      render: (value, row) => (
        <div className="actionButtons">
          <button
            className="actionBtn"
            onClick={() => {
              setSelectedInvoice(row);
              setIsModalOpen(true);
            }}
            title="تحميل"
          >
            <AiOutlineDownload />
          </button>
          <button className="actionBtn" title="إرسال بالبريد">
            <AiOutlineMail />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="invoicesContainer">
        <div className="header">
          <h1 className="title">الفواتير</h1>
          <p className="subtitle">إدارة جميع فواتيرك</p>
        </div>

        {/* Summary Cards */}
        <div className="summaryCards">
          {summaryCards.map((card, index) => (
            <div key={index} className="summaryCard">
              <span className="summaryIcon">{card.icon}</span>
              <div>
                <p className="summaryLabel">{card.label}</p>
                <p className="summaryValue">{card.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <Card className="filterCard">
          <div className="filterGrid">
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
              <label className="filterLabel">المستودع</label>
              <select
                value={warehouseFilter}
                onChange={(e) => {
                  setWarehouseFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterSelect"
              >
                <option value="all">الكل</option>
                <option value="مستودع جدة الرئيسي">مستودع جدة الرئيسي</option>
                <option value="مستودع الرياض">مستودع الرياض</option>
                <option value="مستودع الدمام">مستودع الدمام</option>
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
                <option value="all">الكل</option>
                <option value="مدفوع">مدفوع</option>
                <option value="في الانتظار">في الانتظار</option>
                <option value="متأخر">متأخر</option>
              </select>
            </div>
          </div>
        </Card>

        {/* Invoices Table */}
        <Card>
          <DataTable
            columns={columns}
            data={paginatedInvoices}
            sortable={false}
            emptyMessage="لا توجد فواتير"
          />
        </Card>

        {/* Invoice Detail Modal */}
        {selectedInvoice && (
          <Modal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setSelectedInvoice(null);
            }}
            title={`الفاتورة ${selectedInvoice.invoiceNumber}`}
            size="lg"
          >
            <div className="invoiceDetail">
              <div className="invoiceHeader">
                <div>
                  <p className="detailLabel">رقم الفاتورة:</p>
                  <p className="detailValue">{selectedInvoice.invoiceNumber}</p>
                </div>
                <div>
                  <p className="detailLabel">التاريخ:</p>
                  <p className="detailValue">
                    {new Date(selectedInvoice.date).toLocaleDateString('ar-SA')}
                  </p>
                </div>
                <div>
                  <p className="detailLabel">الحالة:</p>
                  <Badge
                    text={selectedInvoice.status}
                    variant={getStatusVariant(selectedInvoice.status)}
                  />
                </div>
              </div>

              <div className="itemsTable">
                <div className="tableHeader">
                  <span>المنتج</span>
                  <span>الكمية</span>
                  <span>السعر</span>
                  <span>الإجمالي</span>
                </div>
                {selectedInvoice.details.items.map((item, idx) => (
                  <div key={idx} className="tableRow">
                    <span>{item.name}</span>
                    <span>{item.qty}</span>
                    <span>{item.price} ر.س</span>
                    <span>{item.total} ر.س</span>
                  </div>
                ))}
              </div>

              <div className="totals">
                <div className="totalRow">
                  <span>المجموع الفرعي:</span>
                  <span>{selectedInvoice.details.subtotal} ر.س</span>
                </div>
                <div className="totalRow">
                  <span>الضريبة:</span>
                  <span>{selectedInvoice.details.tax} ر.س</span>
                </div>
                <div className={`totalRow finalTotal`}>
                  <span>الإجمالي:</span>
                  <span>{selectedInvoice.details.total} ر.س</span>
                </div>
              </div>

              <div className="modalFooter">
                <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
                  إغلاق
                </Button>
                <Button icon={AiOutlineDownload}>
                  تحميل PDF
                </Button>
              </div>
            </div>
          </Modal>
        )}
    </div>
  );
};

export default InvoicesPage;
