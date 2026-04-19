import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthLayout } from '../../layouts';
import { InputField, Button, Alert } from '../../components';
import { useAuth } from '../../../models/hooks';
import './ResetPasswordPage.css';

const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const { resetPassword } = useAuth();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const calculatePasswordStrength = (pwd) => {
    let strength = 0;

    if (pwd.length >= 8) strength += 1;
    if (pwd.length >= 12) strength += 1;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength += 1;
    if (/[0-9]/.test(pwd)) strength += 1;
    if (/[^a-zA-Z0-9]/.test(pwd)) strength += 1;

    return strength;
  };

  const handlePasswordChange = (value) => {
    setPassword(value);
    setPasswordStrength(calculatePasswordStrength(value));
  };

  const getStrengthColor = () => {
    if (passwordStrength === 0) return 'var(--gray-300)';
    if (passwordStrength <= 2) return 'var(--danger)';
    if (passwordStrength <= 3) return 'var(--warning)';
    return 'var(--accent)';
  };

  const getStrengthText = () => {
    if (passwordStrength === 0) return '';
    if (passwordStrength <= 2) return 'ضعيفة';
    if (passwordStrength <= 3) return 'متوسطة';
    return 'قوية';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!password || !confirmPassword) {
      setError('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    if (password.length < 6) {
      setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    if (password !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    if (!token) {
      setError('رابط إعادة التعيين غير صالح');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(token, password);
      setError('');
      setTimeout(() => {
        navigate('/login');
      }, 500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'فشل إعادة تعيين كلمة المرور. قد يكون الرابط منتهي الصلاحية'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="resetPasswordContainer">
        <h2 className="title">إعادة تعيين كلمة المرور</h2>
        <p className="subtitle">أدخل كلمة مرور جديدة قوية</p>

        {error && (
          <Alert
            type="error"
            message={error}
            onClose={() => setError('')}
          />
        )}

        <form onSubmit={handleSubmit} className="form">
          <div>
            <InputField
              label="كلمة المرور الجديدة"
              type="password"
              value={password}
              onChange={(e) => handlePasswordChange(e.target.value)}
              placeholder="كلمة المرور الجديدة"
              required
            />

            {password && (
              <div className="strengthContainer">
                <div className="strengthLabel">
                  <span>قوة كلمة المرور:</span>
                  <span className="strengthText" style={{ color: getStrengthColor() }}>
                    {getStrengthText()}
                  </span>
                </div>
                <div className="strengthBar">
                  <div
                    className="strengthFill"
                    style={{
                      width: `${(passwordStrength / 5) * 100}%`,
                      backgroundColor: getStrengthColor(),
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          <InputField
            label="تأكيد كلمة المرور"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="تأكيد كلمة المرور"
            required
          />

          <Button
            type="submit"
            fullWidth
            loading={loading}
            disabled={loading}
          >
            إعادة تعيين كلمة المرور
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
};

export default ResetPasswordPage;
