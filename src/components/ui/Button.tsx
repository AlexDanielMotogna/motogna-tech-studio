'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'inverse';
  size?: 'sm' | 'md' | 'lg';
}

const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
  primary: 'btn-brand text-white focus-visible:ring-accent',
  secondary: 'bg-accent-soft text-accent hover:bg-[#d9e0ff] focus-visible:ring-accent',
  outline: 'border border-neutral-300 bg-white text-neutral-900 hover:border-accent hover:text-accent focus-visible:ring-accent',
  inverse: 'bg-white text-accent hover:bg-accent-soft focus-visible:ring-white',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-8 py-3 text-base',
};
// For links that look like a button
export const buttonStyles = (variant: keyof typeof variants = 'primary', size: keyof typeof sizes = 'md') =>
  `rounded-lg ${baseStyles} ${variants[variant]} ${sizes[size]}`;

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
