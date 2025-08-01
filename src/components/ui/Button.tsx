import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'link' | 'white' | 'outline-white';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
  children: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'md', asChild = false, children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    
    const variants = {
      default: 'bg-mint-500 text-white hover:bg-mint-600 shadow-lg shadow-mint-500/20',
      outline: 'border border-midnight-200 bg-transparent text-midnight-700 hover:bg-midnight-50',
      ghost: 'text-midnight-700 hover:bg-midnight-100',
      link: 'text-mint-600 underline-offset-4 hover:underline',
      white: 'bg-white text-mint-700 hover:bg-mint-50 shadow-lg',
      'outline-white': 'border border-white text-white hover:bg-white hover:text-midnight-800'
    };
    
    const sizes = {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-4 py-2',
      lg: 'h-12 px-6 text-lg'
    };
    
    const Comp = asChild ? Slot : 'button';
    
    return (
      <Comp
        className={cn(baseClasses, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);

Button.displayName = 'Button';

export default Button;
