'use client';

import React from 'react';
import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed',
  {
    variants: {
      variant: {
        primary: 'bg-[#E07B00] text-white hover:bg-[#B85F00] shadow-md hover:shadow-lg',
        secondary: 'bg-white text-[#E07B00] border-2 border-[#E07B00] hover:bg-[#E07B00] hover:text-white shadow-sm',
        ghost: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#1A1A1A] shadow-sm',
        outline: 'border border-gray-300 bg-white hover:bg-gray-50',
        destructive: 'bg-red-600 text-white hover:bg-red-700',
        link: 'text-[#E07B00] underline-offset-4 hover:underline',
      },
      size: {
        default: 'px-6 py-3 text-base',
        sm: 'px-4 py-2 text-sm',
        lg: 'px-8 py-4 text-lg',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  href?: string;
  asChild?: boolean;
  ariaLabel?: string;
}

export function Button({
  variant,
  size,
  href,
  children,
  className,
  onClick,
  type = 'button',
  disabled = false,
  ariaLabel,
  ...props
}: ButtonProps) {
  const styles = cn(buttonVariants({ variant, size, className }));

  if (href) {
    return (
      <Link href={href} className={styles} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={styles}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
}
