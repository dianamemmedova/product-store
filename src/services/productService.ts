import type { Product } from "../types/product.types";


const BASE_URL = 'https://fakestoreapi.com';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products`);
  if (!res.ok) throw new Error('Məhsullar yüklənmədi');
  return res.json();
}

export async function fetchProduct(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error('Məhsul tapılmadı');
  return res.json();
}

export async function fetchCategories(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/products/categories`);
  if (!res.ok) throw new Error('Kateqoriyalar yüklənmədi');
  return res.json();
}

export function formatCategory(cat: string): string {
  const labels: Record<string, string> = {
    "electronics": "Elektronika",
    "jewelery": "Zərgərlik",
    "men's clothing": "Kişi Geyimi",
    "women's clothing": "Qadın Geyimi",
  };
  return labels[cat] ?? cat;
}