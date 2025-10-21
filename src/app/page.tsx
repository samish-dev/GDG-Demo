'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import { landingPageData } from '@/data/landing-page';

// Import all section components
import { HeroSection } from '@/components/sections/hero-section';
import { ProductBenefits } from '@/components/sections/product-benefits';

// Import remaining components
import { ProductShowcase } from '@/components/sections/product-showcase';
import { SocialProof } from '@/components/sections/social-proof';
import { PricingSection } from '@/components/sections/pricing-section';
import { EmailCapture } from '@/components/sections/email-capture';
import { BrandStory } from '@/components/sections/brand-story';
import { Footer } from '@/components/sections/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Above the fold - Critical rendering path */}
      <HeroSection {...landingPageData.hero} />
      <ProductBenefits {...landingPageData.benefits} />
      
      {/* Below the fold sections */}
      <ProductShowcase {...landingPageData.showcase} />
      <SocialProof {...landingPageData.socialProof} />
      <PricingSection {...landingPageData.pricing} />
      <EmailCapture {...landingPageData.emailCapture} />
      <BrandStory {...landingPageData.brandStory} />
      <Footer {...landingPageData.footer} />
    </main>
  );
}
