import { useState, useEffect, useMemo } from 'react';
import type { Product, SortOption, FilterState } from '../types/product.types';
import { fetchProducts, fetchCategories } from '../services/productService';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('default');
  const [filters, setFilters] = useState<FilterState>({
    minPrice: 0,
    maxPrice: 1000,
    minRating: 0,
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [prods, cats] = await Promise.all([fetchProducts(), fetchCategories()]);
        setProducts(prods);
        setCategories(['all', ...cats]);
        const maxP = Math.ceil(Math.max(...prods.map(p => p.price)));
        setFilters(prev => ({ ...prev, maxPrice: maxP }));
      } catch {
        setError('Məhsullar yüklənmədi');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const maxProductPrice = useMemo(() =>
    products.length ? Math.ceil(Math.max(...products.map(p => p.price))) : 1000,
    [products]
  );

  const filtered = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (search.trim()) {
      result = result.filter(p =>
        p.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    result = result.filter(p =>
      p.price >= filters.minPrice &&
      p.price <= filters.maxPrice &&
      p.rating.rate >= filters.minRating
    );

    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating.rate - a.rating.rate); break;
    }

    return result;
  }, [products, selectedCategory, search, sort, filters]);

  return {
    products: filtered,
    totalCount: products.length,
    filteredCount: filtered.length,
    categories,
    loading,
    error,
    selectedCategory,
    setSelectedCategory,
    search,
    setSearch,
    sort,
    setSort,
    filters,
    setFilters,
    maxProductPrice,
  };
}