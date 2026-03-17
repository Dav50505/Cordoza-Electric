'use client';

import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  href?: string;
}

export function Card({ children, className = '', hover = true, href }: CardProps) {
  const baseStyles = 'bg-white rounded-md shadow-md p-6';
  const hoverStyles = hover ? 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1' : '';
  const styles = cn(baseStyles, hoverStyles, className);

  if (href) {
    return (
      <Link href={href} className={cn(styles, 'block')}>
        {children}
      </Link>
    );
  }

  return <div className={styles}>{children}</div>;
}
