import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { AuthLayout } from '../../layouts';
import { InputField, Button, Alert, FileUpload } from '../../components';
import { useAuth } from '../../../models/hooks';
import './RegisterPage.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { register, error: authError } = useAuth();

  // Pre-select account type if the Landing page passed it in router state
  const initialType = location.state?.type || '';

  const [currentStep, setCurrentStep] = useState(initialType ? 2 : 1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    accountType: initialType,
    businessName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    city: '',
    district: '',
    licenseNumber: '',
    licenseFile: null,
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const validateStep1 = () => {
    if (!formData.accountType) {
      setError('الرجاء اختيار نوع الحساب');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.businessName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword || !formData.city || !formData.district) {
      setError('الرجاء ملء جميع الحقول المطلوبة');
      return false;
    }
    if (formData.password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    if (!formData.licenseNumber || !formData.licenseFile) {
      setError('الرجاء إدخال رقم الترخيص وتحميل الملف');
      return false;
    }
    return true;
  };

  const handleNextStep = () => {
    setError('');

    if (currentStep === 1 && !validateStep1()) {
      return;
    }
    if (currentStep === 2 && !validateStep2()) {
      return;
    }
    if (currentStep === 3 && !validateStep3()) {
      return;
    }

    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileUpload = (files) => {
    if (files && files.length > 0) {
      handleInputChange('licenseFile', files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateStep3()) {
      return;
    }

    setLoading(true);
    try {
      const submitData = {
        accountType: formData.accountType,
        businessName: formData.businessName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        city: formData.city,
        district: formData.district,
        licenseNumber: formData.licenseNumber,
        licenseFile: formData.licenseFile,
      };

      const response = await register(submitData);

      // Show success message and redirect to the correct dashboard
      setError('');
      const userType = response?.user?.type || formData.accountType;
      const target =
        userType === 'warehouse'
          ? '/warehouse/dashboard'
          : userType === 'admin'
          ? '/admin/dashboard'
          : '/pharmacy/dashboard';
      setTimeout(() => navigate(target, { replace: true }), 400);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'فشل التسجيل. يرجى المحاولة مرة أخرى'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="registerContainer">
        <h2 className="title">إنشاء حساب جديد</h2>
        <p className="subtitle">انضم إلى منصة صيدليات المستودع</p>

        {/* Progress Bar */}
        <div className="progressContainer">
          <div className="progressBar">
            <div
              className="progressFill"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
          <div className="progressSteps">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`progressStep ${
                  step === currentStep ? 'active' : ''
                } ${step < currentStep ? 'completed' : ''}`}
              >
                {step}
              </div>
            ))}
          </div>
        </div>

        {(error || authError) && (
          <Alert
            type="error"
            message={error || authError}
            onClose={() => setError('')}
          />
        )}

        <form onSubmit={handleSubmit} className="form">
          {/* Step 1: Account Type Selection */}
          {currentStep === 1 && (
            <div className="stepContent">
              <h3 className="stepTitle">اختر نوع الحساب</h3>
              <div className="accountTypeContainer">
                <div
                  className={`accountCard ${
                    formData.accountType === 'pharmacy' ? 'selected' : ''
                  }`}
                  onClick={() => handleInputChange('accountType', 'pharmacy')}
                >
                  <div className="accountIcon">💊</div>
                  <h4>صيدلية</h4>
                  <p>متجر صيدلي للتجزئة</p>
                </div>

                <div
                  className={`accountCard ${
                    formData.accountType === 'warehouse' ? 'selected' : ''
                  }`}
                  onClick={() => handleInputChange('accountType', 'warehouse')}
                >
                  <div className="accountIcon">🏭</div>
                  <h4>مستودع</h4>
                  <p>موزع أو مستودع عام</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Business Information */}
          {currentStep === 2 && (
            <div className="stepContent">
              <h3 className="stepTitle">معلومات العمل</h3>
              <InputField
                label="اسم العمل"
                type="text"
                value={formData.businessName}
                onChange={(e) => handleInputChange('businessName', e.target.value)}
                placeholder="اسم الصيدلية أو المستودع"
                required
              />

              <InputField
                label="البريد الإلكتروني"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="example@mail.com"
                required
              />

              <InputField
                label="رقم الهاتف"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+966 50 1234567"
                required
              />

              <InputField
                label="كلمة المرور"
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="كلمة المرور"
                required
              />

              <InputField
                label="تأكيد كلمة المرور"
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                placeholder="تأكيد كلمة المرور"
                required
              />

              <InputField
                label="المدينة"
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                placeholder="المدينة"
                required
              />

              <InputField
                label="الحي"
                type="text"
                value={formData.district}
                onChange={(e) => handleInputChange('district', e.target.value)}
                placeholder="الحي"
                required
              />
            </div>
          )}

          {/* Step 3: License Information */}
          {currentStep === 3 && (
            <div className="stepContent">
              <h3 className="stepTitle">معلومات الترخيص</h3>
              <InputField
                label="رقم الترخيص"
                type="text"
                value={formData.licenseNumber}
                onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                placeholder="رقم الترخيص"
                required
              />

              <FileUpload
                label="تحميل شهادة الترخيص (PDF أو صورة)"
                accept=".pdf,image/*"
                maxSize={5242880}
                onUpload={handleFileUpload}
                preview={true}
              />
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className="stepContent">
              <h3 className="stepTitle">تأكيد البيانات</h3>

              <div className="reviewSection">
                <div className="reviewGroup">
                  <span className="label">نوع الحساب:</span>
                  <span className="value">
                    {formData.accountType === 'pharmacy' ? 'صيدلية' : 'مستودع'}
                  </span>
                </div>

                <div className="reviewGroup">
                  <span className="label">اسم العمل:</span>
                  <span className="value">{formData.businessName}</span>
                </div>

                <div className="reviewGroup">
                  <span className="label">البريد الإلكتروني:</span>
                  <span className="value">{formData.email}</span>
                </div>

                <div className="reviewGroup">
                  <span className="label">رقم الهاتف:</span>
                  <span className="value">{formData.phone}</span>
                </div>

                <div className="reviewGroup">
                  <span className="label">الموقع:</span>
                  <span className="value">
                    {formData.city} - {formData.district}
                  </span>
                </div>

                <div className="reviewGroup">
                  <span className="label">رقم الترخيص:</span>
                  <span className="value">{formData.licenseNumber}</span>
                </div>

                <div className="reviewGroup">
                  <span className="label">ملف الترخيص:</span>
                  <span className="value">
                    {formData.licenseFile?.name || 'لم يتم تحميل ملف'}
                  </span>
                </div>
              </div>

              <label className="termsLabel">
                <input
                  type="checkbox"
                  className="checkbox"
                  required
                />
                <span>أوافق على شروط الاستخدام وسياسة الخصوصية</span>
              </label>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="buttonContainer">
            {currentStep > 1 && (
              <Button
                type="button"
                variant="secondary"
                onClick={handlePreviousStep}
              >
                السابق
              </Button>
            )}

            {currentStep < 4 && (
              <Button
                type="button"
                onClick={handleNextStep}
              >
                التالي
              </Button>
            )}

            {currentStep === 4 && (
              <Button
                type="submit"
                loading={loading}
                disabled={loading}
              >
                إنشاء الحساب
              </Button>
            )}
          </div>
        </form>

        <div className="loginLink">
          <span>هل لديك حساب بالفعل؟</span>
          <Link to="/login" className="link">
            تسجيل الدخول
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
