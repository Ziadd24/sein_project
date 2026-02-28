'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf, Heart, Shield } from 'lucide-react';
import Link from 'next/link';

const values = [
  {
    icon: Leaf,
    title: 'Sustainable',
    description: 'All materials are ethically sourced and eco-friendly.',
  },
  {
    icon: Heart,
    title: 'Crafted with Care',
    description: 'Every piece is made with attention to detail and quality.',
  },
  {
    icon: Shield,
    title: 'Built to Last',
    description: 'Timeless designs that stand the test of time.',
  },
];

export function BrandStory() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                alt="SEIN Brand Story"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-lg -z-10 hidden lg:block" />
          </div>
          
          {/* Content */}
          <div>
            <p className="text-primary font-medium mb-3 tracking-wider uppercase text-sm">
              Our Story
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 leading-tight">
              Less, But Better
            </h2>
            <p className="text-muted-foreground text-lg mb-6">
              SEIN was born from a simple belief: that less is truly more. We create timeless essentials
              that transcend seasons and trends, designed for those who value quality over quantity.
            </p>
            <p className="text-muted-foreground mb-8">
              Each piece in our collection is thoughtfully crafted using sustainable materials and ethical
              practices. We believe that beautiful design and responsible production should go hand in hand.
            </p>
            
            {/* Values */}
            <div className="grid sm:grid-cols-3 gap-6 mb-8">
              {values.map((value) => (
                <div key={value.title} className="text-center sm:text-left">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3 mx-auto sm:mx-0">
                    <value.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-1">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
            
            <Link href="/about">
              <Button variant="outline" className="group">
                Learn More About Us
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
