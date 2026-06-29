import type { Product, SortOption } from '../types/product.types';
import ProductCard from './ProductCard';
import Skeleton from './Skeleton';

interface Props {
  products: Product[];
  loading: boolean;
  error: string;
  filteredCount: number;
  sort: SortOption;
  onSortChange: (s: SortOption) => void;
}

const skeletons = Array(8).fill(0);

export default function ProductGrid({ products, loading, error, filteredCount, sort, onSortChange }: Props) {
  return (
    <div className="grid-section">
      <div className="grid-header">
        <span className="grid-count">{filteredCount} məhsul</span>
        <select
          className="sort-select"
          value={sort}
          onChange={e => onSortChange(e.target.value as SortOption)}>
          <option value="default">Standart</option>
          <option value="price-asc">Qiymət: Aşağıdan yuxarı</option>
          <option value="price-desc">Qiymət: Yuxarıdan aşağı</option>
          <option value="rating">Reytinqə görə</option>
        </select>
      </div>

      {loading && (
        <div className="product-grid">
          {skeletons.map((_, i) => <Skeleton key={i} />)}
        </div>
      )}

      {error && (
        <div className="error-state">
          <span>⚠️</span>
          <p>{error}</p>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="empty-state">
          <span>🔍</span>
          <h3>Məhsul tapılmadı</h3>
          <p>Başqa açar söz ilə axtarın</p>
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="product-grid">
          {products.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}