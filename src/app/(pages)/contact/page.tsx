import React from 'react';
import SEO from '@/components/ui/SEO';
import Contact from '@/components/sections/Contact';
import ContactFAQ from '@/components/sections/ContactFAQ';
import { CONTACT_PAGE_SEO } from '@/lib/constants';

export default function ContactPage() {
  return (
    <>
      <SEO {...CONTACT_PAGE_SEO} />
      <main>
        <Contact />
        <ContactFAQ />
      </main>
    </>
  );
} 