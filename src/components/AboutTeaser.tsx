'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Compass, Heart } from 'lucide-react';

export default function AboutTeaser() {
  return (
    <section className="py-24 bg-warm-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Content Column */}
          <div className="lg:col-span-6 text-left space-y-6">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-body font-semibold block">
              Our Philosophy
            </span>
            <h2 className="font-heading text-4xl md:text-5xl tracking-wide font-light text-charcoal leading-tight">
              More Than A Stay.<br />
              <span className="italic font-normal text-gold">A Place To Belong.</span>
            </h2>
            <div className="w-12 h-[1px] bg-gold" />
            
            <p className="font-subheading text-lg text-charcoal/80 font-light leading-relaxed">
              At Balaji Excellency Resort, our doors open to the peaceful heights of Mahabaleshwar, but our heart belongs to hospitality.
            </p>
            
            <p className="font-body text-sm font-light text-charcoal/70 leading-relaxed">
              Built on core family values, we believe that luxury is not just defined by fine bedding and pristine pools, but by the warmth of a smile and the attention to your family\'s comfort. From fresh strawberry sessions to customized regional dinners, we design every detail so you can disconnect from the digital noise and reconnect with what matters.
            </p>

            {/* Core Values Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-gold/15">
              <div className="flex flex-col">
                <span className="text-gold mb-1.5"><Heart className="w-5 h-5" /></span>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-charcoal mb-1">Family Heart</h4>
                <p className="text-[11px] text-charcoal/60 font-light leading-relaxed">Operated with genuine care and personal attention.</p>
              </div>
              <div className="flex flex-col">
                <span className="text-gold mb-1.5"><Compass className="w-5 h-5" /></span>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-charcoal mb-1">Nature Sourced</h4>
                <p className="text-[11px] text-charcoal/60 font-light leading-relaxed">Surrounded by Mahabaleshwar forest and valleys.</p>
              </div>
              <div className="flex flex-col">
                <span className="text-gold mb-1.5"><Award className="w-5 h-5" /></span>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-charcoal mb-1">Local Spices</h4>
                <p className="text-[11px] text-charcoal/60 font-light leading-relaxed">Fresh, organic ingredients prepared locally.</p>
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/about"
                className="bg-forest hover:bg-forest/90 text-warm-white font-body text-xs uppercase tracking-widest font-semibold px-8 py-4 rounded-sm shadow-md transition-all duration-300 inline-flex items-center space-x-2"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Layered Images Column */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end items-center h-[520px] md:h-[580px] w-full">
            {/* Primary Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="absolute left-8 lg:left-16 top-8 w-2/3 h-4/5 rounded overflow-hidden shadow-2xl border border-gold/10 z-10"
            >
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-[2000ms] hover:scale-103" 
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800')" }}
              />
            </motion.div>

            {/* Overlapping Landscape Card */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 30 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute right-4 bottom-12 w-3/5 h-1/2 rounded overflow-hidden shadow-2xl border border-gold/20 z-20"
            >
              <div 
                className="w-full h-full bg-cover bg-center" 
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600')" }}
              />
            </motion.div>

            {/* Golden frame outline behind */}
            <div className="absolute top-16 left-12 lg:left-24 w-2/3 h-4/5 border border-gold/30 rounded -z-10 pointer-events-none translate-x-4 translate-y-4" />
          </div>

        </div>
      </div>
    </section>
  );
}
