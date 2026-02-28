import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

const products = [
  {
    name: 'Essential Olive Tee',
    description: 'A timeless essential crafted from premium organic cotton. The perfect foundation piece for any minimalist wardrobe.',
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
    stock: 50,
    isNew: true,
    isBestseller: false,
  },
  {
    name: 'Relaxed Linen Shirt',
    description: 'Effortlessly elegant linen shirt with a relaxed fit. Breathable and perfect for warm days.',
    price: 145,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80',
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Natural', hex: '#E8E0D5' },
      { name: 'Olive', hex: '#5C6B4A' },
    ],
    stock: 35,
    isNew: false,
    isBestseller: true,
  },
  {
    name: 'Tailored Wide Trousers',
    description: 'Modern wide-leg trousers with a high waist and tailored fit. Designed for both comfort and style.',
    price: 165,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#3A3A3A' },
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Cream', hex: '#F5F0E8' },
    ],
    stock: 40,
    isNew: false,
    isBestseller: false,
  },
  {
    name: 'Cashmere Knit Sweater',
    description: 'Luxuriously soft cashmere sweater with a relaxed silhouette. A forever piece for cooler days.',
    price: 285,
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    category: 'Knitwear',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Slate', hex: '#6B7B8A' },
    ],
    stock: 25,
    isNew: false,
    isBestseller: true,
  },
  {
    name: 'Minimal Cotton Dress',
    description: 'An understated midi dress with clean lines and a flattering fit. Versatile enough for any occasion.',
    price: 195,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
    category: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Black', hex: '#1A1A1A' },
    ],
    stock: 30,
    isNew: true,
    isBestseller: false,
  },
  {
    name: 'Structured Wool Coat',
    description: 'A timeless wool coat with clean architecture. Premium construction that will last for years.',
    price: 425,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    category: 'Outerwear',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal', hex: '#3A3A3A' },
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Camel', hex: '#C4A77D' },
    ],
    stock: 15,
    isNew: false,
    isBestseller: false,
  },
  {
    name: 'Silk Blouse',
    description: 'Elegant silk blouse with subtle sheen and fluid drape. Perfect for elevating everyday looks.',
    price: 175,
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=800&q=80',
    category: 'Tops',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Blush', hex: '#E8D5D5' },
    ],
    stock: 28,
    isNew: false,
    isBestseller: false,
  },
  {
    name: 'Canvas Tote Bag',
    description: 'Durable canvas tote with leather handles. Spacious and designed for daily use.',
    price: 85,
    image: 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=800&q=80',
    category: 'Accessories',
    sizes: ['One Size'],
    colors: [
      { name: 'Natural', hex: '#E8E0D5' },
      { name: 'Olive', hex: '#5C6B4A' },
    ],
    stock: 100,
    isNew: false,
    isBestseller: true,
  },
  {
    name: 'Cotton Culottes',
    description: 'Relaxed culottes in premium cotton. The perfect blend of comfort and sophistication.',
    price: 135,
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Cream', hex: '#F5F0E8' },
      { name: 'Navy', hex: '#2C3E50' },
    ],
    stock: 45,
    isNew: false,
    isBestseller: false,
  },
  {
    name: 'Merino Wool Cardigan',
    description: 'Versatile merino cardigan with a relaxed fit. Layer over everything for effortless style.',
    price: 195,
    image: 'https://images.unsplash.com/photo-1548094891-c4ba474efd16?w=800&q=80',
    category: 'Knitwear',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Charcoal', hex: '#3A3A3A' },
    ],
    stock: 32,
    isNew: true,
    isBestseller: false,
  },
  {
    name: 'Linen Blend Shorts',
    description: 'Lightweight linen blend shorts with a comfortable elastic waist. Summer essentials.',
    price: 95,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80',
    category: 'Bottoms',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Olive', hex: '#5C6B4A' },
      { name: 'Natural', hex: '#E8E0D5' },
    ],
    stock: 55,
    isNew: false,
    isBestseller: false,
  },
  {
    name: 'Leather Belt',
    description: 'Minimal leather belt with a matte buckle. A refined finishing touch for any outfit.',
    price: 75,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    category: 'Accessories',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Black', hex: '#1A1A1A' },
      { name: 'Brown', hex: '#8B6914' },
    ],
    stock: 80,
    isNew: false,
    isBestseller: false,
  },
];

export async function GET() {
  try {
    // Check if products already exist
    const existingProducts = await db.product.count();
    
    if (existingProducts > 0) {
      return NextResponse.json({ 
        message: 'Database already seeded', 
        count: existingProducts 
      });
    }
    
    // Seed products
    for (const product of products) {
      const slug = product.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
      
      await db.product.create({
        data: {
          name: product.name,
          slug,
          description: product.description,
          price: product.price,
          originalPrice: product.originalPrice || null,
          image: product.image,
          category: product.category,
          sizes: JSON.stringify(product.sizes),
          colors: JSON.stringify(product.colors),
          stock: product.stock,
          isNew: product.isNew,
          isBestseller: product.isBestseller,
        },
      });
    }
    
    // Create admin user
    await db.user.create({
      data: {
        email: 'admin@sein.com',
        name: 'Admin',
        role: 'ADMIN',
      },
    });
    
    return NextResponse.json({ 
      success: true, 
      message: 'Database seeded successfully',
      productsCreated: products.length 
    });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json({ error: 'Failed to seed database' }, { status: 500 });
  }
}
