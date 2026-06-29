import { formatCategory } from '../services/productService';

interface Props {
  categories: string[];
  selected: string;
  onSelect: (cat: string) => void;
}

export default function CategoryFilter({ categories, selected, onSelect }: Props) {
  return (
    <div className="tabs-wrap">
      <div className="tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`tab ${selected === cat ? 'active' : ''}`}
            onClick={() => onSelect(cat)}>
            {cat === 'all' ? '🌐 Hamısı' : formatCategory(cat)}
          </button>
        ))}
      </div>
    </div>
  );
}