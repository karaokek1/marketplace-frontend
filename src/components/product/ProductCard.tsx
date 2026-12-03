import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Scale, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../../types';
import { useStore } from '../../context/StoreContext';
import { calculateDiscountPercent, formatPrice } from '../../utils/format';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleFavorite, isFavorite, toggleCompare, isCompared } = useStore();
  const discount = calculateDiscountPercent(product.price, product.oldPrice);
  const fav = isFavorite(product.id);
  const cmp = isCompared(product.id);

  const badgeClass =
    product.badge === 'Хіт'
      ? 'badge-hit'
      : product.badge === 'Новинка'
      ? 'badge-new'
      : product.badge === 'Знижка'
      ? 'badge-sale'
      : 'badge-top';

  return (
    <article className="product-card">
      <div>
        <div className="product-card-top">
          <div className="product-card-badge-slot">
            {product.badge && <span className={`badge ${badgeClass}`}>{product.badge}</span>}
            {discount && <span className="badge badge-sale">-{discount}%</span>}
          </div>

          <div className="product-card-quick-actions">
            <button
              type="button"
              className={`quick-icon-btn ${fav ? 'active-fav' : ''}`}
              onClick={() => toggleFavorite(product.id)}
              title={fav ? 'Прибрати з обраного' : 'Додати в обране'}
              aria-label="Обране"
            >
              <Heart size={16} fill={fav ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className={`quick-icon-btn ${cmp ? 'active-cmp' : ''}`}
              onClick={() => toggleCompare(product.id)}
              title={cmp ? 'Прибрати з порівняння' : 'Порівняти товар'}
              aria-label="Порівняння"
            >
              <Scale size={16} />
            </button>
          </div>

          <Link to={`/product/${product.id}`} className="product-card-img-wrap">
            <img src={product.images[0]} alt={product.title} loading="lazy" />
          </Link>
        </div>

        <div className="product-card-meta">
          <span>{product.brand}</span>
          <span className="product-card-rating">
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            {product.rating.toFixed(1)} ({product.reviewsCount})
          </span>
        </div>

        <Link to={`/product/${product.id}`} className="product-card-title">
          {product.title}
        </Link>
      </div>

      <div>
        <div className={`product-card-stock ${product.inStock ? 'stock-yes' : 'stock-no'}`}>
          {product.inStock ? `● В наявності (${product.stockCount} шт.)` : '● Немає в наявності'}
        </div>

        <div className="product-card-footer">
          <div className="product-price-block">
            {product.oldPrice && (
              <span className="product-old-price">{formatPrice(product.oldPrice)}</span>
            )}
            <span className="product-current-price">{formatPrice(product.price)}</span>
          </div>

          <button
            type="button"
            className="card-cart-btn"
            disabled={!product.inStock}
            onClick={() => addToCart(product, 1)}
          >
            <ShoppingCart size={15} />
            <span>Купити</span>
          </button>
        </div>
      </div>
    </article>
  );
};
