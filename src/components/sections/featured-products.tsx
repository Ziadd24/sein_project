'use client';

import { useCartStore } from '@/lib/store';
import { fallbackProducts } from '@/lib/products';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function ProductCard({ product, index }: { product: typeof fallbackProducts[0]; index: number }) {
  const { addItem, openCart } = useCartStore();
  
  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.sizes[1] || product.sizes[0], product.colors[0]);
    openCart();
  };
  
  return (
    <Link
      href={`/product/${product.id}`}
      className="group animate-fade-in block"
      style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge variant="secondary" className="bg-primary text-primary-foreground text-xs">
              New
            </Badge>
          )}
          {product.isBestseller && (
            <Badge variant="secondary" className="bg-foreground text-background text-xs">
              Bestseller
            </Badge>
          )}
          {product.originalPrice && (
            <Badge variant="secondary" className="bg-destructive text-destructive-foreground text-xs">
              Sale
            </Badge>
          )}
        </div>
        
        {/* Wishlist Button */}
        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
        >
          <Heart className="w-4 h-4" />
        </button>
        
        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="sm"
            className="w-full bg-white text-black hover:bg-white/90"
            onClick={handleQuickAdd}
          >
            Quick Add
          </Button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="space-y-1.5">
        <p className="text-xs text-muted-foreground uppercase tracking-wider">
          {product.category}
        </p>
        <h3 className="font-medium text-sm group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="font-semibold">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
        
        {/* Color Options */}
        <div className="flex gap-1.5 pt-1">
          {product.colors.slice(0, 4).map((color) => (
            <div
              key={color.name}
              className="w-4 h-4 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
    </Link>
  );
}

export function FeaturedProducts() {
  const featuredProducts = fallbackProducts.slice(0, 4);
  
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">New Arrivals</h2>
            <p className="text-muted-foreground mt-1">
              Fresh pieces just dropped. Discover the latest additions.
            </p>
          </div>
          <Link href="/shop">
            <Button variant="outline" className="group">
              View All
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
        
        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
