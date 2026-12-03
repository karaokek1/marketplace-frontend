import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { MessageSquare, ShieldCheck, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { StickyPurchasePanel } from '../components/product/StickyPurchasePanel';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addReview, startChatWithSeller, user } = useStore();

  const product = products.find((p) => p.id === id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Форма додавання відгуку
  const [reviewAuthor, setReviewAuthor] = useState(user?.name || '');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewPros, setReviewPros] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!product) {
    return (
      <EmptyState
        icon={<Star size={28} />}
        title="Товар не знайдено"
        description="Можливо, посилання застаріло або товар був знятий з продажу."
      />
    );
  }

  const similarProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 3);

  const handleOpenSellerChat = () => {
    const chatId = startChatWithSeller(
      product.seller.id,
      product.seller.name,
      product.title,
      product.images[0]
    );
    navigate(`/messages?chat=${chatId}`);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    addReview(product.id, {
      author: reviewAuthor.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      pros: reviewPros.trim() || undefined
    });
    setReviewComment('');
    setReviewPros('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Хлібні крихти */}
      <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
        <Link to="/">Головна</Link> /{' '}
        <Link to={`/catalog/${product.categorySlug}`}>{product.categoryName}</Link> /{' '}
        <span>{product.title}</span>
      </div>

      {/* Двоколонкова структура сторінки товару: ліворуч галерея + опис + характеристики + відгуки, праворуч Sticky Purchase Panel */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 340px',
          gap: 20,
          alignItems: 'start'
        }}
        className="product-detail-layout"
      >
        <style>{`
          @media (max-width: 1024px) {
            .product-detail-layout {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        {/* Ліва основна колонка */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
          {/* Галерея та головна інформація */}
          <div className="surface-card" style={{ padding: 20 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
                gap: 24
              }}
              className="product-hero-split"
            >
              <style>{`
                @media (max-width: 720px) {
                  .product-hero-split {
                    grid-template-columns: 1fr !important;
                  }
                }
              `}</style>

              {/* Галерея */}
              <div>
                <div
                  style={{
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    background: 'var(--bg-subtle)',
                    aspectRatio: '4 / 3',
                    border: '1px solid var(--border-color)'
                  }}
                >
                  <img
                    src={product.images[activeImageIdx] || product.images[0]}
                    alt={product.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                {product.images.length > 1 && (
                  <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                    {product.images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        style={{
                          width: 64,
                          height: 52,
                          padding: 0,
                          borderRadius: 'var(--radius-sm)',
                          overflow: 'hidden',
                          border:
                            idx === activeImageIdx
                              ? '2px solid var(--accent-brand)'
                              : '1px solid var(--border-strong)'
                        }}
                      >
                        <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Назва, рейтинг, короткий опис та продавець */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-brand)' }}>
                    {product.brand}
                  </span>
                  {product.badge && <span className="badge badge-hit">{product.badge}</span>}
                </div>

                <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>
                  {product.title}
                </h1>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13.5 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700 }}>
                    <Star size={16} fill="#f59e0b" color="#f59e0b" />
                    {product.rating.toFixed(1)}
                  </span>
                  <a href="#reviews-section" style={{ color: 'var(--accent-brand)', fontWeight: 600 }}>
                    {product.reviewsCount} відгуків
                  </a>
                  <span style={{ color: 'var(--text-muted)' }}>Код: {product.id.toUpperCase()}</span>
                </div>

                <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {product.shortDescription}
                </p>

                {/* Картка продавця */}
                <div
                  style={{
                    marginTop: 'auto',
                    padding: 14,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Продавець</span>
                    {product.seller.verified && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 4,
                          fontSize: 12,
                          fontWeight: 600,
                          color: 'var(--status-success)'
                        }}
                      >
                        <ShieldCheck size={14} /> Перевірений продавець
                      </span>
                    )}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{product.seller.name}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                    Рейтинг продавця: <strong>{product.seller.rating} ★</strong> ({product.seller.reviewsCount}{' '}
                    оцінок) • Відповідає {product.seller.responseTime}
                  </div>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ width: 'fit-content', marginTop: 4 }}
                    onClick={handleOpenSellerChat}
                  >
                    <MessageSquare size={14} />
                    <span>Написати продавцю</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Повний опис */}
          <section className="surface-card" style={{ padding: 20 }}>
            <h2 style={{ margin: '0 0 10px', fontSize: 19, fontWeight: 800 }}>Опис товару</h2>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {product.description}
            </p>
          </section>

          {/* Характеристики */}
          <section className="surface-card" style={{ padding: 20 }}>
            <h2 style={{ margin: '0 0 14px', fontSize: 19, fontWeight: 800 }}>Технічні характеристики</h2>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {product.specs.map((spec, idx) => (
                <div
                  key={spec.label}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1.2fr',
                    gap: 12,
                    padding: '10px 12px',
                    background: idx % 2 === 0 ? 'var(--bg-subtle)' : 'transparent',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 14
                  }}
                >
                  <span style={{ color: 'var(--text-secondary)' }}>{spec.label}</span>
                  <strong style={{ color: 'var(--text-primary)' }}>{spec.value}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* Відгуки покупців */}
          <section id="reviews-section" className="surface-card" style={{ padding: 20 }}>
            <h2 style={{ margin: '0 0 16px', fontSize: 19, fontWeight: 800 }}>
              Відгуки покупців ({product.reviews.length})
            </h2>

            {/* Форма нового відгуку */}
            <form
              onSubmit={handleReviewSubmit}
              style={{
                background: 'var(--bg-subtle)',
                padding: 16,
                borderRadius: 'var(--radius-md)',
                marginBottom: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 12
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 15 }}>Залишити відгук про товар</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 160px', gap: 12 }}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Ваше ім’я"
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  required
                />
                <select
                  className="form-select"
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                >
                  <option value={5}>★★★★★ (5)</option>
                  <option value={4}>★★★★☆ (4)</option>
                  <option value={3}>★★★☆☆ (3)</option>
                  <option value={2}>★★☆☆☆ (2)</option>
                  <option value={1}>★☆☆☆☆ (1)</option>
                </select>
              </div>
              <input
                type="text"
                className="form-input"
                placeholder="Переваги (необов’язково)"
                value={reviewPros}
                onChange={(e) => setReviewPros(e.target.value)}
              />
              <textarea
                className="form-textarea"
                rows={3}
                placeholder="Поділіться враженнями від використання товару..."
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary btn-sm" style={{ width: 'fit-content' }}>
                Опублікувати відгук
              </button>
            </form>

            {product.reviews.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
                Поки що немає відгуків. Станьте першим, хто оцінить цей товар!
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {product.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    style={{
                      border: '1px solid var(--border-color)',
                      borderRadius: 'var(--radius-md)',
                      padding: 14
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <strong>{rev.author}</strong>
                      <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{rev.date}</span>
                    </div>
                    <div style={{ color: '#f59e0b', fontSize: 14, marginBottom: 6 }}>
                      {'★'.repeat(rev.rating)}
                      {'☆'.repeat(5 - rev.rating)}
                    </div>
                    <p style={{ margin: '0 0 6px', fontSize: 14 }}>{rev.comment}</p>
                    {rev.pros && (
                      <div style={{ fontSize: 13, color: 'var(--status-success)' }}>
                        <strong>Переваги:</strong> {rev.pros}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Права закріплена панель покупки */}
        <StickyPurchasePanel
          product={product}
          quantity={quantity}
          onChangeQuantity={setQuantity}
        />
      </div>

      {/* Схожі товари */}
      {similarProducts.length > 0 && (
        <section>
          <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>Схожі товари</h2>
          <div className="products-grid">
            {similarProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
