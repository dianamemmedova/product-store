import type{ Product } from '../types/product.types';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatCategory } from '../services/productService';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addToCart, isInCart } = useCart();
  const { toggle, isWished } = useWishlist();
  const navigate = useNavigate();

  return (
    <motion.div
      className="product-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4 }}
      onClick={() => navigate(`/product/${product.id}`)}>

      <div className="product-image">
        <img src={product.image} alt={product.title} loading="lazy" />
        <button
          className={`wish-btn ${isWished(product.id) ? 'wished' : ''}`}
          onClick={e => { e.stopPropagation(); toggle(product); }}>
          ♥
        </button>
      </div>

      <div className="product-body">
        <span className="product-cat">{formatCategory(product.category)}</span>
        <h3 className="product-title">{product.title}</h3>

        <div className="product-rating">
          <span className="stars">{'★'.repeat(Math.round(product.rating.rate))}{'☆'.repeat(5 - Math.round(product.rating.rate))}</span>
          <span className="rating-count">({product.rating.count})</span>
        </div>

        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button
            className={`cart-btn ${isInCart(product.id) ? 'in-cart' : ''}`}
            onClick={e => { e.stopPropagation(); addToCart(product); }}>
            {isInCart(product.id) ? '✓' : '+'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}