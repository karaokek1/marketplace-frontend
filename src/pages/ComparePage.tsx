import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShoppingCart, Star, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { EmptyState } from '../components/common/EmptyState';

export const ComparePage: React.FC = () => {
  const { products, compareIds, removeFromCompare, clearCompare, addToCart } = useStore();
  const comparedProducts = products.filter((p) => compareIds.includes(p.id));

  if (comparedProducts.length === 0) {
    return (
      <EmptyState
        icon={<Scale size={30} />}
        title="Немає товарів для порівняння"
        description="Додайте до 4 товарів із каталогу за допомогою кнопки вагів на картці товару."
      />
    );
  }

  const allSpecLabels = Array.from(
    new Set(comparedProducts.flatMap((p) => p.specs.map((s) => s.label)))
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>
          Порівняння товарів ({comparedProducts.length}/4)
        </h1>
        <button type="button" className="btn btn-outline btn-sm" onClick={clearCompare}>
          Очистити список
        </button>
      </div>

      <div className="surface-card" style={{ overflowX: 'auto', padding: 16 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680 }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: 12, width: 200, color: 'var(--text-secondary)' }}>
                Параметр
              </th>
              {comparedProducts.map((product) => (
                <th
                  key={product.id}
                  style={{
                    textAlign: 'left',
                    padding: 12,
                    verticalAlign: 'top',
                    minWidth: 210,
                    borderLeft: '1px solid var(--border-color)'
                  }}
                >
                  <div style={{ position: 'relative', marginBottom: 10 }}>
                    <button
                      type="button"
                      onClick={() => removeFromCompare(product.id)}
                      title="Прибрати"
                      style={{
                        position: 'absolute',
                        top: 6,
                        right: 6,
                        background: '#fff',
                        border: '1px solid var(--border-color)',
                        borderRadius: '50%',
                        width: 28,
                        height: 28,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--status-danger)'
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        style={{
                          width: '100%',
                          height: 130,
                          objectFit: 'cover',
                          borderRadius: 'var(--radius-md)'
                        }}
                      />
                    </Link>
                  </div>
                  <Link
                    to={`/product/${product.id}`}
                    style={{ fontSize: 14, fontWeight: 700, display: 'block', marginBottom: 8 }}
                  >
                    {product.title}
                  </Link>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={!product.inStock}
                    onClick={() => addToCart(product, 1)}
                  >
                    <ShoppingCart size={14} />
                    <span>В кошик</span>
                  </button>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr style={{ background: 'var(--bg-subtle)' }}>
              <td style={{ padding: 12, fontWeight: 600 }}>Ціна</td>
              {comparedProducts.map((p) => (
                <td key={p.id} style={{ padding: 12, fontWeight: 800, fontSize: 16, borderLeft: '1px solid var(--border-color)' }}>
                  {formatPrice(p.price)}
                </td>
              ))}
            </tr>

            <tr>
              <td style={{ padding: 12, fontWeight: 600 }}>Рейтинг</td>
              {comparedProducts.map((p) => (
                <td key={p.id} style={{ padding: 12, borderLeft: '1px solid var(--border-color)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>
                    <Star size={15} fill="#f59e0b" color="#f59e0b" />
                    {p.rating.toFixed(1)} ({p.reviewsCount})
                  </span>
                </td>
              ))}
            </tr>

            <tr style={{ background: 'var(--bg-subtle)' }}>
              <td style={{ padding: 12, fontWeight: 600 }}>Бренд</td>
              {comparedProducts.map((p) => (
                <td key={p.id} style={{ padding: 12, borderLeft: '1px solid var(--border-color)' }}>
                  {p.brand}
                </td>
              ))}
            </tr>

            {allSpecLabels.map((label, idx) => (
              <tr key={label} style={{ background: idx % 2 === 1 ? 'var(--bg-subtle)' : 'transparent' }}>
                <td style={{ padding: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</td>
                {comparedProducts.map((p) => {
                  const found = p.specs.find((s) => s.label === label);
                  return (
                    <td key={p.id} style={{ padding: 12, borderLeft: '1px solid var(--border-color)', fontSize: 13.5 }}>
                      {found ? found.value : '—'}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
