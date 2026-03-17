'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleKeyPress = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleAccordion(index);
    }
  };

  return (
    <div className="space-y-4">
      {items?.map((item, index) => {
        const isOpen = openIndex === index;
        const contentId = `accordion-content-${index}`;
        const headerId = `accordion-header-${index}`;

        return (
          <div key={index} className="bg-white rounded-md shadow-md overflow-hidden">
            <button
              id={headerId}
              onClick={() => toggleAccordion(index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#F4F4F2] transition-colors"
              aria-expanded={isOpen}
              aria-controls={contentId}
            >
              <span className="text-lg md:text-xl font-bold text-[#1A1A1A] pr-4">
                {item?.title ?? ''}
              </span>
              <ChevronDown
                className={cn(
                  'h-6 w-6 flex-shrink-0 text-[#E07B00] transition-transform duration-300',
                  isOpen && 'transform rotate-180'
                )}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={contentId}
                  role="region"
                  aria-labelledby={headerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 py-4 bg-[#F4F4F2] border-t border-gray-200">
                    <p className="text-[#555555] leading-relaxed">
                      {item?.content ?? ''}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      }) ?? null}
    </div>
  );
}
