import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Flame, ShieldCheck, Sparkles, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/categories';
import { ProductCard } from '../components/product/ProductCard';

const BANNERS = [
  {
    id: 'b1',
    tag: 'Головна пропозиція тижня',
    title: 'Флагманські смартфони та ноутбуки 2026',
    subtitle: 'Знижки до 15% на iPhone 16 Pro, MacBook Air M3 та Galaxy S24 Ultra зі швидкою доставкою.',
    ctaText: 'Переглянути техніку',
    ctaLink: '/catalog/smartphones-electronics',
    bg: 'linear-gradient(135deg, #111827 0%, #1e3a8a 100%)',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b2',
    tag: 'Оновлення сезону',
    title: 'Одяг, взуття та міські аксесуари',
    subtitle: 'Нова колекція кросівок Nike, парки The North Face та захищені рюкзаки Thule.',
    ctaText: 'До каталогу одягу',
    ctaLink: '/catalog/clothes-shoes',
    bg: 'linear-gradient(135deg, #1f2937 0%, #0f766e 100%)',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'b3',
    tag: 'Розумний дім',
    title: 'Кавомашини та роботи-пилососи',
    subtitle: 'Автоматизуйте ранкову каву та щоденне прибирання з DeLonghi і Roborock.',
    ctaText: 'Обрати техніку',
    ctaLink: '/catalog/home-appliances',
    bg: 'linear-gradient(135deg, #18181b 0%, #7c2d12 100%)',
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=800&q=80'
  }
];

export const HomePage: React.FC = () => {
  const { products } = useStore();
  const [bannerIdx, setBannerIdx] = useState(0);

  const popularProducts = products.filter((p) => p.isPopular).slice(0, 6);
  const recommendedProducts = products.filter((p) => p.isRecommended).slice(0, 6);
  const currentBanner = BANNERS[bannerIdx];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Головний рекламний банер */}
      <section
        style={{
          background: currentBanner.bg,
          borderRadius: 'var(--radius-xl)',
          padding: '28px 32px',
          color: '#fff',
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: 24,
          alignItems: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, zIndex: 2 }}>
          <span
            style={{
              background: 'rgba(255,255,255,0.16)',
              padding: '4px 12px',
              borderRadius: 'var(--radius-pill)',
              fontSize: 12,
              fontWeight: 700,
              width: 'fit-content'
            }}
          >
            {currentBanner.tag}
          </span>
          <h1 style={{ margin: 0, fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 800, lineHeight: 1.2 }}>
            {currentBanner.title}
          </h1>
          <p style={{ margin: 0, fontSize: 14.5, color: 'rgba(255,255,255,0.85)', maxWidth: 500 }}>
            {currentBanner.subtitle}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
            <Link
              to={currentBanner.ctaLink}
              className="btn"
              style={{ background: '#fff', color: '#111827' }}
            >
              <span>{currentBanner.ctaText}</span>
              <ArrowRight size={16} />
            </Link>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                onClick={() => setBannerIdx((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)}
                aria-label="Попередній банер"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.12)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => setBannerIdx((prev) => (prev + 1) % BANNERS.length)}
                aria-label="Наступний банер"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '1px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.12)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', height: 220 }}>
          <img
            src={currentBanner.image}
            alt={currentBanner.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </section>

      {/* Швидкі категорії-чіпи */}
      <section className="surface-card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Популярні категорії</h2>
          <Link to="/catalog" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--accent-brand)' }}>
            Усі категорії →
          </Link>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/catalog/${cat.slug}`}
              style={{
                padding: '8px 14px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--bg-sidebar)',
                fontSize: 13,
                fontWeight: 600,
                transition: 'all 0.15s'
              }}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Переваги маркетплейсу */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 14
        }}
      >
        <div className="surface-card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Truck size={24} color="var(--accent-brand)" />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Швидка доставка</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>Нова Пошта та кур’єр 1–2 дні</div>
          </div>
        </div>
        <div className="surface-card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <ShieldCheck size={24} color="var(--status-success)" />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Перевірені продавці</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>Офіційна гарантія та чек</div>
          </div>
        </div>
        <div className="surface-card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Sparkles size={24} color="var(--status-warning)" />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Вигідні пропозиції</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>Щотижневі акції та добірки</div>
          </div>
        </div>
      </section>

      {/* Хіти продажу (сітка 3 колонки як на каркасі дизайну) */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Flame size={22} color="#ea580c" />
            <span>Популярні товари</span>
          </h2>
          <Link to="/catalog" className="btn btn-outline btn-sm">
            Дивитись усі
          </Link>
        </div>
        <div className="products-grid">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Рекомендації для вас */}
      <section>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>Рекомендовано для вас</h2>
          <Link to="/catalog" className="btn btn-outline btn-sm">
            Більше товарів
          </Link>
        </div>
        <div className="products-grid">
          {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
