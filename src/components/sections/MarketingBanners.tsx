'use client';

import React from 'react';
import MarketingBanner from '@/components/ui/MarketingBanner';
import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { MARKETING_BANNERS } from '@/lib/constants';

const MarketingBanners: React.FC = () => {
  // Newsletter banner that triggers at 30% scroll
  const newsletterBanner = useScrollTrigger(MARKETING_BANNERS.newsletter);

  // Special offer banner that triggers at 60% scroll
  const offerBanner = useScrollTrigger(MARKETING_BANNERS.offer);

  // Exit intent banner for when users try to leave
  const exitIntentBanner = useScrollTrigger(MARKETING_BANNERS.exitIntent);

  const handleNewsletterSubmit = async (email: string) => {
    // In a real app, you would send this to your API
    console.log('Newsletter subscription:', email);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
  };

  return (
    <>
      <MarketingBanner
        type={newsletterBanner.bannerData.type}
        title={newsletterBanner.bannerData.title}
        description={newsletterBanner.bannerData.description}
        ctaText={newsletterBanner.bannerData.ctaText}
        isVisible={newsletterBanner.isBannerVisible}
        onClose={newsletterBanner.closeBanner}
        onSubmit={handleNewsletterSubmit}
      />

      <MarketingBanner
        type={offerBanner.bannerData.type}
        title={offerBanner.bannerData.title}
        description={offerBanner.bannerData.description}
        ctaText={offerBanner.bannerData.ctaText}
        isVisible={offerBanner.isBannerVisible}
        onClose={offerBanner.closeBanner}
      />

      <MarketingBanner
        type={exitIntentBanner.bannerData.type}
        title={exitIntentBanner.bannerData.title}
        description={exitIntentBanner.bannerData.description}
        ctaText={exitIntentBanner.bannerData.ctaText}
        isVisible={exitIntentBanner.isBannerVisible}
        onClose={exitIntentBanner.closeBanner}
      />
    </>
  );
};

export default MarketingBanners; 