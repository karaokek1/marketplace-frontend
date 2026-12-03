import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, MapPin, Plus, Settings, Trash2, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { EmptyState } from '../components/common/EmptyState';

export const AccountPage: React.FC = () => {
  const { user, isAuthenticated, updateUserProfile, logoutDemo } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [notificationsEnabled, setNotificationsEnabled] = useState(user?.notificationsEnabled ?? true);
  const [emailPromoEnabled, setEmailPromoEnabled] = useState(user?.emailPromoEnabled ?? true);

  const [newCity, setNewCity] = useState('');
  const [newStreet, setNewStreet] = useState('');

  if (!isAuthenticated || !user) {
    return (
      <EmptyState
        icon={<User size={30} />}
        title="Ви не авторизовані"
        description="Увійдіть у демонстраційний акаунт, щоб керувати профілем, адресами доставки та замовленнями."
        actionLabel="Перейти до входу"
        actionTo="/auth"
      />
    );
  }

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      ...user,
      name: name.trim() || user.name,
      email: email.trim() || user.email,
      phone: phone.trim() || user.phone,
      notificationsEnabled,
      emailPromoEnabled
    });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCity.trim() || !newStreet.trim()) return;
    updateUserProfile({
      ...user,
      addresses: [
        ...user.addresses,
        {
          id: `addr-${Date.now()}`,
          label: `Адреса (${newCity.trim()})`,
          city: newCity.trim(),
          street: newStreet.trim(),
          isDefault: false
        }
      ]
    });
    setNewCity('');
    setNewStreet('');
  };

  const handleRemoveAddress = (id: string) => {
    updateUserProfile({
      ...user,
      addresses: user.addresses.filter((a) => a.id !== id)
    });
  };

  const handleLogout = () => {
    logoutDemo();
    navigate('/auth');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Особистий кабінет</h1>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link to="/orders" className="btn btn-outline btn-sm">
            Мої замовлення
          </Link>
          <button type="button" className="btn btn-danger btn-sm" onClick={handleLogout}>
            <LogOut size={15} />
            <span>Вийти з акаунта</span>
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 18 }}>
        {/* Особисті дані та налаштування */}
        <form
          onSubmit={handleSaveProfile}
          className="surface-card"
          style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Settings size={18} />
            <span>Особисті дані та налаштування</span>
          </h2>

          <div className="form-group">
            <label className="form-label">Прізвище та ім’я</label>
            <input type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Телефон</label>
            <input type="tel" className="form-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 6 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={notificationsEnabled}
                onChange={(e) => setNotificationsEnabled(e.target.checked)}
              />
              <span>Push-сповіщення про статуси замовлень</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={emailPromoEnabled}
                onChange={(e) => setEmailPromoEnabled(e.target.checked)}
              />
              <span>Отримувати персональні знижки та добірки на пошту</span>
            </label>
          </div>

          <button type="submit" className="btn btn-primary">
            Зберегти зміни
          </button>
        </form>

        {/* Збережені адреси доставки */}
        <div className="surface-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <MapPin size={18} />
            <span>Адреси доставки</span>
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {user.addresses.map((addr) => (
              <div
                key={addr.id}
                style={{
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>
                    {addr.label}{' '}
                    {addr.isDefault && <span className="badge badge-top">Основна</span>}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {addr.city}, {addr.street}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-ghost"
                  style={{ border: 'none', padding: 6, color: 'var(--status-danger)' }}
                  onClick={() => handleRemoveAddress(addr.id)}
                  title="Видалити адресу"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddAddress} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 'auto' }}>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Додати нову адресу</div>
            <input
              type="text"
              className="form-input"
              placeholder="Місто (наприклад, Львів)"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
            />
            <input
              type="text"
              className="form-input"
              placeholder="Вулиця, будинок або № відділення НП"
              value={newStreet}
              onChange={(e) => setNewStreet(e.target.value)}
            />
            <button type="submit" className="btn btn-outline btn-sm" style={{ width: 'fit-content' }}>
              <Plus size={15} />
              <span>Додати адресу</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
