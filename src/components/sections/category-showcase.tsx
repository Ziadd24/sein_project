'use client';

import Link from 'next/link';

const categories = [
  {
    name: 'Tops',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800&q=80',
    count: 12,
  },
  {
    name: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80',
    count: 8,
  },
  {
    name: 'Knitwear',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
    count: 6,
  },
  {
    name: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80',
    count: 4,
  },
];

export function CategoryShowcase() {
  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">Shop by Category</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Explore our curated collections designed for the modern minimalist.
          </p>
        </div>
        
        {/* Categories Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              href="/shop"
              className="group relative aspect-[3/4] overflow-hidden rounded-lg cursor-pointer animate-fade-in block"
              style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
            >
              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              
              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 lg:p-6">
                <h3 className="text-white text-lg lg:text-xl font-semibold mb-1">
                  {category.name}
                </h3>
                <p className="text-white/80 text-sm">
                  {category.count} products
                </p>
              </div>
              
              {/* Hover Border */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 rounded-lg transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
