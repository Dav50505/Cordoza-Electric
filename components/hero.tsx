'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from './ui/button';
import { motion } from 'framer-motion';

interface HeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  imageAlt: string;
  ctaPrimary?: { text: string; href: string };
  ctaSecondary?: { text: string; href: string };
  height?: 'small' | 'medium' | 'large';
  id?: string;
}

const heightStyles = {
  small: 'h-[400px]',
  medium: 'h-[500px]',
  large: 'h-[600px] md:h-[700px]',
};

export function Hero({
  title,
  subtitle,
  description,
  imageUrl,
  imageAlt,
  ctaPrimary,
  ctaSecondary,
  height = 'large',
  id,
}: HeroProps) {
  return (
    <section id={id} className={`relative ${heightStyles[height]} flex items-center justify-center overflow-hidden`}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {subtitle && (
            <p className="text-[#E07B00] font-semibold text-lg md:text-xl mb-4">
              {subtitle}
            </p>
          )}
          <h1 className="text-white mb-6 max-w-4xl mx-auto">{title}</h1>
          {description && (
            <p className="text-white/90 text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              {description}
            </p>
          )}
          {(ctaPrimary || ctaSecondary) && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {ctaPrimary && (
                <Button variant="primary" href={ctaPrimary.href}>
                  {ctaPrimary.text}
                </Button>
              )}
              {ctaSecondary && (
                <Button variant="ghost" href={ctaSecondary.href}>
                  {ctaSecondary.text}
                </Button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
