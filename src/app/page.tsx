import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartDrawer } from '@/components/cart-drawer';
import { HeroSection } from '@/components/sections/hero-section';
import { FeaturedProducts } from '@/components/sections/featured-products';
import { CategoryShowcase } from '@/components/sections/category-showcase';
import { BrandStory } from '@/components/sections/brand-story';
import { BestsellersSection } from '@/components/sections/bestsellers';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1">
        <HeroSection />
        <FeaturedProducts />
        <CategoryShowcase />
        <BrandStory />
        <BestsellersSection />
      </main>
      <Footer />
    </div>
  );
}
