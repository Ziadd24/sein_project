import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

// GET /api/products - Get all products or by category
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const slug = searchParams.get('slug');
    const id = searchParams.get('id');
    
    // Get single product by ID
    if (id) {
      const product = await db.product.findUnique({
        where: { id },
      });
      
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      
      return NextResponse.json({
        ...product,
        sizes: JSON.parse(product.sizes),
        colors: JSON.parse(product.colors),
        images: product.images ? JSON.parse(product.images) : [],
      });
    }
    
    // Get single product by slug
    if (slug) {
      const product = await db.product.findUnique({
        where: { slug },
      });
      
      if (!product) {
        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
      }
      
      return NextResponse.json({
        ...product,
        sizes: JSON.parse(product.sizes),
        colors: JSON.parse(product.colors),
        images: product.images ? JSON.parse(product.images) : [],
      });
    }
    
    // Get all products or by category
    const where = {
      isActive: true,
      ...(category && category !== 'All' ? { category } : {}),
    };
    
    const products = await db.product.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    
    const parsedProducts = products.map((p) => ({
      ...p,
      sizes: JSON.parse(p.sizes),
      colors: JSON.parse(p.colors),
      images: p.images ? JSON.parse(p.images) : [],
    }));
    
    return NextResponse.json(parsedProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

// POST /api/products - Create a new product (admin only)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, originalPrice, image, images, category, sizes, colors, stock, isNew, isBestseller } = body;
    
    // Generate slug from name
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    const product = await db.product.create({
      data: {
        name,
        slug,
        description,
        price: parseFloat(price),
        originalPrice: originalPrice ? parseFloat(originalPrice) : null,
        image,
        images: images ? JSON.stringify(images) : null,
        category,
        sizes: JSON.stringify(sizes),
        colors: JSON.stringify(colors),
        stock: parseInt(stock) || 0,
        isNew: isNew || false,
        isBestseller: isBestseller || false,
      },
    });
    
    return NextResponse.json({
      ...product,
      sizes: JSON.parse(product.sizes),
      colors: JSON.parse(product.colors),
      images: product.images ? JSON.parse(product.images) : [],
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}

// PUT /api/products - Update a product (admin only)
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, ...data } = body;
    
    if (!id) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }
    
    const updateData: Record<string, unknown> = { ...data };
    
    if (data.name) {
      updateData.slug = data.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
    
    if (data.price) updateData.price = parseFloat(data.price);
    if (data.originalPrice) updateData.originalPrice = parseFloat(data.originalPrice);
    if (data.stock) updateData.stock = parseInt(data.stock);
    if (data.sizes) updateData.sizes = JSON.stringify(data.sizes);
    if (data.colors) updateData.colors = JSON.stringify(data.colors);
    if (data.images) updateData.images = JSON.stringify(data.images);
    
    const product = await db.product.update({
      where: { id },
      data: updateData,
    });
    
    return NextResponse.json({
      ...product,
      sizes: JSON.parse(product.sizes),
      colors: JSON.parse(product.colors),
      images: product.images ? JSON.parse(product.images) : [],
    });
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

// DELETE /api/products - Delete a product (admin only)
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'Product ID is required' }, { status: 400 });
    }
    
    await db.product.delete({
      where: { id },
    });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
