'use client';

import { useState, useEffect } from 'react';
import { Phone, ArrowUp } from 'lucide-react';
import { WhatsApp } from '@/components/icons';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const whatsappLink = "https://wa.me/918976309994?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20stay%20at%20Balaji%20Excellency%20Resort.";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
      {/* WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group relative"
        aria-label="WhatsApp Enquiries"
      >
        <WhatsApp className="w-5.5 h-5.5 text-white" />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-charcoal text-warm-white text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gold/15">
          WhatsApp Us
        </span>
      </a>

      {/* Call Button */}
      <a
        href="tel:+918976309994"
        className="w-12 h-12 bg-gold text-charcoal rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 group relative"
        aria-label="Call Now"
      >
        <Phone className="w-5 h-5 fill-charcoal" />
        <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-charcoal text-warm-white text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gold/15">
          Call Now
        </span>
      </a>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            className="w-12 h-12 bg-forest text-warm-white border border-gold/20 rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:border-gold hover:text-gold transition-all duration-300 group relative"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-5 h-5" />
            <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-charcoal text-warm-white text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-sm shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap border border-gold/15">
              Scroll to Top
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
