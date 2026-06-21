'use client';

import Link from 'next/link';
import { Phone, MapPin, Mail, ArrowRight, Heart } from 'lucide-react';
import { Instagram } from '@/components/icons';
import React, { useState } from 'react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-charcoal text-warm-white border-t border-gold/10 pt-16 pb-8 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Presentation */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="font-heading text-xl md:text-2xl tracking-[0.25em] font-medium text-warm-white">
                BALAJI EXCELLENCY
              </span>
              <span className="font-subheading text-xs text-gold tracking-[0.3em] uppercase block -mt-1">
                Resort &bull; Mahabaleshwar
              </span>
            </Link>
            <p className="text-sm text-warm-white/70 font-light leading-relaxed max-w-sm">
              Experience the breath of crisp mountain air, refreshing pool dips, homely local delicacies, and warm family hospitality. Escape the ordinary and make memories to belong.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a 
                href="https://www.instagram.com/balajiexcellencyresort" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 rounded-full border border-warm-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="tel:+918976309994" 
                className="w-9 h-9 rounded-full border border-warm-white/20 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300"
                aria-label="Phone Call"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-lg text-gold tracking-wider mb-6">Quick Explorer</h3>
            <ul className="space-y-3.5 text-sm font-light">
              <li>
                <Link href="/" className="text-warm-white/75 hover:text-gold hover:pl-2 transition-all duration-300">Home Page</Link>
              </li>
              <li>
                <Link href="/accommodation" className="text-warm-white/75 hover:text-gold hover:pl-2 transition-all duration-300">Accommodations</Link>
              </li>
              <li>
                <Link href="/experiences" className="text-warm-white/75 hover:text-gold hover:pl-2 transition-all duration-300">Resort Experiences</Link>
              </li>
              <li>
                <Link href="/gallery" className="text-warm-white/75 hover:text-gold hover:pl-2 transition-all duration-300">Image Gallery</Link>
              </li>
              <li>
                <Link href="/reviews" className="text-warm-white/75 hover:text-gold hover:pl-2 transition-all duration-300">Guest Reviews</Link>
              </li>
              <li>
                <Link href="/about" className="text-warm-white/75 hover:text-gold hover:pl-2 transition-all duration-300">About Resort</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading text-lg text-gold tracking-wider mb-6">Contact & Details</h3>
            <ul className="space-y-4 text-sm font-light text-warm-white/75">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  SH 58 Navali, Machutar Road,<br />
                  Navali, Mahabaleshwar,<br />
                  Maharashtra 412806
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <div>
                  <a href="tel:+918976309994" className="hover:text-gold transition-colors block">+91 8976309994</a>
                  <a href="tel:+918097309994" className="hover:text-gold transition-colors block">+91 8097309994</a>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href="mailto:info@balajiexcellency.com" className="hover:text-gold transition-colors">info@balajiexcellency.com</a>
              </li>
              <li className="pt-2 text-xs font-medium text-gold/80 uppercase tracking-widest">
                Check-In: 12:00 PM | Check-Out: 10:00 AM
              </li>
            </ul>
          </div>

          {/* Newsletter / Direct Booking */}
          <div>
            <h3 className="font-heading text-lg text-gold tracking-wider mb-6">Newsletter</h3>
            <p className="text-sm font-light text-warm-white/70 mb-4 leading-relaxed">
              Subscribe to receive exclusive offers, local Mahabaleshwar travel guides, and resort packages.
            </p>
            {newsletterSubscribed ? (
              <div className="bg-forest/30 border border-gold/30 rounded px-4 py-3 text-sm text-gold/90 font-light">
                Thank you! You have successfully subscribed to our luxury travel updates.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex relative">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-warm-white/5 border border-warm-white/10 rounded-sm py-3 pl-4 pr-12 text-sm text-warm-white placeholder-warm-white/40 focus:outline-none focus:border-gold transition-all"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 h-full px-4 flex items-center justify-center text-gold hover:text-warm-white transition-colors"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
            <div className="mt-6 border border-gold/15 bg-gold/5 p-4 rounded-sm">
              <span className="text-xs uppercase text-gold tracking-widest font-semibold block mb-1">Direct Booking Advantage</span>
              <p className="text-xs text-warm-white/60 font-light leading-relaxed">
                Enjoy complimentary breakfast, flexible cancellations, and early check-in (subject to availability) by booking direct.
              </p>
            </div>
          </div>
        </div>

        {/* Footer Base */}
        <div className="border-t border-warm-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-warm-white/50 font-light">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Balaji Excellency Resort. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
            <span className="flex items-center">
              Made with <Heart className="w-3 h-3 text-red-500 mx-1 fill-red-500 animate-pulse" /> for families
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
