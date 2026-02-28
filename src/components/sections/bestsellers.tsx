'use client';

import { fallbackProducts } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function BestsellersSection() {
  const bestsellers = fallbackProducts.filter((p) => p.isBestseller).slice(0, 3);
  
  return (
    <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Customer Favorites</h2>
            <p className="text-primary-foreground/80 mt-1">
              The pieces our customers love most.
            </p>
          </div>
          <Link href="/shop">
            <Button
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary group"
            >
              Shop Bestsellers
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
        
        {/* Products */}
        <div className="grid md:grid-cols-3 gap-8">
          {bestsellers.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-lg mb-4 bg-primary-foreground/10">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider opacity-70">
                  {product.category}
                </p>
                <h3 className="font-medium">{product.name}</h3>
                <p className="font-semibold">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
