import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { KeyRound, Lock, Mail, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

type AuthMode = 'login' | 'register' | 'reset';

export const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('m.chuichenko@example.ua');
  const [password, setPassword] = useState('demo12345');
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const { loginDemo } = useStore();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.includes('@')) {
      setError('Введіть коректну адресу електронної пошти');
      return;
    }

    if (mode === 'reset') {
      setResetSent(true);
      return;
    }

    if (password.length < 6) {
      setError('Пароль повинен містити щонайменше 6 символів');
      return;
    }

    if (mode === 'register' && !name.trim()) {
      setError('Вкажіть ваше ім’я та прізвище');
      return;
    }

    loginDemo(email.trim(), mode === 'register' ? name.trim() : undefined);
    navigate('/account');
  };

  return (
    <div
      className="surface-card"
      style={{
        maxWidth: 440,
        margin: '16px auto',
        padding: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 18
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: 'var(--accent-primary)',
            color: '#fff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10
          }}
        >
          <KeyRound size={22} />
        </div>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
          {mode === 'login' && 'Вхід у VEXA'}
          {mode === 'register' && 'Реєстрація акаунта'}
          {mode === 'reset' && 'Відновлення пароля'}
        </h1>
      </div>

      {/* Перемикач вкладок */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, background: 'var(--bg-sidebar)', padding: 4, borderRadius: 'var(--radius-pill)' }}>
        <button
          type="button"
          onClick={() => {
            setMode('login');
            setError('');
            setResetSent(false);
          }}
          style={{
            border: 'none',
            borderRadius: 'var(--radius-pill)',
            padding: '8px 12px',
            fontWeight: 700,
            fontSize: 13.5,
            background: mode === 'login' ? '#fff' : 'transparent'
          }}
        >
          Вхід
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('register');
            setError('');
            setResetSent(false);
          }}
          style={{
            border: 'none',
            borderRadius: 'var(--radius-pill)',
            padding: '8px 12px',
            fontWeight: 700,
            fontSize: 13.5,
            background: mode === 'register' ? '#fff' : 'transparent'
          }}
        >
          Реєстрація
        </button>
      </div>

      {resetSent ? (
        <div
          style={{
            background: 'var(--status-success-bg)',
            color: 'var(--status-success)',
            padding: 14,
            borderRadius: 'var(--radius-md)',
            fontSize: 14,
            fontWeight: 600,
            textAlign: 'center'
          }}
        >
          Інструкцію для відновлення пароля надіслано на <strong>{email}</strong>!
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {mode === 'register' && (
            <div className="form-group">
              <label className="form-label">Ім’я та прізвище</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Марія Чуйченко"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Електронна пошта</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {mode !== 'reset' && (
            <div className="form-group">
              <label className="form-label">Пароль</label>
              <input
                type="password"
                className="form-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          )}

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="btn btn-primary btn-lg">
            {mode === 'login' && 'Увійти в кабінет'}
            {mode === 'register' && 'Створити акаунт'}
            {mode === 'reset' && 'Надіслати посилання'}
          </button>

          {mode === 'login' && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                setMode('reset');
                setError('');
              }}
            >
              Забули пароль?
            </button>
          )}
        </form>
      )}
    </div>
  );
};
