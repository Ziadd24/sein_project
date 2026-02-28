'use client';

import { Button } from '@/components/ui/button';
import { Leaf, Heart, Shield, Users } from 'lucide-react';
import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';

const timeline = [
  {
    year: '2020',
    title: 'The Beginning',
    description: 'SEIN was founded with a vision to create timeless, sustainable fashion.',
  },
  {
    year: '2021',
    title: 'First Collection',
    description: 'Launched our debut collection of essential pieces crafted from organic materials.',
  },
  {
    year: '2022',
    title: 'Going Global',
    description: 'Expanded to international markets, sharing our philosophy worldwide.',
  },
  {
    year: '2023',
    title: 'Community Growth',
    description: 'Reached 100,000 conscious customers who share our values.',
  },
  {
    year: '2024',
    title: 'Innovation',
    description: 'Introduced our revolutionary eco-friendly packaging and circular fashion program.',
  },
];

const values = [
  {
    icon: Leaf,
    title: 'Sustainability',
    description: 'Every decision we make considers our environmental impact. From materials to packaging, we choose the sustainable path.',
  },
  {
    icon: Heart,
    title: 'Quality',
    description: 'We believe in creating pieces that last. Quality is not negotiable—it\'s the foundation of everything we do.',
  },
  {
    icon: Shield,
    title: 'Transparency',
    description: 'We share our processes, our challenges, and our progress. Honest communication builds trust.',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Our customers are part of the SEIN family. We listen, learn, and grow together.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1 pt-24 pb-16">
        {/* Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80')`,
            }}
          />
          <div className="absolute inset-0 bg-background/70" />
          <div className="relative z-10 text-center px-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">Our Story</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Creating timeless essentials with intention, sustainability, and care.
            </p>
          </div>
        </section>
        
        {/* Mission */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-primary font-medium mb-3 tracking-wider uppercase text-sm">
                  Our Mission
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                  Redefining Modern Minimalism
                </h2>
                <p className="text-muted-foreground text-lg mb-6">
                  At SEIN, we believe that true style transcends seasons and trends. Our mission is
                  to create wardrobe essentials that are as beautiful as they are responsible.
                </p>
                <p className="text-muted-foreground mb-6">
                  Founded in 2020, we started with a simple question: "What if we could create
                  clothing that people truly need, made in a way that respects our planet?" This
                  question drives everything we do.
                </p>
                <p className="text-muted-foreground">
                  Each piece in our collection is thoughtfully designed to be versatile, durable,
                  and timeless. We source only the finest sustainable materials and partner with
                  ethical manufacturers who share our values.
                </p>
              </div>
              <div className="relative">
                <div className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
                    alt="SEIN Workshop"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-primary/10 rounded-lg -z-10" />
              </div>
            </div>
          </div>
        </section>
        
        {/* Values */}
        <section className="py-16 lg:py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">Our Values</h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                The principles that guide every decision we make.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value) => (
                <div key={value.title} className="text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Timeline */}
        <section className="py-16 lg:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-3">Our Journey</h2>
              <p className="text-muted-foreground">
                Key milestones in the SEIN story.
              </p>
            </div>
            <div className="relative">
              <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-border" />
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center mb-8 last:mb-0 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  <div className="hidden lg:block lg:w-1/2" />
                  <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2" />
                  <div className={`pl-12 lg:pl-0 lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                    <p className="text-primary font-semibold mb-1">{item.year}</p>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Stats */}
        <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div>
                <p className="text-4xl lg:text-5xl font-bold mb-2">100K+</p>
                <p className="text-primary-foreground/80">Happy Customers</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-bold mb-2">50+</p>
                <p className="text-primary-foreground/80">Curated Pieces</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-bold mb-2">25+</p>
                <p className="text-primary-foreground/80">Countries</p>
              </div>
              <div>
                <p className="text-4xl lg:text-5xl font-bold mb-2">100%</p>
                <p className="text-primary-foreground/80">Sustainable</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA */}
        <section className="py-16 lg:py-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Join the SEIN Community</h2>
            <p className="text-muted-foreground mb-8">
              Discover timeless pieces crafted with care. Be part of a movement towards
              intentional, sustainable fashion.
            </p>
            <Link href="/shop">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Explore Collection
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
