import { useState, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import ScrollProgress from '@/components/ScrollProgress';
import BackToTop from '@/components/BackToTop';
import CookieConsent from '@/components/CookieConsent';
import CommandPalette from '@/components/CommandPalette';

// Sections
import HeroSection from '@/sections/HeroSection';
import ProblemSection from '@/sections/ProblemSection';
import SolutionSection from '@/sections/SolutionSection';
import FeaturesSection from '@/sections/FeaturesSection';
import ShowcaseSection from '@/sections/ShowcaseSection';
import BenefitsSection from '@/sections/BenefitsSection';
import TestimonialsSection from '@/sections/TestimonialsSection';
import YCSection from '@/sections/YCSection';
import PricingSection from '@/sections/PricingSection';
import FAQSection from '@/sections/FAQSection';
import FinalCTASection from '@/sections/FinalCTASection';
import Footer from '@/sections/Footer';

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false);

  const openCommandPalette = useCallback(() => setCmdOpen(true), []);
  const closeCommandPalette = useCallback(() => setCmdOpen(false), []);

  return (
    <div className="min-h-[100dvh]" style={{ background: 'var(--fp-bg)' }}>
      <ScrollProgress />
      <Navbar onCommandPalette={openCommandPalette} />
      <CommandPalette open={cmdOpen} onClose={closeCommandPalette} />

      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <ShowcaseSection />
        <BenefitsSection />
        <TestimonialsSection />
        <YCSection />
        <PricingSection />
        <FAQSection />
        <FinalCTASection />
      </main>

      <Footer />
      <BackToTop />
      <CookieConsent />
    </div>
  );
}
