import { Header } from '@/components/landing/header';
import { HeroSection } from '@/components/landing/hero-section';
import { HowItWorks } from '@/components/landing/how-it-works';
import { FeaturedSkills } from '@/components/landing/featured-skills';
import { Testimonials } from '@/components/landing/testimonials';
import { Footer } from '@/components/landing/footer';
import { CTASection } from '@/components/landing/cta-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HowItWorks />
        <FeaturedSkills />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
