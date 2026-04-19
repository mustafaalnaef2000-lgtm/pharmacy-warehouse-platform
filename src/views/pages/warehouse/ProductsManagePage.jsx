import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Badge, DataTable, Button, SearchBar, Modal } from '../../components';
import './ProductsManagePage.css';

const ProductsManagePage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('الكل');
  const [statusFilter, setStatusFilter] = useState('الكل');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModal, setDeleteModal] = useState({ show: false, product: null });
  const itemsPerPage = 10;

  const [products] = useState([
    {
      id: 1,
      name: 'دواء الأسبرين',
      category: 'مسكنات الألم',
      price: '₪ 15.50',
      quantity: 450,
      status: 'متوفر',
    },
    {
      id: 2,
      name: 'شراب السعال',
      category: 'أدوية الزكام',
      price: '₪ 8.75',
      quantity: 0,
      status: 'نفد',
    },
    {
      id: 3,
      name: 'مرهم الجروح',
      category: 'مطهرات',
      price: '₪ 12.00',
      quantity: 120,
      status: 'متوفر',
    },
    {
      id: 4,
      name: 'حبوب الفيتامين',
      category: 'المكملات الغذائية',
      price: '₪ 22.00',
      quantity: 30,
      status: 'معلّق',
    },
    {
      id: 5,
      name: 'ضمادات طبية',
      category: 'الإسعافات الأولية',
      price: '₪ 5.50',
      quantity: 500,
      status: 'متوفر',
    },
    {
      id: 6,
      name: 'حقن الأنسولين',
      category: 'الأدوية المتخصصة',
      price: '₪ 45.00',
      quantity: 85,
      status: 'متوفر',
    },
    {
      id: 7,
      name: 'شراب الحمى للأطفال',
      category: 'أدوية الأطفال',
      price: '₪ 10.00',
      quantity: 200,
      status: 'متوفر',
    },
    {
      id: 8,
      name: 'قطرات العيون',
      category: 'العناية بالعيون',
      price: '₪ 18.00',
      quantity: 0,
      status: 'نفد',
    },
    {
      id: 9,
      name: 'حبوب النوم',
      category: 'الأدوية المنومة',
      price: '₪ 28.50',
      quantity: 75,
      status: 'متوفر',
    },
    {
      id: 10,
      name: 'مضادات الحموضة',
      category: 'الجهاز الهضمي',
      price: '₪ 14.00',
      quantity: 35,
      status: 'معلّق',
    },
    {
      id: 11,
      name: 'كريم الأساس الطبي',
      category: 'العناية بالجلد',
      price: '₪ 32.00',
      quantity: 90,
      status: 'متوفر',
    },
    {
      id: 12,
      name: 'حبوب الضغط',
      category: 'أمراض مزمنة',
      price: '₪ 25.00',
      quantity: 150,
      status: 'متوفر',
    },
    {
      id: 13,
      name: 'شراب السعال للكبار',
      category: 'أدوية الزكام',
      price: '₪ 9.50',
      quantity: 220,
      status: 'متوفر',
    },
    {
      id: 14,
      name: 'مراهم التهاب المفاصل',
      category: 'مسكنات الألم',
      price: '₪ 20.00',
      quantity: 0,
      status: 'نفد',
    },
    {
      id: 15,
      name: 'حبوب المضادات الحيوية',
      category: 'المضادات الحيوية',
      price: '₪ 35.00',
      quantity: 160,
      status: 'متوفر',
    },
  ]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.includes(searchTerm) ||
        product.category.includes(searchTerm);
      const matchesCategory =
        categoryFilter === 'الكل' || product.category === categoryFilter;
      const matchesStatus =
        statusFilter === 'الكل' || product.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchTerm, categoryFilter, statusFilter, products]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return filteredProducts.slice(start, end);
  }, [filteredProducts, currentPage]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const categories = ['الكل', ...new Set(products.map((p) => p.category))];
  const statuses = ['الكل', 'متوفر', 'نفد', 'معلّق'];

  const columns = [
    { key: 'name', label: 'اسم المنتج' },
    { key: 'category', label: 'التصنيف' },
    { key: 'price', label: 'السعر' },
    { key: 'quantity', label: 'الكمية' },
    {
      key: 'status',
      label: 'الحالة',
      render: (value) => {
        const variants = {
          متوفر: 'success',
          نفد: 'danger',
          معلّق: 'warning',
        };
        return <Badge variant={variants[value]}>{value}</Badge>;
      },
    },
  ];

  const handleEdit = (product) => {
    navigate(`/warehouse/products/edit/${product.id}`, { state: { product } });
  };

  const handleDeleteClick = (product) => {
    setDeleteModal({ show: true, product });
  };

  const handleDeleteConfirm = () => {
    setDeleteModal({ show: false, product: null });
    alert('تم حذف المنتج بنجاح');
  };

  const handleAddProduct = () => {
    navigate('/warehouse/products/add');
  };

  const getStatusBadgeVariant = (status) => {
    const variants = {
      متوفر: 'success',
      نفد: 'danger',
      معلّق: 'warning',
    };
    return variants[status] || 'default';
  };

  return (
    <div>
      <div className="container">
        <div className="header">
          <h1 className="title">إدارة المنتجات</h1>
          <Button
            variant="primary"
            onClick={handleAddProduct}
            className="addButton"
          >
            + إضافة منتج
          </Button>
        </div>

        {/* Search and Filters */}
        <Card className="filterCard">
          <div className="searchBar">
            <SearchBar
              placeholder="بحث عن منتج..."
              value={searchTerm}
              onChange={setSearchTerm}
            />
          </div>

          <div className="filters">
            <div className="filterGroup">
              <label className="filterLabel">التصنيف</label>
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="filterSelect"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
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
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Products Table */}
        <Card className="tableCard">
          <table className="table">
            <thead>
              <tr className="tableHeader">
                <th className="th">الإجراءات</th>
                {columns.map((col) => (
                  <th key={col.key} className="th">
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginatedProducts.map((product) => (
                <tr key={product.id} className="tableRow">
                  <td className="td">
                    <div className="actions">
                      <button
                        className="iconButton"
                        onClick={() => handleEdit(product)}
                        title="تعديل"
                      >
                        ✏️
                      </button>
                      <button
                        className="iconButton"
                        onClick={() => handleDeleteClick(product)}
                        title="حذف"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                  {columns.map((col) => (
                    <td key={col.key} className="td">
                      {col.render
                        ? col.render(product[col.key])
                        : product[col.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          {paginatedProducts.length === 0 && (
            <div className="emptyState">
              <p>لا توجد منتجات</p>
            </div>
          )}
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

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <Modal
          title="تأكيد الحذف"
          onClose={() => setDeleteModal({ show: false, product: null })}
        >
          <div className="modalContent">
            <p>
              هل أنت متأكد من رغبتك في حذف المنتج "
              {deleteModal.product?.name}"؟
            </p>
            <div className="modalActions">
              <Button
                variant="danger"
                onClick={handleDeleteConfirm}
              >
                حذف
              </Button>
              <Button
                variant="secondary"
                onClick={() => setDeleteModal({ show: false, product: null })}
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

export default ProductsManagePage;
