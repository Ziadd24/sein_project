import { db } from '@/lib/db';
import { NextRequest, NextResponse } from 'next/server';

// GET /api/categories - Get all categories with counts
export async function GET() {
  try {
    const products = await db.product.findMany({
      where: { isActive: true },
      select: { category: true },
    });
    
    const categoryMap = new Map<string, number>();
    let total = 0;
    
    products.forEach((p) => {
      total++;
      const count = categoryMap.get(p.category) || 0;
      categoryMap.set(p.category, count + 1);
    });
    
    const categories = [
      { name: 'All', count: total },
      ...Array.from(categoryMap.entries()).map(([name, count]) => ({
        name,
        count,
      })),
    ];
    
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}
