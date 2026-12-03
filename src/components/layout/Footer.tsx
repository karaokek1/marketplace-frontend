import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-color)',
        padding: '32px 20px',
        marginTop: 'auto'
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 24
        }}
      >
        <div>
          <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 8 }}>VEXA Marketplace</div>
          <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0 }}>
            Універсальний інтернет-маркетплейс електроніки, техніки, одягу, взуття та товарів для
            повсякденного життя.
          </p>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Покупцям</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5, color: 'var(--text-secondary)' }}>
            <Link to="/catalog">Каталог товарів</Link>
            <Link to="/orders">Відстеження замовлень</Link>
            <Link to="/compare">Порівняння моделей</Link>
            <Link to="/favorites">Обрані товари</Link>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Особистий кабінет</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13.5, color: 'var(--text-secondary)' }}>
            <Link to="/account">Мій профіль</Link>
            <Link to="/messages">Чати з продавцями</Link>
            <Link to="/notifications">Центр сповіщень</Link>
            <Link to="/auth">Вхід та реєстрація</Link>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Служба підтримки</div>
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span>0 800 300 45 90 (безкоштовно)</span>
            <span>Щодня з 08:00 до 21:00</span>
            <span>support@vexa-market.ua</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
