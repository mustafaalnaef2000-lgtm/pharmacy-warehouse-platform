import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthLayout } from '../../layouts';
import { InputField, Button, Alert } from '../../components';
import { useAuth } from '../../../models/hooks';
import authService from '../../../models/services/authService';
import './LoginPage.css';

const DEMO_ROLE_LABELS = {
  admin: 'مدير النظام',
  pharmacy: 'صيدلية',
  warehouse: 'مستودع',
};

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, error: authError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const demoAccounts = authService.demoAccounts || [];

  const fillDemo = (acc) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    setLoading(true);
    try {
      const response = await login(email, password);

      if (rememberMe) {
        localStorage.setItem('rememberEmail', email);
      } else {
        localStorage.removeItem('rememberEmail');
      }

      // Redirect based on role
      if (response.user?.type === 'admin') {
        navigate('/admin/dashboard');
      } else if (response.user?.type === 'warehouse') {
        navigate('/warehouse/dashboard');
      } else {
        navigate('/pharmacy/dashboard');
      }
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'فشل تسجيل الدخول. الرجاء تحقق من بيانات الدخول'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="loginContainer">
        <h2 className="title">تسجيل الدخول</h2>
        <p className="subtitle">أهلا بك في صيدليات المستودع</p>

        {(error || authError) && (
          <Alert
            type="error"
            message={error || authError}
            onClose={() => {
              setError('');
            }}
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

          <InputField
            label="كلمة المرور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="كلمة المرور"
            required
          />

          <div className="rememberContainer">
            <label className="rememberLabel">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="checkbox"
              />
              <span>تذكرني</span>
            </label>
            <Link to="/forgot-password" className="forgotLink">
              هل نسيت كلمة المرور؟
            </Link>
          </div>

          <Button
            type="submit"
            fullWidth
            loading={loading}
            disabled={loading}
          >
            تسجيل الدخول
          </Button>
        </form>

        <div className="registerLink">
          <span>ليس لديك حساب؟</span>
          <Link to="/register" className="link">
            سجل الآن
          </Link>
        </div>

        {demoAccounts.length > 0 && (
          <div className="demoBox">
            <h4 className="demoTitle">حسابات تجريبية جاهزة</h4>
            <p className="demoHint">
              اضغط على "استخدم" لتعبئة بيانات الدخول تلقائياً
            </p>
            <div className="demoList">
              {demoAccounts.map((acc) => (
                <div key={acc.id} className="demoItem">
                  <div className="demoInfo">
                    <span className="demoRole">
                      {DEMO_ROLE_LABELS[acc.type] || acc.type}
                    </span>
                    <span className="demoCreds">
                      {acc.email} / {acc.password}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="demoUse"
                    onClick={() => fillDemo(acc)}
                  >
                    استخدم
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
