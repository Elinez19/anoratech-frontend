import React from 'react';
import SEO from '@/components/ui/SEO';
import About from '@/components/sections/About';
import Team from '@/components/sections/Team';
import Culture from '@/components/sections/Culture';
import { ABOUT_PAGE_SEO } from '@/lib/constants';

export default function AboutPage() {
  return (
    <>
      <SEO {...ABOUT_PAGE_SEO} />
      <main>
        <About />
        <Team />
        <Culture />
      </main>
    </>
  );
} 