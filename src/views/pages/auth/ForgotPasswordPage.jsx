import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthLayout } from '../../layouts';
import { InputField, Button, Alert } from '../../components';
import { useAuth } from '../../../models/hooks';
import './ForgotPasswordPage.css';

const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('الرجاء إدخال البريد الإلكتروني');
      return;
    }

    setLoading(true);
    try {
      await forgotPassword(email);
      setSuccess(true);
      setEmail('');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'فشل إرسال رابط إعادة التعيين. حاول مرة أخرى'
      );
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <AuthLayout>
        <div className="forgotPasswordContainer">
          <div className="successContainer">
            <div className="successIcon">✓</div>
            <h2 className="successTitle">تم إرسال الرابط بنجاح</h2>
            <p className="successMessage">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.
              يرجى التحقق من صندوق الوارد الخاص بك.
            </p>
            <Link to="/login" className="backLink">
              العودة إلى تسجيل الدخول
            </Link>
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="forgotPasswordContainer">
        <h2 className="title">استعادة كلمة المرور</h2>
        <p className="subtitle">
          أدخل بريدك الإلكتروني لإرسال رابط إعادة التعيين
        </p>

        {error && (
          <Alert
            type="error"
            message={error}
            onClose={() => setError('')}
          />
        )}

        <form onSubmit={handleSubmit} className="form">
          <InputField
            label="البريد الإلكتروني"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@mail.com"
            required
          />

          <Button
            type="submit"
            fullWidth
            loading={loading}
            disabled={loading}
          >
            إرسال رابط التعيين
          </Button>
        </form>

        <div className="loginLink">
          <Link to="/login" className="link">
            العودة إلى تسجيل الدخول
          </Link>
        </div>
      </div>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
