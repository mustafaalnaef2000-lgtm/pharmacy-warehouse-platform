import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components';
import './NotFoundPage.css';

const NotFoundPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="notFoundContainer">
      <div className="content">
        <div className="errorCode">404</div>
        <h1 className="title">الصفحة غير موجودة</h1>
        <p className="description">
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها
        </p>
        <p className="subdescription">
          قد تكون الرابط غير صحيح أو قد تم حذف الصفحة
        </p>
        <Button
          variant="primary"
          onClick={handleGoHome}
          className="button"
        >
          العودة للصفحة الرئيسية
        </Button>
      </div>
      <div className="decoration">
        <div className="blob1"></div>
        <div className="blob2"></div>
      </div>
    </div>
  );
};

export default NotFoundPage;
