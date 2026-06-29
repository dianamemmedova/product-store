import { useProducts } from '../hooks/useProducts';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import FilterPanel from '../components/FilterPanel';
import RecentlyViewed from '../components/RecentlyViewed';

export default function HomePage() {
  const {
    products, filteredCount, categories, loading, error,
    selectedCategory, setSelectedCategory,
    search, setSearch, sort, setSort,
    filters, setFilters, maxProductPrice
  } = useProducts();

  const { items: recentItems } = useRecentlyViewed();

  const resetFilters = () => {
    setFilters({ minPrice: 0, maxPrice: maxProductPrice, minRating: 0 });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Məhsullar</h1>
          <p className="page-sub">Ən yaxşı məhsulları kəşf edin</p>
        </div>
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory} />

      <div className="main-layout">
        <FilterPanel
          filters={filters}
          maxPrice={maxProductPrice}
          onChange={setFilters}
          onReset={resetFilters} />

        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          filteredCount={filteredCount}
          sort={sort}
          onSortChange={setSort} />
      </div>

      <RecentlyViewed items={recentItems} />
    </div>
  );
}