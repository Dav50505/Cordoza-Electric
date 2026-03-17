'use client';

import React from 'react';
import Link from 'next/link';
import { FileText } from 'lucide-react';

export function FloatingQuoteButton() {
  return (
    <Link
      href="/contact#contact-form"
      className="fixed bottom-8 right-8 z-40 bg-[#E07B00] text-white p-4 rounded-full shadow-lg hover:bg-[#B85F00] hover:shadow-xl transition-all duration-300 flex items-center gap-2 text-base font-semibold"
      aria-label="Get a quote - scroll to contact form"
    >
      <FileText className="h-6 w-6" />
      <span className="hidden sm:inline">Get a Quote</span>
    </Link>
  );
}
