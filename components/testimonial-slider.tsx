'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Testimonial {
  name: string;
  company: string;
  text: string;
  rating: number;
}

interface TestimonialSliderProps {
  testimonials: Testimonial[];
}

export function TestimonialSlider({ testimonials }: TestimonialSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % (testimonials?.length ?? 1));
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + (testimonials?.length ?? 1)) % (testimonials?.length ?? 1));
  };

  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className="relative bg-white rounded-lg shadow-lg p-8 md:p-12 max-w-4xl mx-auto">
      <Quote className="h-12 w-12 text-[#E07B00]/20 mb-4" aria-hidden="true" />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-lg md:text-xl text-[#1A1A1A] mb-6 italic">
            "{currentTestimonial?.text ?? ''}"
          </p>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-[#1A1A1A]">{currentTestimonial?.name ?? ''}</p>
              <p className="text-[#555555]">{currentTestimonial?.company ?? ''}</p>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-2xl ${
                    i < (currentTestimonial?.rating ?? 0) ? 'text-[#E07B00]' : 'text-gray-300'
                  }`}
                  aria-hidden="true"
                >
                  ★
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {testimonials.length > 1 && (
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prevTestimonial}
            className="p-2 rounded-full bg-[#F4F4F2] hover:bg-[#E07B00] hover:text-white transition-colors"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextTestimonial}
            className="p-2 rounded-full bg-[#F4F4F2] hover:bg-[#E07B00] hover:text-white transition-colors"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </div>
  );
}
