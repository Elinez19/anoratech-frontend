// Header component props interface
export interface HeaderProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

// Navigation item interface
export interface NavItem {
  label: string;
  href: string;
}

// Mega menu item interface
export interface MegaMenuItem {
  title: string;
  items: {
    label: string;
    href: string;
    description: string;
  }[];
}

// Company information interface
export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
}

// Button component props interface
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

// Portfolio interfaces
export * from './portfolio'

// Blog interfaces
export * from './blog'