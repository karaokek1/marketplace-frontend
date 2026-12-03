import React from 'react';
import { Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';

export const FavoritesPage: React.FC = () => {
  const { products, favorites } = useStore();
  const favoriteProducts = products.filter((p) => favorites.includes(p.id));

  if (favoriteProducts.length === 0) {
    return (
      <EmptyState
        icon={<Heart size={30} />}
        title="Список обраного порожній"
        description="Натискайте на значок серця на картках товарів, щоб зберегти цікаві пропозиції."
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>
        Обрані товари ({favoriteProducts.length})
      </h1>
      <div className="products-grid">
        {favoriteProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
