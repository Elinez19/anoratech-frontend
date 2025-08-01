import React from 'react';
import SEO from '@/components/ui/SEO';
import Services from '@/components/sections/Services';
import ServicesProcess from '@/components/sections/ServicesProcess';
import ServicesCTA from '@/components/sections/ServicesCTA';
import { SERVICES_PAGE_SEO } from '@/lib/constants';

export default function ServicesPage() {
  return (
    <>
      <SEO {...SERVICES_PAGE_SEO} />
      <main>
        <Services />
        <ServicesProcess />
        <ServicesCTA />
      </main>
    </>
  );
} 