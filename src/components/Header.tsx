'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Accommodation', href: '/accommodation' },
    { name: 'Experiences', href: '/experiences' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'About Resort', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  // The header remains styled from the start to guarantee visibility on all pages.
  const headerBg = scrolled 
    ? 'bg-forest/95 backdrop-blur-md border-b border-gold/15 py-3 shadow-lg' 
    : 'bg-forest/95 backdrop-blur-md border-b border-gold/15 py-4 shadow-md';

  const textColor = 'text-warm-white';

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${headerBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand Name */}
          <Link href="/" className="flex flex-col group cursor-pointer" onClick={() => setMobileMenuOpen(false)}>
            <span className="font-heading text-lg md:text-xl tracking-[0.2em] font-medium text-warm-white transition-all duration-300">
              BALAJI EXCELLENCY
            </span>
            <span className="font-subheading text-[10px] md:text-xs text-gold tracking-[0.3em] uppercase block -mt-1 group-hover:text-warm-white transition-all duration-300">
              Resort &bull; Mahabaleshwar
            </span>
          </Link>

          {/* Desktop Navigation & CTAs Group */}
          <div className="hidden lg:flex items-center gap-x-6 xl:gap-x-8">
            {/* Desktop Navigation */}
            <nav className="flex items-center lg:space-x-4 xl:space-x-6">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`font-body text-[10px] xl:text-xs uppercase tracking-wider xl:tracking-widest transition-all duration-300 hover:text-gold relative py-1 ${
                      isActive ? 'text-gold' : 'text-warm-white/80'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTAs */}
            <div className="flex items-center ml-4 xl:ml-6">
              <Link
                href="/contact?book=true"
                className="bg-gold hover:bg-gold/90 text-charcoal font-body text-[10px] xl:text-xs uppercase tracking-wider xl:tracking-widest px-4 py-2 xl:px-5 xl:py-2.5 rounded-sm shadow-md transition-all duration-300 font-semibold hover:shadow-lg flex items-center space-x-1.5 whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Stay</span>
              </Link>
            </div>
          </div>

          {/* Mobile/Tablet Actions (hidden on lg) */}
          <div className="lg:hidden flex items-center space-x-3">
            {/* Tablet Book Stay CTA */}
            <Link
              href="/contact?book=true"
              className="hidden sm:flex bg-gold hover:bg-gold/90 text-charcoal font-body text-[10px] uppercase tracking-wider px-4 py-2 rounded-sm shadow-md transition-all duration-300 font-semibold hover:shadow-lg items-center space-x-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Stay</span>
            </Link>

            {/* Mobile Book Icon */}
            <Link
              href="/contact?book=true"
              className="sm:hidden bg-gold text-charcoal p-2 rounded-sm"
              aria-label="Book Stay"
            >
              <Calendar className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-warm-white hover:text-gold p-1"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-forest/98 border-t border-gold/15 backdrop-blur-md"
          >
            <div className="px-4 pt-4 pb-6 space-y-4">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block font-body text-sm uppercase tracking-wider py-2 border-b border-warm-white/5 last:border-b-0 ${
                      isActive ? 'text-gold pl-2 font-semibold' : 'text-warm-white/80'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
              <div className="pt-4 flex flex-col space-y-3 sm:hidden">
                <a 
                  href="tel:+918976309994" 
                  className="flex items-center justify-center space-x-2 text-xs uppercase tracking-widest text-warm-white py-3 border border-warm-white/20 rounded-sm"
                >
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>Call Us</span>
                </a>
                <Link
                  href="/contact?book=true"
                  onClick={() => setMobileMenuOpen(false)}
                  className="bg-gold text-charcoal font-body text-xs uppercase tracking-widest text-center py-3 rounded-sm font-semibold flex items-center justify-center space-x-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Your Stay</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
