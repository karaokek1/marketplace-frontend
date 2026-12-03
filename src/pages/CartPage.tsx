import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingCart, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { EmptyState } from '../components/common/EmptyState';

export const CartPage: React.FC = () => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, cartTotalCount, cartTotalPrice } =
    useStore();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingCart size={30} />}
        title="Ваш кошик порожній"
        description="Додайте смартфони, ноутбуки, одяг чи побутову техніку з каталогу, щоб оформити замовлення."
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>
          Кошик ({cartTotalCount} {cartTotalCount === 1 ? 'товар' : 'товарів'})
        </h1>
        <button type="button" className="btn btn-ghost btn-sm" onClick={clearCart}>
          Очистити кошик
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 340px',
          gap: 20,
          alignItems: 'start'
        }}
        className="cart-layout"
      >
        <style>{`
          @media (max-width: 960px) {
            .cart-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {cart.map(({ product, quantity }) => (
            <div
              key={product.id}
              className="surface-card"
              style={{
                padding: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                flexWrap: 'wrap'
              }}
            >
              <Link
                to={`/product/${product.id}`}
                style={{
                  width: 92,
                  height: 76,
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  flexShrink: 0,
                  background: 'var(--bg-subtle)'
                }}
              >
                <img
                  src={product.images[0]}
                  alt={product.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Link>

              <div style={{ flex: 1, minWidth: 200 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{product.brand}</div>
                <Link
                  to={`/product/${product.id}`}
                  style={{ fontWeight: 700, fontSize: 15, display: 'block', marginBottom: 4 }}
                >
                  {product.title}
                </Link>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                  Ціна за одиницю: {formatPrice(product.price)}
                </div>
              </div>

              <div className="qty-selector">
                <button
                  type="button"
                  onClick={() => updateCartQuantity(product.id, quantity - 1)}
                  aria-label="Зменшити"
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => updateCartQuantity(product.id, quantity + 1)}
                  disabled={quantity >= product.stockCount}
                  aria-label="Збільшити"
                >
                  +
                </button>
              </div>

              <div style={{ minWidth: 110, textAlign: 'right' }}>
                <div style={{ fontWeight: 800, fontSize: 17 }}>
                  {formatPrice(product.price * quantity)}
                </div>
              </div>

              <button
                type="button"
                className="btn-ghost"
                style={{ border: 'none', padding: 8, borderRadius: 10, color: 'var(--status-danger)' }}
                onClick={() => removeFromCart(product.id)}
                title="Видалити з кошика"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Блок підсумку кошика */}
        <aside
          className="surface-card"
          style={{
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            position: 'sticky',
            top: 'calc(var(--header-height) + 16px)'
          }}
        >
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Разом</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span style={{ color: 'var(--text-secondary)' }}>Товари ({cartTotalCount} шт.)</span>
            <strong>{formatPrice(cartTotalPrice)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span style={{ color: 'var(--text-secondary)' }}>Доставка</span>
            <span style={{ color: 'var(--status-success)', fontWeight: 600 }}>За тарифами перевізника</span>
          </div>
          <div
            style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline'
            }}
          >
            <span style={{ fontWeight: 700, fontSize: 16 }}>До сплати</span>
            <span style={{ fontWeight: 800, fontSize: 24 }}>{formatPrice(cartTotalPrice)}</span>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={() => navigate('/checkout')}
          >
            <span>Оформити замовлення</span>
            <ArrowRight size={18} />
          </button>
        </aside>
      </div>
    </div>
  );
};
