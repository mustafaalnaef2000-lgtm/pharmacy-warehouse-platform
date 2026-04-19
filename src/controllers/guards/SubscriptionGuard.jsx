import { Navigate } from 'react-router-dom';
import { useAuth } from '../../models/hooks/useAuth';

const SubscriptionGuard = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.status === 'pending') {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '70vh',
          padding: 'var(--space-2xl)',
          textAlign: 'center',
          direction: 'rtl',
          fontFamily: 'var(--font-family, Tajawal, sans-serif)',
        }}
      >
        <div
          style={{
            background: 'var(--white)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-5xl) var(--space-3xl)',
            boxShadow: 'var(--shadow-lg)',
            maxWidth: '480px',
          }}
        >
          <div style={{ fontSize: '64px', marginBottom: 'var(--space-lg)' }}>⏳</div>
          <h2
            style={{
              color: 'var(--primary)',
              marginBottom: 'var(--space-sm)',
              fontWeight: 800,
            }}
          >
            حسابك قيد المراجعة
          </h2>
          <p
            style={{
              color: 'var(--text-muted)',
              lineHeight: 1.7,
              margin: 0,
            }}
          >
            سيتم إشعارك عبر البريد الإلكتروني عند تفعيل حسابك
          </p>
        </div>
      </div>
    );
  }

  if (user.subscription?.status !== 'active' && user.type !== 'admin') {
    return <Navigate to="/profile" state={{ showSubscription: true }} replace />;
  }

  return children;
};

export default SubscriptionGuard;
