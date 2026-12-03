import React, { useMemo, useState, useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/categories';
import { ProductCard } from '../components/product/ProductCard';
import { EmptyState } from '../components/common/EmptyState';

const ITEMS_PER_PAGE = 6;

export const CatalogPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();

  const selectedSub = searchParams.get('sub') || '';

  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
    setSelectedBrands([]);
  }, [categorySlug, selectedSub]);

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.slug === categorySlug),
    [categorySlug]
  );

  const categoryProducts = useMemo(() => {
    return products.filter((p) => {
      if (categorySlug && p.categorySlug !== categorySlug) return false;
      if (selectedSub && p.subcategoryName !== selectedSub) return false;
      return true;
    });
  }, [products, categorySlug, selectedSub]);

  const availableBrands = useMemo(() => {
    return Array.from(new Set(categoryProducts.map((p) => p.brand))).sort();
  }, [categoryProducts]);

  const filteredProducts = useMemo(() => {
    return categoryProducts
      .filter((p) => {
        if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
        if (minPrice && p.price < Number(minPrice)) return false;
        if (maxPrice && p.price > Number(maxPrice)) return false;
        if (onlyInStock && !p.inStock) return false;
        if (minRating > 0 && p.rating < minRating) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      });
  }, [categoryProducts, selectedBrands, minPrice, maxPrice, onlyInStock, minRating, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const toggleBrand = (brand: string) => {
    setCurrentPage(1);
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedBrands([]);
    setMinPrice('');
    setMaxPrice('');
    setOnlyInStock(false);
    setMinRating(0);
    setCurrentPage(1);
    if (selectedSub) {
      setSearchParams({});
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Хлібні крихти та заголовок */}
      <div className="surface-card" style={{ padding: '16px 20px' }}>
        <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 6 }}>
          <Link to="/">Головна</Link> / <Link to="/catalog">Каталог</Link>
          {activeCategory && ` / ${activeCategory.name}`}
          {selectedSub && ` / ${selectedSub}`}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>
              {selectedSub || activeCategory?.name || 'Увесь каталог товарів'}
            </h1>
            <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Знайдено товарів: {filteredProducts.length}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <label htmlFor="catalog-sort" style={{ fontSize: 13, fontWeight: 600 }}>
              Сортування:
            </label>
            <select
              id="catalog-sort"
              className="form-select"
              style={{ width: 'auto', minWidth: 200 }}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
            >
              <option value="popular">За популярністю</option>
              <option value="price-asc">Від дешевих до дорогих</option>
              <option value="price-desc">Від дорогих до дешевих</option>
              <option value="rating">За високим рейтингом</option>
            </select>
          </div>
        </div>

        {/* Підкатегорії вибраної категорії */}
        {activeCategory && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
            <button
              type="button"
              className={`btn btn-sm ${!selectedSub ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSearchParams({})}
            >
              Усі підкатегорії
            </button>
            {activeCategory.subcategories.map((sub) => (
              <button
                key={sub.slug}
                type="button"
                className={`btn btn-sm ${selectedSub === sub.name ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setSearchParams({ sub: sub.name })}
              >
                {sub.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Панель фільтрів */}
      <div
        className="surface-card"
        style={{
          padding: 16,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 16,
          alignItems: 'end'
        }}
      >
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Filter size={15} />
            <span>Ціна, ₴</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="number"
              className="form-input"
              placeholder="Від"
              value={minPrice}
              onChange={(e) => {
                setMinPrice(e.target.value);
                setCurrentPage(1);
              }}
            />
            <input
              type="number"
              className="form-input"
              placeholder="До"
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>
        </div>

        <div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>Бренд</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {availableBrands.map((brand) => {
              const active = selectedBrands.includes(brand);
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => toggleBrand(brand)}
                  style={{
                    padding: '5px 11px',
                    borderRadius: 'var(--radius-pill)',
                    fontSize: 12.5,
                    fontWeight: 600,
                    border: '1px solid',
                    borderColor: active ? 'var(--accent-primary)' : 'var(--border-strong)',
                    background: active ? 'var(--accent-primary)' : 'var(--bg-surface)',
                    color: active ? '#fff' : 'var(--text-primary)'
                  }}
                >
                  {brand}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => {
                setOnlyInStock(e.target.checked);
                setCurrentPage(1);
              }}
            />
            <span>Тільки в наявності</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={minRating >= 4.8}
              onChange={(e) => {
                setMinRating(e.target.checked ? 4.8 : 0);
                setCurrentPage(1);
              }}
            />
            <span>Рейтинг від 4.8 ★</span>
          </label>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={resetFilters}>
            <RotateCcw size={14} />
            <span>Скинути фільтри</span>
          </button>
        </div>
      </div>

      {/* Сітка товарів або порожній стан */}
      {paginatedProducts.length === 0 ? (
        <EmptyState
          icon={<Filter size={28} />}
          title="За обраними параметрами товарів не знайдено"
          description="Спробуйте змінити діапазон цін, вибрати інший бренд або скинути фільтри."
          actionLabel="Переглянути всі товари"
          actionTo="/catalog"
        />
      ) : (
        <>
          <div className="products-grid">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination" role="navigation" aria-label="Сторінки каталогу">
              <button
                type="button"
                className="page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                className="page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
