import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  background?: 'light' | 'surface' | 'dark' | 'white';
  id?: string;
}

const backgroundStyles = {
  light: 'bg-[#F4F4F2]',
  surface: 'bg-[#EAEAE8]',
  dark: 'bg-[#E0E0DD]',
  white: 'bg-white',
};

export function Section({ children, className = '', background = 'light', id }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-16 md:py-24',
        backgroundStyles[background],
        className
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
}
