'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { reviewsData } from '@/data/resortData';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote } from 'lucide-react';
import Link from 'next/link';

export default function ReviewsSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNext();
    }, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [index]);

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex === 0 ? reviewsData.length - 1 : prevIndex - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex === reviewsData.length - 1 ? 0 : prevIndex + 1));
  };

  const activeReview = reviewsData[index];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' as const }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.4, ease: 'easeIn' as const }
    })
  };

  return (
    <section className="py-24 bg-soft-beige/10 border-b border-gold/10 overflow-hidden relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-body font-semibold flex items-center justify-center gap-1.5 mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            Guest Testimonials
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wide font-light text-charcoal mb-4">
            Stories from <span className="italic font-normal text-gold">Our Family</span>
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto" />
        </div>

        {/* Testimonial Box */}
        <div className="relative min-h-[380px] md:min-h-[320px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full text-center flex flex-col items-center max-w-3xl px-4 md:px-12"
            >
              {/* Quote Icon */}
              <Quote className="w-12 h-12 text-gold/20 mb-6 shrink-0 rotate-180" />

              {/* Star Rating */}
              <div className="flex items-center space-x-1 text-gold mb-6">
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Comment text */}
              <p className="font-subheading text-lg md:text-2xl text-charcoal/85 font-light leading-relaxed mb-8 italic">
                &ldquo;{activeReview.comment}&rdquo;
              </p>

              {/* Guest Profile */}
              <div className="flex items-center space-x-3 text-left">
                {activeReview.avatar && (
                  <div 
                    className="w-11 h-11 rounded-full bg-cover bg-center border border-gold/20 shrink-0" 
                    style={{ backgroundImage: `url('${activeReview.avatar}')` }}
                  />
                )}
                <div>
                  <h4 className="font-heading text-sm font-semibold text-charcoal flex items-center gap-1.5">
                    {activeReview.author}
                    {activeReview.verified && (
                      <span className="text-[8px] bg-forest/10 text-forest border border-forest/20 px-1.5 py-0.5 rounded-full font-body font-bold uppercase tracking-wider">
                        Verified Guest
                      </span>
                    )}
                  </h4>
                  <p className="text-[10px] tracking-wider text-charcoal/60 uppercase font-body">
                    {activeReview.location} &bull; {activeReview.date}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center space-x-6 mt-8">
          <button
            onClick={handlePrev}
            className="w-10 h-10 border border-charcoal/20 hover:border-gold hover:text-gold text-charcoal rounded-full flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          {/* Indicator dots */}
          <div className="flex space-x-2">
            {reviewsData.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  index === i ? 'bg-gold w-6' : 'bg-charcoal/20'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 border border-charcoal/20 hover:border-gold hover:text-gold text-charcoal rounded-full flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Next Review"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Write a review button linking to reviews page */}
        <div className="mt-16 text-center">
          <Link
            href="/reviews?write=true"
            className="text-xs uppercase tracking-widest text-charcoal font-semibold border-b border-gold hover:border-charcoal pb-1 transition-all"
          >
            Read All Reviews &bull; Share Your Story
          </Link>
        </div>

      </div>
    </section>
  );
}
