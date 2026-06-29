import { useState } from 'react';
import type{ Product } from '../types/product.types';

const MAX_ITEMS = 6;
const KEY = 'recently_viewed';

export function useRecentlyViewed() {
  const [items, setItems] = useState<Product[]>(() => {
    const saved = localStorage.getItem(KEY);
    return saved ? JSON.parse(saved) : [];
  });

  const addItem = (product: Product) => {
    setItems(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, MAX_ITEMS);
      localStorage.setItem(KEY, JSON.stringify(updated));
      return updated;
    });
  };

  return { items, addItem };
}