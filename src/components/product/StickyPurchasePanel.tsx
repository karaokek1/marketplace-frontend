import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Heart,
  RotateCcw,
  Scale,
  ShieldCheck,
  ShoppingCart,
  Truck,
  XCircle,
  Zap
} from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { calculateDiscountPercent, formatPrice } from '../../utils/format';
import './StickyPurchasePanel.css';

interface StickyPurchasePanelProps {
  product: Product;
  quantity: number;
  onChangeQuantity: (qty: number) => void;
}

export const StickyPurchasePanel: React.FC<StickyPurchasePanelProps> = ({
  product,
  quantity,
  onChangeQuantity
}) => {
  const navigate = useNavigate();
  const { addToCart, toggleFavorite, isFavorite, toggleCompare, isCompared } = useStore();

  const discount = calculateDiscountPercent(product.price, product.oldPrice);
  const fav = isFavorite(product.id);
  const cmp = isCompared(product.id);

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <>
      {/* Десктопна закріплена панель праворуч */}
      <aside className="desktop-sticky-panel" aria-label="Панель покупки">
        <div>
          <div className="sticky-price-row">
            <span className="sticky-price-main">{formatPrice(product.price)}</span>
            {discount && <span className="badge badge-sale">-{discount}%</span>}
          </div>
          {product.oldPrice && (
            <div className="sticky-price-old">{formatPrice(product.oldPrice)}</div>
          )}
        </div>

        <div className={`sticky-stock-badge ${product.inStock ? 'in' : 'out'}`}>
          {product.inStock ? (
            <>
              <CheckCircle2 size={16} />
              <span>В наявності ({product.stockCount} шт.)</span>
            </>
          ) : (
            <>
              <XCircle size={16} />
              <span>Тимчасово немає в наявності</span>
            </>
          )}
        </div>

        {product.inStock && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)' }}>
              Кількість:
            </span>
            <div className="qty-selector">
              <button
                type="button"
                onClick={() => onChangeQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                aria-label="Зменшити кількість"
              >
                −
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => onChangeQuantity(Math.min(product.stockCount, quantity + 1))}
                disabled={quantity >= product.stockCount}
                aria-label="Збільшити кількість"
              >
                +
              </button>
            </div>
          </div>
        )}

        <div className="sticky-actions-col">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            disabled={!product.inStock}
            onClick={() => addToCart(product, quantity)}
          >
            <ShoppingCart size={18} />
            <span>Додати в кошик</span>
          </button>

          <button
            type="button"
            className="btn btn-brand btn-lg"
            disabled={!product.inStock}
            onClick={handleBuyNow}
          >
            <Zap size={18} />
            <span>Купити зараз</span>
          </button>

          <div className="sticky-secondary-row">
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => toggleFavorite(product.id)}
            >
              <Heart size={15} fill={fav ? '#dc2626' : 'none'} color={fav ? '#dc2626' : 'currentColor'} />
              <span>{fav ? 'В обраному' : 'В обране'}</span>
            </button>

            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => toggleCompare(product.id)}
            >
              <Scale size={15} />
              <span>{cmp ? 'У порівнянні' : 'Порівняти'}</span>
            </button>
          </div>
        </div>

        <div className="sticky-delivery-notes">
          <div className="sticky-note-item">
            <Truck size={16} color="var(--accent-brand)" />
            <span>Доставка Новою Поштою та кур’єром за 1–2 дні</span>
          </div>
          <div className="sticky-note-item">
            <ShieldCheck size={16} color="var(--status-success)" />
            <span>Офіційна гарантія та безпечна оплата</span>
          </div>
          <div className="sticky-note-item">
            <RotateCcw size={16} color="var(--text-secondary)" />
            <span>Обмін та повернення протягом 14 днів</span>
          </div>
        </div>
      </aside>

      {/* Мобільна закріплена нижня панель під час прокручування */}
      <div className="mobile-sticky-bar" role="region" aria-label="Швидка покупка">
        <div className="mobile-sticky-price">
          <strong>{formatPrice(product.price)}</strong>
          <span>{product.inStock ? 'В наявності' : 'Немає в наявності'}</span>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => toggleFavorite(product.id)}
            aria-label="В обране"
          >
            <Heart size={17} fill={fav ? '#dc2626' : 'none'} color={fav ? '#dc2626' : 'currentColor'} />
          </button>

          <button
            type="button"
            className="btn btn-primary"
            disabled={!product.inStock}
            onClick={() => addToCart(product, quantity)}
          >
            <ShoppingCart size={17} />
            <span>Додати в кошик</span>
          </button>
        </div>
      </div>
    </>
  );
};
