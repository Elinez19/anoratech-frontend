import React from 'react';
import SEO from '@/components/ui/SEO';
import Portfolio from '@/components/sections/Portfolio';
import PortfolioCTA from '@/components/sections/PortfolioCTA';
import { PORTFOLIO_PAGE_SEO } from '@/lib/constants';

export default function PortfolioPage() {
  return (
    <>
      <SEO {...PORTFOLIO_PAGE_SEO} />
      <main>
        <Portfolio />
        <PortfolioCTA />
      </main>
    </>
  );
} 