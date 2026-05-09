import { Header } from '@/components/header'
import { HeroSection } from '@/components/hero-section'
import { YourSkinSection } from '@/components/your-skin-section'
import { SkincareSection } from '@/components/skincare-section'
import { ProductsSection } from '@/components/products-section'
import { CommunitySection } from '@/components/community-section'
import { FAQSection } from '@/components/faq-section'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <YourSkinSection />
      <SkincareSection />
      <ProductsSection />
      <CommunitySection />
      <FAQSection />
      <Footer />
    </main>
  )
}
