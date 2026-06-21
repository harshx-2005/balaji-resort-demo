'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Phone, Calendar, ChevronDown, Users, Key } from 'lucide-react';
import { WhatsApp } from '@/components/icons';

export default function HeroSection() {
  const router = useRouter();
  
  // Date states for booking widget
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [rooms, setRooms] = useState('1');

  // Particle animation state
  const [particles, setParticles] = useState<{ id: number; left: number; top: number; size: number; delay: number }[]>([]);

  useEffect(() => {
    // Generate ambient floating particles for nature-inspired overlay
    const generated = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 2,
      delay: Math.random() * 5,
    }));
    setParticles(generated);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(
      `/contact?book=true&checkIn=${checkIn}&checkOut=${checkOut}&guests=${guests}&rooms=${rooms}`
    );
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-charcoal text-warm-white py-20">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1600')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/55 to-charcoal/90" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute bg-gold/30 rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [-20, -100, -20],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full flex flex-col items-center justify-center text-center">
        {/* Subtitle tag */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-xs md:text-sm uppercase tracking-[0.4em] text-gold font-body font-semibold mb-6 block"
        >
          Check In As Guests. Leave As Family.
        </motion.span>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl tracking-tight leading-tight font-extralight max-w-4xl mb-6"
        >
          Escape The <span className="italic font-light text-gold">Ordinary.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-subheading text-lg md:text-2xl text-warm-white/80 max-w-2xl font-light leading-relaxed mb-10"
        >
          Experience peaceful mountain living, refreshing pools, warm hospitality, and unforgettable family moments in Mahabaleshwar.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-3xl mb-16"
        >
          <Link
            href="/contact?book=true"
            className="w-full sm:w-56 bg-gold hover:bg-gold/90 text-charcoal font-body text-xs uppercase tracking-wider py-4 rounded-sm font-semibold shadow-xl transition-all duration-300 hover:scale-102 flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Your Stay</span>
          </Link>
          <a
            href="https://wa.me/918976309994"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-56 border border-warm-white/20 hover:border-gold/50 bg-warm-white/5 backdrop-blur-sm text-warm-white font-body text-xs uppercase tracking-wider py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
          >
            <WhatsApp className="w-4 h-4 text-green-400 fill-green-400/20" />
            <span>WhatsApp Us</span>
          </a>
          <a
            href="tel:+918976309994"
            className="w-full sm:w-56 border border-warm-white/20 hover:border-gold/50 bg-warm-white/5 backdrop-blur-sm text-warm-white font-body text-xs uppercase tracking-wider py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>Call Now</span>
          </a>
        </motion.div>

        {/* Glassmorphic Booking Widget */}
        <motion.form
          onSubmit={handleSearch}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-full max-w-5xl glass-panel-dark p-6 rounded-md shadow-2xl border border-warm-white/10 text-left grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
        >
          {/* Check-In */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold/80" />
              Check-In Date
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              required
              className="w-full bg-warm-white/5 border border-warm-white/10 hover:border-gold/30 focus:border-gold rounded-sm p-3 text-sm text-warm-white outline-none transition-colors"
            />
          </div>

          {/* Check-Out */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold/80" />
              Check-Out Date
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              required
              className="w-full bg-warm-white/5 border border-warm-white/10 hover:border-gold/30 focus:border-gold rounded-sm p-3 text-sm text-warm-white outline-none transition-colors"
            />
          </div>

          {/* Guests */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-gold/80" />
              Guests
            </label>
            <div className="relative">
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full bg-warm-white/5 border border-warm-white/10 hover:border-gold/30 focus:border-gold rounded-sm p-3 pr-10 text-sm text-warm-white appearance-none outline-none transition-colors cursor-pointer"
              >
                <option value="1" className="bg-charcoal text-warm-white">1 Guest</option>
                <option value="2" className="bg-charcoal text-warm-white">2 Guests</option>
                <option value="3" className="bg-charcoal text-warm-white">3 Guests</option>
                <option value="4" className="bg-charcoal text-warm-white">4 Guests</option>
                <option value="5" className="bg-charcoal text-warm-white">5+ Guests</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-white/50 pointer-events-none" />
            </div>
          </div>

          {/* Rooms */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5">
              <Key className="w-3.5 h-3.5 text-gold/80" />
              Rooms
            </label>
            <div className="relative">
              <select
                value={rooms}
                onChange={(e) => setRooms(e.target.value)}
                className="w-full bg-warm-white/5 border border-warm-white/10 hover:border-gold/30 focus:border-gold rounded-sm p-3 pr-10 text-sm text-warm-white appearance-none outline-none transition-colors cursor-pointer"
              >
                <option value="1" className="bg-charcoal text-warm-white">1 Room</option>
                <option value="2" className="bg-charcoal text-warm-white">2 Rooms</option>
                <option value="3" className="bg-charcoal text-warm-white">3 Rooms</option>
                <option value="4" className="bg-charcoal text-warm-white">4+ Rooms</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-warm-white/50 pointer-events-none" />
            </div>
          </div>

          {/* CTA */}
          <button
            type="submit"
            className="w-full bg-gold hover:bg-gold/90 text-charcoal font-body text-xs uppercase tracking-widest font-semibold py-3.5 px-4 rounded-sm transition-all duration-300 hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer h-[48px]"
          >
            <span>Check Availability</span>
          </button>
        </motion.form>
      </div>
    </section>
  );
}
