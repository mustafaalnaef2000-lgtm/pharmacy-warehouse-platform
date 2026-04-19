import React, { useState, useMemo } from 'react';
import { SearchBar, FilterPanel, Card, Badge, Button, Pagination } from '../../components';
import { AiOutlineAppstore, AiOutlineBars } from 'react-icons/ai';
import './CatalogPage.css';

const CatalogPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterValues, setFilterValues] = useState({});

  const itemsPerPage = 12;

  const [products] = useState([
    {
      id: 1,
      name: 'باراسيتامول',
      scientificName: 'Paracetamol',
      manufacturer: 'صيدليات الحياة',
      category: 'مسكنات',
      price: 25.5,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Paracetamol',
    },
    {
      id: 2,
      name: 'أموكسيسيلين',
      scientificName: 'Amoxicillin',
      manufacturer: 'الشرقية للأدوية',
      category: 'مضادات حيوية',
      price: 45.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Amoxicillin',
    },
    {
      id: 3,
      name: 'إيبوبروفين',
      scientificName: 'Ibuprofen',
      manufacturer: 'الرازي',
      category: 'مسكنات',
      price: 30.0,
      stock: false,
      image: 'https://via.placeholder.com/200x200?text=Ibuprofen',
    },
    {
      id: 4,
      name: 'الأسبرين',
      scientificName: 'Aspirin',
      manufacturer: 'بيرة فارما',
      category: 'مسكنات',
      price: 20.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Aspirin',
    },
    {
      id: 5,
      name: 'فيتامين سي',
      scientificName: 'Vitamin C',
      manufacturer: 'نورالتك',
      category: 'فيتامينات',
      price: 35.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Vitamin+C',
    },
    {
      id: 6,
      name: 'فيتامين د',
      scientificName: 'Vitamin D',
      manufacturer: 'نورالتك',
      category: 'فيتامينات',
      price: 40.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Vitamin+D',
    },
    {
      id: 7,
      name: 'الأوميجا 3',
      scientificName: 'Omega-3',
      manufacturer: 'بيرة فارما',
      category: 'فيتامينات',
      price: 50.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Omega3',
    },
    {
      id: 8,
      name: 'كلوروفينيرامين',
      scientificName: 'Chlorpheniramine',
      manufacturer: 'الرازي',
      category: 'مضادات حساسية',
      price: 25.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Chlorpheniramine',
    },
    {
      id: 9,
      name: 'لوراتاديين',
      scientificName: 'Loratadine',
      manufacturer: 'الشرقية للأدوية',
      category: 'مضادات حساسية',
      price: 35.0,
      stock: false,
      image: 'https://via.placeholder.com/200x200?text=Loratadine',
    },
    {
      id: 10,
      name: 'أوميبرازول',
      scientificName: 'Omeprazole',
      manufacturer: 'صيدليات الحياة',
      category: 'أمراض الجهاز الهضمي',
      price: 55.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Omeprazole',
    },
    {
      id: 11,
      name: 'ميتفورمين',
      scientificName: 'Metformin',
      manufacturer: 'صيدليات الحياة',
      category: 'السكري',
      price: 45.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Metformin',
    },
    {
      id: 12,
      name: 'الليسينوبريل',
      scientificName: 'Lisinopril',
      manufacturer: 'الرازي',
      category: 'أمراض القلب',
      price: 60.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Lisinopril',
    },
    {
      id: 13,
      name: 'أتينولول',
      scientificName: 'Atenolol',
      manufacturer: 'الشرقية للأدوية',
      category: 'أمراض القلب',
      price: 50.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Atenolol',
    },
    {
      id: 14,
      name: 'السيميتيدين',
      scientificName: 'Cimetidine',
      manufacturer: 'بيرة فارما',
      category: 'أمراض الجهاز الهضمي',
      price: 40.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Cimetidine',
    },
    {
      id: 15,
      name: 'الديكلوفيناك',
      scientificName: 'Diclofenac',
      manufacturer: 'نورالتك',
      category: 'مسكنات',
      price: 35.0,
      stock: true,
      image: 'https://via.placeholder.com/200x200?text=Diclofenac',
    },
  ]);

  const filters = [
    {
      key: 'category',
      label: 'الفئة',
      type: 'checkbox',
      options: [
        { value: 'مسكنات', label: 'مسكنات' },
        { value: 'مضادات حيوية', label: 'مضادات حيوية' },
        { value: 'فيتامينات', label: 'فيتامينات' },
        { value: 'مضادات حساسية', label: 'مضادات حساسية' },
        { value: 'أمراض الجهاز الهضمي', label: 'أمراض الجهاز الهضمي' },
        { value: 'أمراض القلب', label: 'أمراض القلب' },
        { value: 'السكري', label: 'السكري' },
      ],
    },
    {
      key: 'manufacturer',
      label: 'الشركة المصنعة',
      type: 'checkbox',
      options: [
        { value: 'صيدليات الحياة', label: 'صيدليات الحياة' },
        { value: 'الشرقية للأدوية', label: 'الشرقية للأدوية' },
        { value: 'الرازي', label: 'الرازي' },
        { value: 'بيرة فارما', label: 'بيرة فارما' },
        { value: 'نورالتك', label: 'نورالتك' },
      ],
    },
    {
      key: 'priceRange',
      label: 'نطاق السعر',
      type: 'range',
    },
    {
      key: 'availability',
      label: 'التوفر',
      type: 'radio',
      options: [
        { value: 'all', label: 'الكل' },
        { value: 'available', label: 'المتاح فقط' },
      ],
    },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Search filter
      if (
        searchTerm &&
        !product.name.includes(searchTerm) &&
        !product.scientificName.includes(searchTerm)
      ) {
        return false;
      }

      // Category filter
      if (
        filterValues.category &&
        !filterValues.category.includes(product.category)
      ) {
        return false;
      }

      // Manufacturer filter
      if (
        filterValues.manufacturer &&
        !filterValues.manufacturer.includes(product.manufacturer)
      ) {
        return false;
      }

      // Price range filter
      if (filterValues.priceRange) {
        const min = filterValues.priceRange.min || 0;
        const max = filterValues.priceRange.max || 100;
        if (product.price < min || product.price > max) {
          return false;
        }
      }

      // Availability filter
      if (filterValues.availability === 'available' && !product.stock) {
        return false;
      }

      return true;
    });
  }, [products, searchTerm, filterValues]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleResetFilters = () => {
    setFilterValues({});
    setCurrentPage(1);
  };

  return (
    <div className="catalogContainer">
      <div className="header">
        <h1 className="title">كتالوج المنتجات</h1>
        <p className="subtitle">استعرض جميع منتجاتنا</p>
      </div>

      <div className="searchBar">
        <SearchBar
          placeholder="ابحث عن منتج..."
          onSearch={setSearchTerm}
        />
      </div>

      <div className="contentWrapper">
        <aside className="filterAside">
          <FilterPanel
            filters={filters}
            values={filterValues}
            onChange={setFilterValues}
            onReset={handleResetFilters}
          />
        </aside>

        <main className="mainContent">
          <div className="toolBar">
            <span className="resultCount">
              عدد النتائج: {filteredProducts.length}
            </span>

            <div className="viewToggle">
              <button
                className={`viewBtn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="عرض الشبكة"
              >
                <AiOutlineAppstore />
              </button>
              <button
                className={`viewBtn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="عرض القائمة"
              >
                <AiOutlineBars />
              </button>
            </div>
          </div>

          {paginatedProducts.length === 0 ? (
            <div className="emptyState">
              <p>لا توجد منتجات مطابقة للبحث</p>
            </div>
          ) : (
            <>
              <div className={`productsContainer ${viewMode}`}>
                {paginatedProducts.map((product) => (
                  <Card
                    key={product.id}
                    image={product.image}
                    title={product.name}
                    className="productCard"
                  >
                    <p className="scientificName">{product.scientificName}</p>
                    <p className="manufacturer">{product.manufacturer}</p>

                    <div className="priceRow">
                      <span className="price">{product.price} ر.س</span>
                      <Badge
                        text={product.stock ? 'متاح' : 'غير متاح'}
                        variant={product.stock ? 'success' : 'danger'}
                        size="sm"
                      />
                    </div>

                    <Button
                      fullWidth
                      disabled={!product.stock}
                      size="sm"
                    >
                      أضف للسلة
                    </Button>
                  </Card>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="paginationWrapper">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default CatalogPage;
