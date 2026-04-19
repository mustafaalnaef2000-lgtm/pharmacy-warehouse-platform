import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    pharmacies: 0,
    warehouses: 0,
    orders: 0,
  });

  useEffect(() => {
    const targets = { pharmacies: 500, warehouses: 100, orders: 10000 };
    const duration = 1600;
    const steps = 40;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      setStats({
        pharmacies: Math.floor(targets.pharmacies * progress),
        warehouses: Math.floor(targets.warehouses * progress),
        orders: Math.floor(targets.orders * progress),
      });

      if (currentStep >= steps) {
        setStats(targets);
        clearInterval(interval);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, []);

  const handleRegisterPharmacy = () => {
    navigate('/register', { state: { type: 'pharmacy' } });
  };

  const handleRegisterWarehouse = () => {
    navigate('/register', { state: { type: 'warehouse' } });
  };

  return (
    <div className="landingPage">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navContainer">
          <div className="logo">
            <span className="logoIcon">💊</span>
            <span className="logoText">PharmConnect</span>
          </div>
          <div className="navActions">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/login')}
            >
              تسجيل الدخول
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/register')}
            >
              التسجيل
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="heroBackground" aria-hidden="true"></div>
        <div className="heroContent">
          <span className="heroBadge">✨ منصة ربط موثوقة للقطاع الدوائي</span>
          <h1 className="heroTitle">
            نربط صيدليتك بمستودعات الأدوية{' '}
            <span>بكفاءة وسرعة</span>
          </h1>
          <p className="heroSubtitle">
            منصة تجارية موثوقة تمكّنك من الشراء والبيع والتوزيع في خطوات بسيطة،
            مع أسعار شفافة، فواتير إلكترونية فورية، ومتابعة لحظية لطلباتك.
          </p>
          <div className="heroCTA">
            <Button
              variant="success"
              size="lg"
              onClick={handleRegisterPharmacy}
            >
              سجّل كصيدلية
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={handleRegisterWarehouse}
            >
              سجّل كمستودع
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="sectionTitle">مميزات المنصة</h2>
        <p className="sectionLead">كل ما تحتاجه لإدارة حركة الأدوية بين الصيدلية والمستودع في مكان واحد</p>
        <div className="featuresGrid">
          <div className="featureCard">
            <div className="featureIcon">⚡</div>
            <h3 className="featureTitle">طلب سريع وسهل</h3>
            <p className="featureDesc">
              واجهة بسيطة تتيح إنشاء الطلبات ومتابعتها في ثوانٍ دون تعقيد.
            </p>
          </div>
          <div className="featureCard">
            <div className="featureIcon">💰</div>
            <h3 className="featureTitle">أسعار شفافة</h3>
            <p className="featureDesc">
              جميع الأسعار واضحة بدون تكاليف خفية، مع عروض حصرية من المستودعات.
            </p>
          </div>
          <div className="featureCard">
            <div className="featureIcon">📄</div>
            <h3 className="featureTitle">فواتير إلكترونية</h3>
            <p className="featureDesc">
              فواتير فورية متوافقة مع الأنظمة، سهلة الطباعة والحفظ والمشاركة.
            </p>
          </div>
          <div className="featureCard">
            <div className="featureIcon">🔒</div>
            <h3 className="featureTitle">أمان وموثوقية</h3>
            <p className="featureDesc">
              بيانات محمية ومعاملات موثقة لضمان تجربة آمنة لكل الأطراف.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="howItWorks">
        <h2 className="sectionTitle">كيفية الاستخدام</h2>
        <p className="sectionLead">ثلاث خطوات فقط تفصلك عن أول طلب ناجح</p>
        <div className="stepsContainer">
          <div className="step">
            <div className="stepNumber">1</div>
            <h3 className="stepTitle">سجّل حسابك</h3>
            <p className="stepDesc">
              أنشئ حسابك بسهولة وأكمل البيانات المطلوبة.
            </p>
          </div>
          <div className="stepArrow" aria-hidden="true">←</div>
          <div className="step">
            <div className="stepNumber">2</div>
            <h3 className="stepTitle">تصفح المنتجات</h3>
            <p className="stepDesc">
              استعرض الأدوية والمنتجات المتاحة من مستودعات موثوقة.
            </p>
          </div>
          <div className="stepArrow" aria-hidden="true">←</div>
          <div className="step">
            <div className="stepNumber">3</div>
            <h3 className="stepTitle">أنشئ طلبك</h3>
            <p className="stepDesc">
              ابدأ طلبك واستلم الطلبية في الوقت المتفق عليه.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <h2 className="sectionTitle">ثقة آلاف المستخدمين</h2>
        <p className="sectionLead">أرقام تعكس التزامنا بتقديم أفضل تجربة</p>
        <div className="statsGrid">
          <div className="statCard">
            <div className="statNumber">+{stats.pharmacies}</div>
            <div className="statLabel">صيدلية</div>
          </div>
          <div className="statCard">
            <div className="statNumber">+{stats.warehouses}</div>
            <div className="statLabel">مستودع</div>
          </div>
          <div className="statCard">
            <div className="statNumber">+{stats.orders.toLocaleString('ar-EG')}</div>
            <div className="statLabel">طلب</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="ctaInner">
          <h2 className="ctaTitle">ابدأ الآن مجاناً</h2>
          <p className="ctaSubtitle">
            انضم إلى آلاف الصيدليات والمستودعات التي تعتمد علينا يومياً
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/register')}
          >
            التسجيل الآن
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footerContent">
          <div className="footerLinks">
            <a href="#about" className="link">عن المنصة</a>
            <a href="#terms" className="link">الشروط والأحكام</a>
            <a href="#privacy" className="link">سياسة الخصوصية</a>
            <a href="#contact" className="link">اتصل بنا</a>
          </div>
          <div className="footerCopyright">
            <p>© {new Date().getFullYear()} PharmConnect. جميع الحقوق محفوظة</p>
            <p className="footerCredit">
              تصميم وتطوير{' '}
              <strong>المهندس مصطفى النايف</strong>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
