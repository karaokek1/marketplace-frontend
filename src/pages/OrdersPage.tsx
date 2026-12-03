import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp, Package, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { EmptyState } from '../components/common/EmptyState';

export const OrdersPage: React.FC = () => {
  const { orders } = useStore();
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(orders[0]?.id || null);

  if (orders.length === 0) {
    return (
      <EmptyState
        icon={<Package size={30} />}
        title="Історія замовлень порожня"
        description="Ви ще не оформили жодного замовлення. Перегляньте каталог товарів, щоб зробити першу покупку."
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Мої замовлення ({orders.length})</h1>

      {orders.map((order) => {
        const isExpanded = expandedOrderId === order.id;
        const statusColor =
          order.status === 'Доставлено'
            ? 'badge-top'
            : order.status === 'В дорозі'
            ? 'badge-new'
            : 'badge-hit';

        return (
          <div key={order.id} className="surface-card" style={{ padding: 18 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer'
              }}
              onClick={() => setExpandedOrderId(isExpanded ? null : order.id)}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <strong style={{ fontSize: 16 }}>Замовлення #{order.id}</strong>
                  <span className={`badge ${statusColor}`}>{order.status}</span>
                </div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Оформлено: {order.date} • ТТН: <strong>{order.trackingNumber}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Сума замовлення</div>
                  <strong style={{ fontSize: 17 }}>{formatPrice(order.total)}</strong>
                </div>
                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
            </div>

            {isExpanded && (
              <div
                style={{
                  marginTop: 16,
                  paddingTop: 16,
                  borderTop: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 14
                }}
              >
                <div
                  style={{
                    background: 'var(--bg-subtle)',
                    padding: 12,
                    borderRadius: 'var(--radius-md)',
                    fontSize: 13.5,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 18
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Truck size={16} color="var(--accent-brand)" />
                    <span>
                      <strong>Доставка:</strong> {order.deliveryMethod} ({order.address})
                    </span>
                  </div>
                  <div>
                    <strong>Оплата:</strong> {order.paymentMethod}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {order.items.map((item) => (
                    <div
                      key={item.productId}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: 54,
                            height: 46,
                            objectFit: 'cover',
                            borderRadius: 'var(--radius-sm)'
                          }}
                        />
                        <div>
                          <Link to={`/product/${item.productId}`} style={{ fontWeight: 600, fontSize: 14 }}>
                            {item.title}
                          </Link>
                          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                            {item.quantity} шт. × {formatPrice(item.price)}
                          </div>
                        </div>
                      </div>
                      <strong>{formatPrice(item.price * item.quantity)}</strong>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
