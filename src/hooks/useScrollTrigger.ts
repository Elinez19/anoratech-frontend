'use client';

import { useState, useEffect } from 'react';

interface BannerData {
  type: string;
  title: string;
  description: string;
  ctaText: string;
}

interface UseScrollTriggerProps {
  triggerPercentage?: number;
  bannerType: string;
  title: string;
  description: string;
  ctaText: string;
  triggerType: 'scroll' | 'exit-intent';
  cooldownMinutes: number;
}

export const useScrollTrigger = ({
  triggerPercentage = 50,
  bannerType,
  title,
  description,
  ctaText,
  triggerType,
  cooldownMinutes
}: UseScrollTriggerProps) => {
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  const bannerData: BannerData = {
    type: bannerType,
    title,
    description,
    ctaText
  };

  const closeBanner = () => {
    setIsBannerVisible(false);
    // Set cooldown in localStorage
    localStorage.setItem(`banner-${bannerType}-cooldown`, Date.now().toString());
  };

  useEffect(() => {
    // Check if banner was recently shown
    const cooldownKey = `banner-${bannerType}-cooldown`;
    const lastShown = localStorage.getItem(cooldownKey);
    const cooldownMs = cooldownMinutes * 60 * 1000;
    
    if (lastShown && Date.now() - parseInt(lastShown) < cooldownMs) {
      return; // Still in cooldown
    }

    if (triggerType === 'scroll') {
      const handleScroll = () => {
        if (hasTriggered) return;
        
        const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        
        if (scrollPercent >= triggerPercentage) {
          setIsBannerVisible(true);
          setHasTriggered(true);
        }
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }

    if (triggerType === 'exit-intent') {
      const handleMouseLeave = (e: MouseEvent) => {
        if (hasTriggered) return;
        
        if (e.clientY <= 0) {
          setIsBannerVisible(true);
          setHasTriggered(true);
        }
      };

      document.addEventListener('mouseleave', handleMouseLeave);
      return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }
  }, [triggerPercentage, triggerType, hasTriggered, bannerType, cooldownMinutes]);

  return {
    isBannerVisible,
    bannerData,
    closeBanner
  };
}; 