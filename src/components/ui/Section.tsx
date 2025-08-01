import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: 'default' | 'light' | 'dark' | 'gradient';
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, variant = 'default', spacing = 'lg', children, ...props }, ref) => {
    const variants = {
      default: 'bg-white',
      light: 'bg-midnight-50',
      dark: 'bg-midnight-800 text-white',
      gradient: 'bg-gradient-to-br from-mint-500 to-mint-700 text-white'
    };
    
    const spacings = {
      sm: 'py-12',
      md: 'py-16',
      lg: 'py-20',
      xl: 'py-32'
    };
    
    return (
      <section
        ref={ref}
        className={cn(variants[variant], spacings[spacing], className)}
        {...props}
      >
        <div className="container">
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = 'Section';

export default Section; 