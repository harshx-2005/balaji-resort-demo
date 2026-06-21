'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, ShieldCheck, Heart, Sparkles, Smile } from 'lucide-react';

function CountUp({ to, duration = 1.5, decimals = 0 }: { to: number; duration?: number; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = to;
    const totalMiliseconds = duration * 1000;
    const incrementTime = 30; // updates every 30ms
    const totalSteps = totalMiliseconds / incrementTime;
    const stepValue = (end - start) / totalSteps;

    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const nextCount = start + stepValue * currentStep;
      if (currentStep >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(nextCount);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [to, duration, isInView]);

  return <span ref={ref}>{count.toFixed(decimals)}</span>;
}

export default function TrustSection() {
  return (
    <section className="py-24 bg-forest text-warm-white relative overflow-hidden">
      {/* Background Graphic elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-forest via-[#164134] to-[#0f2e24]" />
      <div className="absolute top-0 bottom-0 left-0 right-0 opacity-15 pointer-events-none" 
        style={{ 
          backgroundImage: "radial-gradient(circle, #C9A857 1px, transparent 1px)", 
          backgroundSize: "24px 24px" 
        }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text/Header Column */}
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="text-[10px] uppercase tracking-[0.35em] text-gold font-body font-semibold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Hospitality
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wide font-light leading-tight">
              A Haven of Trust & <span className="italic font-normal text-gold">Warmth</span>
            </h2>
            <div className="w-12 h-[1px] bg-gold" />
            <p className="font-body text-sm font-light text-warm-white/80 leading-relaxed">
              We understand that family holidays are sacred times. At Balaji Excellency Resort, we are committed to providing a safe, welcoming, inclusive, and high-quality environment where everyone feels valued and cared for.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <span className="bg-warm-white/10 border border-gold/20 text-gold px-3.5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Smile className="w-3.5 h-3.5" /> Family-Friendly
              </span>
              <span className="bg-warm-white/10 border border-gold/20 text-gold px-3.5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> LGBTQ+ Friendly
              </span>
              <span className="bg-warm-white/10 border border-gold/20 text-gold px-3.5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Verified Guests
              </span>
            </div>
          </div>

          {/* Stats Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Stat 1: Google Rating */}
            <div className="bg-warm-white/5 border border-gold/15 p-8 rounded text-center flex flex-col justify-center items-center shadow-xl backdrop-blur-sm group hover:border-gold transition-colors duration-500">
              <div className="flex items-center space-x-0.5 text-gold mb-3">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <div className="text-4xl md:text-5xl font-heading font-light tracking-tight text-gold mb-1">
                <CountUp to={4.6} decimals={1} />
              </div>
              <span className="text-[10px] uppercase tracking-widest text-warm-white/60 font-semibold mb-1">
                Google Stars
              </span>
              <span className="text-xs text-warm-white/80 font-light">
                Out of 5 Rating
              </span>
            </div>

            {/* Stat 2: Verified Reviews */}
            <div className="bg-warm-white/5 border border-gold/15 p-8 rounded text-center flex flex-col justify-center items-center shadow-xl backdrop-blur-sm group hover:border-gold transition-colors duration-500">
              <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold mb-4">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-4xl md:text-5xl font-heading font-light tracking-tight text-gold mb-1">
                <CountUp to={36} />+
              </div>
              <span className="text-[10px] uppercase tracking-widest text-warm-white/60 font-semibold mb-1">
                Google Reviews
              </span>
              <span className="text-xs text-warm-white/80 font-light">
                100% Verified Guests
              </span>
            </div>

            {/* Stat 3: Return Rate / Happy Families */}
            <div className="bg-warm-white/5 border border-gold/15 p-8 rounded text-center flex flex-col justify-center items-center shadow-xl backdrop-blur-sm group hover:border-gold transition-colors duration-500">
              <div className="w-8 h-8 rounded-full bg-gold/15 flex items-center justify-center text-gold mb-4">
                <Heart className="w-4 h-4" />
              </div>
              <div className="text-4xl md:text-5xl font-heading font-light tracking-tight text-gold mb-1">
                <CountUp to={98} />%
              </div>
              <span className="text-[10px] uppercase tracking-widest text-warm-white/60 font-semibold mb-1">
                Guest Delight
              </span>
              <span className="text-xs text-warm-white/80 font-light">
                Check Out As Family
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
