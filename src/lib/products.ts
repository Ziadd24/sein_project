import { Product } from './store';

// Fallback products when database is empty or for SSR
export const fallbackProducts: Product[] = [
  {
    id: '1',
    name: 'Essential Olive Tee',
    price: 89,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80',
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Charcoal', hex: '#3A3A3A' },
    ],
    description: 'A timeless essential crafted from premium organic cotton. The perfect foundation piece for any minimalist wardrobe.',
    isNew: true,
  },
  {
    id: '2',
    name: 'Relaxed Linen Shirt',
    price: 145,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Natural', hex: '#E8E0D5' },
      { name: 'Olive', hex: '#5C6B4A' },
    ],
    description: 'Effortlessly elegant linen shirt with a relaxed fit. Breathable and perfect for warm days.',
    isBestseller: true,
  },
  {
    id: '3',
    name: 'Tailored Wide Trousers',
    price: 165,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#3A3A3A' },
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Cream', hex: '#F5F0E8' },
    ],
    description: 'Modern wide-leg trousers with a high waist and tailored fit. Designed for both comfort and style.',
  },
  {
    id: '4',
    name: 'Cashmere Knit Sweater',
    price: 285,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    category: 'Knitwear',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Slate', hex: '#6B7B8A' },
    ],
    description: 'Luxuriously soft cashmere sweater with a relaxed silhouette. A forever piece for cooler days.',
    isBestseller: true,
  },
  {
    id: '5',
    name: 'Minimal Cotton Dress',
    price: 195,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
    category: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Black', hex: '#1A1A1A' },
    ],
    description: 'An understated midi dress with clean lines and a flattering fit. Versatile enough for any occasion.',
    isNew: true,
  },
  {
    id: '6',
    name: 'Structured Wool Coat',
    price: 425,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    category: 'Outerwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#3A3A3A' },
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Camel', hex: '#C4A77D' },
    ],
    description: 'A timeless wool coat with clean architecture. Premium construction that will last for years.',
  },
  {
    id: '7',
    name: 'Silk Blouse',
    price: 175,
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80',
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Blush', hex: '#E8D5D5' },
    ],
    description: 'Elegant silk blouse with subtle sheen and fluid drape. Perfect for elevating everyday looks.',
  },
  {
    id: '8',
    name: 'Canvas Tote Bag',
    price: 85,
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80',
    category: 'Accessories',
    sizes: ['One Size'],
    colors: [
      { name: 'Natural', hex: '#E8E0D5' },
      { name: 'Olive', hex: '#5C6B4A' },
    ],
    description: 'Durable canvas tote with leather handles. Spacious and designed for daily use.',
    isBestseller: true,
  },
  {
    id: '9',
    name: 'Cotton Culottes',
    price: 135,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Navy', hex: '#2C3E50' },
    ],
    description: 'Relaxed culottes in premium cotton. The perfect blend of comfort and sophistication.',
  },
  {
    id: '10',
    name: 'Merino Wool Cardigan',
    price: 195,
    image: 'https://images.unsplash.com/photo-1548094891-c4ba474efd16?w=800&q=80',
    category: 'Knitwear',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Charcoal', hex: '#3A3A3A' },
    ],
    description: 'Versatile merino cardigan with a relaxed fit. Layer over everything for effortless style.',
    isNew: true,
  },
  {
    id: '11',
    name: 'Linen Blend Shorts',
    price: 95,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80',
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Natural', hex: '#E8E0D5' },
    ],
    description: 'Lightweight linen blend shorts with a comfortable elastic waist. Summer essentials.',
  },
  {
    id: '12',
    name: 'Leather Belt',
    price: 75,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    category: 'Accessories',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Brown', hex: '#8B6914' },
    ],
    description: 'Minimal leather belt with a matte buckle. A refined finishing touch for any outfit.',
  },
];

export const categories = [
  { name: 'All', count: fallbackProducts.length },
  { name: 'Tops', count: fallbackProducts.filter((p) => p.category === 'Tops').length },
  { name: 'Bottoms', count: fallbackProducts.filter((p) => p.category === 'Bottoms').length },
  { name: 'Dresses', count: fallbackProducts.filter((p) => p.category === 'Dresses').length },
  { name: 'Knitwear', count: fallbackProducts.filter((p) => p.category === 'Knitwear').length },
  { name: 'Outerwear', count: fallbackProducts.filter((p) => p.category === 'Outerwear').length },
  { name: 'Accessories', count: fallbackProducts.filter((p) => p.category === 'Accessories').length },
];

export const getProductsByCategory = (category: string) => {
  if (category === 'All') return fallbackProducts;
  return fallbackProducts.filter((p) => p.category === category);
};

export const getProductById = (id: string) => {
  return fallbackProducts.find((p) => p.id === id);
};

// Fetch products from API
export const fetchProducts = async (category?: string): Promise<Product[]> => {
  try {
    const url = category && category !== 'All' 
      ? `/api/products?category=${category}` 
      : '/api/products';
    const response = await fetch(url);
    const data = await response.json();
    return Array.isArray(data) && data.length > 0 ? data : fallbackProducts;
  } catch (error) {
    console.error('Error fetching products:', error);
    return fallbackProducts;
  }
};

// Fetch single product from API
export const fetchProductById = async (id: string): Promise<Product | null> => {
  try {
    const response = await fetch(`/api/products?id=${id}`);
    const data = await response.json();
    return data.error ? null : data;
  } catch (error) {
    console.error('Error fetching product:', error);
    return getProductById(id) || null;
  }
};

// Fetch categories from API
export const fetchCategories = async () => {
  try {
    const response = await fetch('/api/categories');
    const data = await response.json();
    return Array.isArray(data) && data.length > 0 ? data : categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return categories;
  }
};
