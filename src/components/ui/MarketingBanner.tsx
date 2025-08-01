'use client';

import React, { useState } from 'react';
import { X, Mail, Gift, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';

interface MarketingBannerProps {
  type: string;
  title: string;
  description: string;
  ctaText: string;
  isVisible: boolean;
  onClose: () => void;
  onSubmit?: (email: string) => Promise<void>;
}

const MarketingBanner: React.FC<MarketingBannerProps> = ({
  type,
  title,
  description,
  ctaText,
  isVisible,
  onClose,
  onSubmit
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSubmit || !email) return;

    setIsSubmitting(true);
    try {
      await onSubmit(email);
      setEmail('');
      onClose();
    } catch (error) {
      console.error('Newsletter submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'newsletter':
        return <Mail size={20} className="text-mint-600" />;
      case 'offer':
        return <Gift size={20} className="text-mint-600" />;
      case 'promotion':
        return <Star size={20} className="text-mint-600" />;
      default:
        return <Mail size={20} className="text-mint-600" />;
    }
  };

  const getBannerStyle = () => {
    switch (type) {
      case 'newsletter':
        return 'bg-gradient-to-r from-mint-50 to-mint-100 border-mint-200';
      case 'offer':
        return 'bg-gradient-to-r from-midnight-50 to-midnight-100 border-midnight-200';
      case 'promotion':
        return 'bg-gradient-to-r from-mint-50 to-white border-mint-200';
      default:
        return 'bg-gradient-to-r from-mint-50 to-mint-100 border-mint-200';
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.3 }}
          className={`fixed top-0 left-0 right-0 z-50 border-b ${getBannerStyle()}`}
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {getIcon()}
                <div className="flex-1">
                  <h3 className="font-semibold text-midnight-900">{title}</h3>
                  <p className="text-sm text-midnight-600">{description}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {type === 'newsletter' && onSubmit && (
                  <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="px-3 py-2 border border-midnight-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-mint-500"
                      required
                    />
                    <Button
                      type="submit"
                      variant="default"
                      size="sm"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Subscribing...' : ctaText}
                    </Button>
                  </form>
                )}

                {type !== 'newsletter' && (
                  <Button variant="default" size="sm">
                    {ctaText}
                  </Button>
                )}

                <button
                  onClick={onClose}
                  className="p-1 rounded-full hover:bg-midnight-100 transition-colors"
                  aria-label="Close banner"
                >
                  <X size={16} className="text-midnight-600" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MarketingBanner; 