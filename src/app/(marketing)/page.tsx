'use client';

import React from 'react';
import SEO from '@/components/ui/SEO';
import Hero from '@/components/sections/Hero';
import Stats from '@/components/sections/Stats';
import Services from '@/components/sections/Services';
import Features from '@/components/sections/Features';
import Portfolio from '@/components/sections/Portfolio';
import Testimonials from '@/components/sections/Testimonials';
import About from '@/components/sections/About';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import CTA from '@/components/sections/CTA';
import MarketingBanners from '@/components/sections/MarketingBanners';
import { HOME_PAGE_SEO } from '@/lib/constants';

export default function HomePage() {
  return (
    <>
      <SEO {...HOME_PAGE_SEO} />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Features />
        <Portfolio />
        <Testimonials />
        <About />
        <FAQ />
        <Contact />
        <CTA />
      </main>
      <MarketingBanners />
    </>
  );
} 