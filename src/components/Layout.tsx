'use client';

import React from 'react';
import Header from './Header';
import Footer from './sections/Footer';
import RouteChangeIndicator from './navigation/RouteChangeIndicator';
import BreadcrumbNavigation from './navigation/BreadcrumbNavigation';
import { useTheme } from './providers/ThemeProvider';
import { useScrollRestoration } from '@/hooks/useScrollRestoration';

interface LayoutProps {
  children: React.ReactNode;
  showBreadcrumbs?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showBreadcrumbs = false }) => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  useScrollRestoration(); // Auto scroll to top on route changes

  return (
    <div className="min-h-screen bg-background text-foreground">
      <RouteChangeIndicator />
      <Header isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />
      <main className="pt-20">
        {showBreadcrumbs && (
          <div className="container">
            <BreadcrumbNavigation />
          </div>
        )}
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;