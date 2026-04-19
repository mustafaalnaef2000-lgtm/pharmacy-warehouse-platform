import React, { useState } from 'react';
import { Card, Button, InputField } from '../../components';
import './ProfilePage.css';

const ProfilePage = () => {
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');

  const [profileData, setProfileData] = useState({
    businessName: 'صيدلية الشفاء',
    email: 'info@alfafa.com',
    phone: '+966-12-345-6789',
    city: 'الرياض',
    district: 'حي النخيل',
    description: 'صيدلية متخصصة في بيع الأدوية والمستحضرات الطبية',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [subscriptionData] = useState({
    planName: 'برونز',
    startDate: '2024-01-15',
    endDate: '2024-07-15',
    remainingDays: 88,
    totalDays: 180,
  });

  const [activityData] = useState({
    lastLogin: '2024-04-18 10:30',
    totalOrders: 145,
    memberSince: '2024-01-15',
  });

  const handleProfileChange = (field, value) => {
    setProfileData({ ...profileData, [field]: value });
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData({ ...passwordData, [field]: value });
  };

  const handleSaveProfile = () => {
    setLoading(true);
    setTimeout(() => {
      alert('تم حفظ البيانات بنجاح');
      setLoading(false);
    }, 1500);
  };

  const handleChangePassword = () => {
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
      alert('الرجاء ملء جميع الحقول');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('كلمات المرور الجديدة غير متطابقة');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      alert('تم تغيير كلمة المرور بنجاح');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      setLoading(false);
    }, 1500);
  };

  const handleRenewal = () => {
    alert('تم تحديث الاشتراك بنجاح');
  };

  const handleUpgrade = () => {
    alert('تم ترقية الخطة بنجاح');
  };

  return (
    <div>
      <div className="container">
        <h1 className="pageTitle">ملفي الشخصي</h1>

        <div className="tabs">
          <button
            className={`tab ${activeSection === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveSection('profile')}
          >
            البيانات الشخصية
          </button>
          <button
            className={`tab ${activeSection === 'password' ? 'active' : ''}`}
            onClick={() => setActiveSection('password')}
          >
            تغيير كلمة المرور
          </button>
          <button
            className={`tab ${activeSection === 'subscription' ? 'active' : ''}`}
            onClick={() => setActiveSection('subscription')}
          >
            الاشتراك
          </button>
          <button
            className={`tab ${activeSection === 'activity' ? 'active' : ''}`}
            onClick={() => setActiveSection('activity')}
          >
            سجل النشاط
          </button>
        </div>

        {/* Profile Section */}
        {activeSection === 'profile' && (
          <div className="contentSection">
            <div className="profileHeader">
              <div className="avatarSection">
                <div className="avatar">📦</div>
                <Button variant="secondary" size="sm">
                  تغيير الصورة
                </Button>
              </div>
            </div>

            <Card className="section">
              <h2 className="sectionTitle">البيانات الأساسية</h2>
              <div className="formGrid">
                <InputField
                  label="اسم المنشأة *"
                  value={profileData.businessName}
                  onChange={(e) =>
                    handleProfileChange('businessName', e.target.value)
                  }
                  placeholder="أدخل اسم المنشأة"
                />
                <InputField
                  label="البريد الإلكتروني *"
                  type="email"
                  value={profileData.email}
                  onChange={(e) =>
                    handleProfileChange('email', e.target.value)
                  }
                  placeholder="أدخل البريد الإلكتروني"
                />
                <InputField
                  label="الهاتف *"
                  value={profileData.phone}
                  onChange={(e) =>
                    handleProfileChange('phone', e.target.value)
                  }
                  placeholder="أدخل رقم الهاتف"
                />
                <InputField
                  label="المدينة"
                  value={profileData.city}
                  onChange={(e) =>
                    handleProfileChange('city', e.target.value)
                  }
                  placeholder="أدخل المدينة"
                />
                <InputField
                  label="الحي"
                  value={profileData.district}
                  onChange={(e) =>
                    handleProfileChange('district', e.target.value)
                  }
                  placeholder="أدخل الحي"
                />
              </div>

              <div className="fullWidth">
                <label className="label">الوصف</label>
                <textarea
                  value={profileData.description}
                  onChange={(e) =>
                    handleProfileChange('description', e.target.value)
                  }
                  placeholder="أدخل وصف المنشأة"
                  className="textarea"
                  rows="4"
                />
              </div>

              <div className="actions">
                <Button
                  variant="primary"
                  loading={loading}
                  onClick={handleSaveProfile}
                >
                  حفظ التغييرات
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Password Section */}
        {activeSection === 'password' && (
          <div className="contentSection">
            <Card className="section">
              <h2 className="sectionTitle">تغيير كلمة المرور</h2>
              <div className="formGrid">
                <InputField
                  label="كلمة المرور الحالية *"
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) =>
                    handlePasswordChange('currentPassword', e.target.value)
                  }
                  placeholder="أدخل كلمة المرور الحالية"
                />
                <InputField
                  label="كلمة المرور الجديدة *"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) =>
                    handlePasswordChange('newPassword', e.target.value)
                  }
                  placeholder="أدخل كلمة المرور الجديدة"
                />
                <InputField
                  label="تأكيد كلمة المرور *"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) =>
                    handlePasswordChange('confirmPassword', e.target.value)
                  }
                  placeholder="أكد كلمة المرور الجديدة"
                />
              </div>

              <div className="actions">
                <Button
                  variant="primary"
                  loading={loading}
                  onClick={handleChangePassword}
                >
                  تغيير كلمة المرور
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Subscription Section */}
        {activeSection === 'subscription' && (
          <div className="contentSection">
            <Card className="section">
              <h2 className="sectionTitle">بيانات الاشتراك</h2>
              <div className="subscriptionInfo">
                <div className="infoGroup">
                  <span className="label">اسم الخطة</span>
                  <span className="value">{subscriptionData.planName}</span>
                </div>
                <div className="infoGroup">
                  <span className="label">تاريخ البداية</span>
                  <span className="value">{subscriptionData.startDate}</span>
                </div>
                <div className="infoGroup">
                  <span className="label">تاريخ الانتهاء</span>
                  <span className="value">{subscriptionData.endDate}</span>
                </div>
              </div>

              <div className="progressSection">
                <div className="progressBar">
                  <div
                    className="progressFill"
                    style={{
                      width: `${(subscriptionData.remainingDays / subscriptionData.totalDays) * 100}%`,
                    }}
                  ></div>
                </div>
                <p className="progressText">
                  {subscriptionData.remainingDays} يوم متبقي من {subscriptionData.totalDays} يوم
                </p>
              </div>

              <div className="actions">
                <Button variant="success" onClick={handleRenewal}>
                  تجديد الاشتراك
                </Button>
                <Button variant="primary" onClick={handleUpgrade}>
                  ترقية الخطة
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Activity Section */}
        {activeSection === 'activity' && (
          <div className="contentSection">
            <Card className="section">
              <h2 className="sectionTitle">سجل النشاط</h2>
              <div className="activityList">
                <div className="activityItem">
                  <span className="activityLabel">آخر تسجيل دخول</span>
                  <span className="activityValue">
                    {activityData.lastLogin}
                  </span>
                </div>
                <div className="activityItem">
                  <span className="activityLabel">إجمالي الطلبات</span>
                  <span className="activityValue">
                    {activityData.totalOrders}
                  </span>
                </div>
                <div className="activityItem">
                  <span className="activityLabel">عضو منذ</span>
                  <span className="activityValue">
                    {activityData.memberSince}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
