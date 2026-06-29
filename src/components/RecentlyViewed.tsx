import type { Product } from '../types/product.types';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Props {
  items: Product[];
}

export default function RecentlyViewed({ items }: Props) {
  const navigate = useNavigate();
  if (items.length === 0) return null;

  return (
    <div className="recently-section">
      <h2 className="section-title">Son Baxılanlar</h2>
      <div className="recently-grid">
        {items.map((product, i) => (
          <motion.div
            key={product.id}
            className="recently-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => navigate(`/product/${product.id}`)}>
            <div className="recently-img">
              <img src={product.image} alt={product.title} />
            </div>
            <p className="recently-title">{product.title}</p>
            <p className="recently-price">${product.price.toFixed(2)}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}