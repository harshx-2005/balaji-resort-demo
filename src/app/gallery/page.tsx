'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData } from '@/data/resortData';
import { X, ChevronLeft, ChevronRight, Eye, Grid, Maximize2 } from 'lucide-react';

export default function GalleryPage() {
  const [category, setCategory] = useState<'all' | 'rooms' | 'pool' | 'reception' | 'games' | 'dining' | 'property' | 'views'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = category === 'all'
    ? galleryData
    : galleryData.filter(item => item.category === category);

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev! - 1));
  }, [lightboxIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev! + 1));
  }, [lightboxIndex, filteredItems.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handlePrev, handleNext]);

  const categoriesList = [
    { value: 'all', label: 'All Photos' },
    { value: 'rooms', label: 'Rooms & Suites' },
    { value: 'pool', label: 'Swimming Pool' },
    { value: 'reception', label: 'Lobby & Reception' },
    { value: 'games', label: 'Gaming Zone' },
    { value: 'dining', label: 'Homely Food' },
    { value: 'views', label: 'Mountain Views' },
  ];

  return (
    <div className="bg-warm-white pb-12">
      {/* Header */}
      <div className="relative bg-charcoal text-warm-white py-24 mb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold font-semibold block">
            Visual Storyboard
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-light tracking-wide">
            Resort <span className="italic font-normal text-gold">Gallery</span>
          </h1>
          <p className="font-subheading text-base md:text-xl text-warm-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Take a visual tour of our private spaces, refreshing pools, smiling guests, and the mist sweeping across the Mahabaleshwar hills.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-16 border-b border-gold/15 pb-8">
          {categoriesList.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setCategory(cat.value as any);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                category === cat.value
                  ? 'bg-forest text-warm-white shadow-md'
                  : 'bg-soft-beige/40 text-charcoal hover:bg-gold/20'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 mb-24">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="break-inside-avoid relative rounded overflow-hidden shadow-md border border-gold/5 bg-soft-beige/10 group cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-750 group-hover:scale-105"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-charcoal/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center text-warm-white">
                <span className="text-[9px] uppercase tracking-widest text-gold font-semibold mb-2 block">
                  {item.category}
                </span>
                <h3 className="font-heading text-lg font-light tracking-wide mb-4">
                  {item.title}
                </h3>
                <div className="w-10 h-10 rounded-full bg-gold text-charcoal flex items-center justify-center shadow-lg">
                  <Eye className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-[9999] bg-black/95 flex flex-col justify-between p-4 md:p-8">
            {/* Backdrop click */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setLightboxIndex(null)} />

            {/* Header info */}
            <div className="relative flex items-center justify-between text-warm-white z-10 py-2 border-b border-warm-white/10">
              <div className="text-left">
                <span className="text-[9px] uppercase tracking-widest text-gold font-semibold">
                  Photo {lightboxIndex + 1} of {filteredItems.length} &bull; {filteredItems[lightboxIndex].category}
                </span>
                <h4 className="font-heading text-sm md:text-base font-light">
                  {filteredItems[lightboxIndex].title}
                </h4>
              </div>
              <button
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 rounded-full bg-warm-white/10 hover:bg-warm-white/20 text-warm-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Central Panel (Prev, Image, Next) */}
            <div className="relative flex items-center justify-between flex-grow py-8 max-w-6xl mx-auto w-full">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full bg-warm-white/10 hover:bg-warm-white/20 text-warm-white flex items-center justify-center transition-colors shrink-0 z-10 cursor-pointer"
                aria-label="Previous Photo"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              {/* Image Frame */}
              <div className="relative max-h-[70vh] max-w-full flex items-center justify-center p-2">
                <img
                  src={filteredItems[lightboxIndex].image}
                  alt={filteredItems[lightboxIndex].title}
                  className="max-h-[70vh] max-w-full rounded shadow-2xl object-contain"
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full bg-warm-white/10 hover:bg-warm-white/20 text-warm-white flex items-center justify-center transition-colors shrink-0 z-10 cursor-pointer"
                aria-label="Next Photo"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Footer tips */}
            <div className="relative text-center text-warm-white/40 text-[10px] tracking-widest uppercase z-10 border-t border-warm-white/10 py-3">
              Use Left/Right arrow keys &bull; Escape to close
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
