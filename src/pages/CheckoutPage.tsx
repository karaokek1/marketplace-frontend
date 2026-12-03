import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, MapPin, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Order } from '../types';
import { formatPrice } from '../utils/format';
import { EmptyState } from '../components/common/EmptyState';

export const CheckoutPage: React.FC = () => {
  const { cart, cartTotalPrice, user, createOrder } = useStore();

  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [city, setCity] = useState(user?.addresses[0]?.city || 'Київ');
  const [address, setAddress] = useState(user?.addresses[0]?.street || '');
  const [deliveryMethod, setDeliveryMethod] = useState('Нова Пошта (у відділення)');
  const [paymentMethod, setPaymentMethod] = useState('Оплата карткою онлайн (демо)');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  if (confirmedOrder) {
    return (
      <div
        className="surface-card"
        style={{
          padding: '44px 24px',
          maxWidth: 640,
          margin: '0 auto',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14
        }}
      >
        <CheckCircle2 size={56} color="var(--status-success)" />
        <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>
          Замовлення #{confirmedOrder.id} підтверджено!
        </h1>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: 14.5 }}>
          Дякуємо за покупку у VEXA! Номер експрес-накладної:{' '}
          <strong>{confirmedOrder.trackingNumber}</strong>.
        </p>
        <div
          style={{
            width: '100%',
            background: 'var(--bg-subtle)',
            padding: 16,
            borderRadius: 'var(--radius-md)',
            textAlign: 'left',
            fontSize: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 6
          }}
        >
          <div>
            <strong>Отримувач:</strong> {fullName} ({phone})
          </div>
          <div>
            <strong>Доставка:</strong> {confirmedOrder.deliveryMethod} — {confirmedOrder.address}
          </div>
          <div>
            <strong>Оплата:</strong> {confirmedOrder.paymentMethod}
          </div>
          <div>
            <strong>Загальна сума:</strong> {formatPrice(confirmedOrder.total)}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
          <Link to="/orders" className="btn btn-primary">
            Перейти до моїх замовлень
          </Link>
          <Link to="/" className="btn btn-outline">
            На головну
          </Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <EmptyState
        icon={<Truck size={28} />}
        title="Немає товарів для оформлення"
        description="Додайте товари до кошика перед переходом на сторінку оформлення замовлення."
      />
    );
  }

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Вкажіть ім’я та прізвище отримувача';
    if (!phone.trim() || phone.trim().length < 10) nextErrors.phone = 'Введіть коректний номер телефону';
    if (!city.trim()) nextErrors.city = 'Вкажіть місто доставки';
    if (!address.trim()) nextErrors.address = 'Вкажіть відділення або адресу доставки';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const order = createOrder({
      total: cartTotalPrice,
      deliveryMethod,
      paymentMethod,
      address: `${city}, ${address}`,
      items: cart.map((c) => ({
        productId: c.product.id,
        title: c.product.title,
        image: c.product.images[0],
        price: c.product.price,
        quantity: c.quantity
      }))
    });
    setConfirmedOrder(order);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Оформлення замовлення</h1>

      <form
        onSubmit={handlePlaceOrder}
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 360px',
          gap: 20,
          alignItems: 'start'
        }}
        className="checkout-layout"
      >
        <style>{`
          @media (max-width: 960px) {
            .checkout-layout { grid-template-columns: 1fr !important; }
          }
        `}</style>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* 1. Контактні дані */}
          <section className="surface-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>1. Контактні дані отримувача</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Прізвище та ім’я *</label>
                <input
                  type="text"
                  className="form-input"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
                {errors.fullName && <span className="form-error">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Телефон *</label>
                <input
                  type="tel"
                  className="form-input"
                  placeholder="+38 (0__) ___-__-__"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Електронна пошта (для електронного чека)</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </section>

          {/* 2. Доставка */}
          <section className="surface-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <MapPin size={19} />
              <span>2. Спосіб та адреса доставки</span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                'Нова Пошта (у відділення)',
                'Кур’єрська доставка VEXA до дверей',
                'Поштомат Нова Пошта 24/7'
              ].map((method) => (
                <label
                  key={method}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: 12,
                    borderRadius: 'var(--radius-md)',
                    border:
                      deliveryMethod === method
                        ? '2px solid var(--accent-brand)'
                        : '1px solid var(--border-strong)',
                    cursor: 'pointer',
                    fontWeight: 600,
                    fontSize: 14
                  }}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === method}
                    onChange={() => setDeliveryMethod(method)}
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Місто *</label>
                <input
                  type="text"
                  className="form-input"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
                {errors.city && <span className="form-error">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">Відділення або вулиця/будинок *</label>
                <input
                  type="text"
                  className="form-input"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                {errors.address && <span className="form-error">{errors.address}</span>}
              </div>
            </div>
          </section>

          {/* 3. Оплата */}
          <section className="surface-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
              <CreditCard size={19} />
              <span>3. Спосіб оплати (демонстраційний)</span>
            </h2>
            {[
              'Оплата карткою онлайн (демо)',
              'Оплата під час отримання (післяплата)',
              'Безготівковий розрахунок для компаній'
            ].map((pay) => (
              <label
                key={pay}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  border:
                    paymentMethod === pay
                      ? '2px solid var(--accent-brand)'
                      : '1px solid var(--border-strong)',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: 14
                }}
              >
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === pay}
                  onChange={() => setPaymentMethod(pay)}
                />
                <span>{pay}</span>
              </label>
            ))}
          </section>
        </div>

        {/* Підсумок замовлення */}
        <aside className="surface-card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Ваше замовлення</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {cart.map(({ product, quantity }) => (
              <div
                key={product.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 10,
                  fontSize: 13.5,
                  borderBottom: '1px solid var(--border-color)',
                  paddingBottom: 8
                }}
              >
                <span>
                  {product.title} <strong>× {quantity}</strong>
                </span>
                <strong style={{ whiteSpace: 'nowrap' }}>{formatPrice(product.price * quantity)}</strong>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Разом до сплати:</span>
            <span style={{ fontWeight: 800, fontSize: 22 }}>{formatPrice(cartTotalPrice)}</span>
          </div>

          <button type="submit" className="btn btn-primary btn-lg">
            Підтвердити замовлення
          </button>
        </aside>
      </form>
    </div>
  );
};
