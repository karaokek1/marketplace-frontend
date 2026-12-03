import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [localQuery, setLocalQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc'>('relevance');

  const { products } = useStore();

  const activeQuery = (searchParams.get('q') || '').trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(localQuery.trim() ? { q: localQuery.trim() } : {});
  };

  const results = useMemo(() => {
    const q = activeQuery.toLowerCase();
    return products
      .filter((p) => {
        if (categoryFilter !== 'all' && p.categorySlug !== categoryFilter) return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return 0;
      });
  }, [products, activeQuery, categoryFilter, sortBy]);

  const categoriesInResults = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => map.set(p.categorySlug, p.categoryName));
    return Array.from(map.entries());
  }, [products]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="surface-card" style={{ padding: 20 }}>
        <h1 style={{ margin: '0 0 12px', fontSize: 22, fontWeight: 800 }}>
          {activeQuery ? `Результати пошуку за запитом «${activeQuery}»` : 'Пошук по маркетплейсу'}
        </h1>

        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            type="text"
            className="form-input"
            style={{ flex: 1, minWidth: 220 }}
            placeholder="Введіть назву товару, модель або бренд..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Знайти
          </button>
        </form>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginTop: 16,
            paddingTop: 14,
            borderTop: '1px solid var(--border-color)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Категорія:</span>
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="all">Усі категорії</option>
              {categoriesInResults.map(([slug, name]) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600 }}>Сортування:</span>
            <select
              className="form-select"
              style={{ width: 'auto' }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="relevance">За релевантністю</option>
              <option value="price-asc">Спочатку дешевші</option>
              <option value="price-desc">Спочатку дорожчі</option>
            </select>
          </div>
        </div>
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<SearchX size={30} />}
          title={`За запитом «${activeQuery}» нічого не знайдено`}
          description="Перевірте правильність написання або спробуйте інший запит (наприклад: iPhone, MacBook, Sony, Nike, DeLonghi)."
          actionLabel="Відкрити каталог"
          actionTo="/catalog"
        />
      ) : (
        <div className="products-grid">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
