'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href: string;
}

const BreadcrumbNavigation: React.FC = () => {
  const pathname = usePathname();

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    if (pathname === '/') return [];

    const pathSegments = pathname.split('/').filter(Boolean);
    const breadcrumbs: BreadcrumbItem[] = [];

    // Build breadcrumb items from path segments
    pathSegments.forEach((segment, index) => {
      const href = '/' + pathSegments.slice(0, index + 1).join('/');
      const label = segment
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      breadcrumbs.push({ label, href });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs.length === 0) return null;

  return (
    <nav className="flex items-center space-x-2 text-sm text-midnight-600 py-4">
      <Link 
        href="/"
        className="flex items-center hover:text-mint-600 transition-colors"
        prefetch={true}
      >
        <Home size={16} />
        <span className="ml-1">Home</span>
      </Link>
      
      {breadcrumbs.map((item, index) => (
        <React.Fragment key={item.href}>
          <ChevronRight size={16} className="text-midnight-400" />
          {index === breadcrumbs.length - 1 ? (
            <span className="text-midnight-900 font-medium">{item.label}</span>
          ) : (
            <Link 
              href={item.href}
              className="hover:text-mint-600 transition-colors"
              prefetch={true}
            >
              {item.label}
            </Link>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default BreadcrumbNavigation;