import type { FilterState } from '../types/product.types';

interface Props {
  filters: FilterState;
  maxPrice: number;
  onChange: (f: FilterState) => void;
  onReset: () => void;
}

const RATINGS = [0, 3, 3.5, 4, 4.5];

export default function FilterPanel({ filters, maxPrice, onChange, onReset }: Props) {
  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3>Filterlər</h3>
        <button className="filter-reset" onClick={onReset}>Sıfırla</button>
      </div>

      <div className="filter-group">
        <label className="filter-label">
          Qiymət aralığı
          <span>${filters.minPrice} — ${filters.maxPrice}</span>
        </label>
        <div className="range-inputs">
          <input
            type="range"
            min={0}
            max={maxPrice}
            value={filters.minPrice}
            onChange={e => onChange({ ...filters, minPrice: +e.target.value })}
            className="range-slider"
          />
          <input
            type="range"
            min={0}
            max={maxPrice}
            value={filters.maxPrice}
            onChange={e => onChange({ ...filters, maxPrice: +e.target.value })}
            className="range-slider"
          />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Minimum reytinq</label>
        <div className="rating-btns">
          {RATINGS.map(r => (
            <button
              key={r}
              className={`rating-btn ${filters.minRating === r ? 'active' : ''}`}
              onClick={() => onChange({ ...filters, minRating: r })}>
              {r === 0 ? 'Hamısı' : `${r}+ ⭐`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}