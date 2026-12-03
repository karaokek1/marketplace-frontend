import React from 'react';
import { Link } from 'react-router-dom';
import { Bell, CheckCheck, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { EmptyState } from '../components/common/EmptyState';

export const NotificationsPage: React.FC = () => {
  const {
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    clearNotifications
  } = useStore();

  if (notifications.length === 0) {
    return (
      <EmptyState
        icon={<Bell size={30} />}
        title="Немає нових сповіщень"
        description="Тут з’являтимуться оновлення щодо статусів ваших замовлень, повідомлень продавців та акцій."
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Сповіщення</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={markAllNotificationsRead}>
            <CheckCheck size={15} />
            <span>Позначити всі прочитаними</span>
          </button>
          <button type="button" className="btn btn-danger btn-sm" onClick={clearNotifications}>
            <Trash2 size={15} />
            <span>Очистити</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {notifications.map((n) => (
          <div
            key={n.id}
            className="surface-card"
            onClick={() => markNotificationRead(n.id)}
            style={{
              padding: 16,
              borderLeft: n.read ? '1px solid var(--border-color)' : '4px solid var(--accent-brand)',
              background: n.read ? 'var(--bg-surface)' : 'var(--accent-brand-soft)',
              cursor: 'pointer',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 14
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <strong style={{ fontSize: 15 }}>{n.title}</strong>
                {!n.read && <span className="badge badge-new">Нове</span>}
              </div>
              <p style={{ margin: '0 0 6px', fontSize: 14, color: 'var(--text-secondary)' }}>
                {n.message}
              </p>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{n.date}</span>
            </div>

            {n.link && (
              <Link to={n.link} className="btn btn-outline btn-sm">
                Перейти
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
