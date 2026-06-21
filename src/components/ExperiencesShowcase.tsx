'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { experiencesData } from '@/data/resortData';
import { ArrowRight, Waves, Compass, Coffee, Smile } from 'lucide-react';

export default function ExperiencesShowcase() {
  const iconMap: Record<string, any> = {
    'swimming-pool': Waves,
    'mountain-morning': Compass,
    'homely-food': Coffee,
    'gaming-zone': Smile,
  };

  return (
    <section className="py-24 bg-soft-beige/25 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-body font-semibold block mb-3">
            Immersive Experiences
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wide font-light text-charcoal mb-4">
            A Place to <span className="italic font-normal text-gold">Create Memories</span>
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mb-6" />
          <p className="font-subheading text-base md:text-lg text-charcoal/70 font-light leading-relaxed">
            Discover a collection of curated moments designed to refresh your body, soothe your mind, and bring your family closer together.
          </p>
        </div>

        {/* Alternate Layout Grid */}
        <div className="space-y-24">
          {experiencesData.map((exp, index) => {
            const isEven = index % 2 === 0;
            const IconComponent = iconMap[exp.id] || Waves;

            return (
              <div 
                key={exp.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Image Column */}
                <div 
                  className={`col-span-1 lg:col-span-6 relative h-[300px] md:h-[400px] rounded overflow-hidden shadow-lg group ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {/* Zoom background on hover */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: `url('${exp.image}')` }}
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-all duration-300" />
                  
                  {/* Subtle float indicator */}
                  <div className="absolute top-4 right-4 bg-warm-white/90 backdrop-blur-sm text-charcoal p-3 rounded-full flex items-center justify-center shadow-md">
                    <IconComponent className="w-5 h-5 text-forest" />
                  </div>
                </div>

                {/* Content Column */}
                <div 
                  className={`col-span-1 lg:col-span-6 text-left flex flex-col justify-center ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {exp.subtitle}
                  </span>
                  <h3 className="font-heading text-2xl md:text-3xl font-light text-charcoal tracking-wide mb-4">
                    {exp.title}
                  </h3>
                  <p className="font-body text-sm font-light text-charcoal/75 leading-relaxed mb-6">
                    {exp.longDescription}
                  </p>

                  {/* Highlights tag */}
                  <div className="bg-forest/5 border-l-2 border-gold p-4 rounded-r-sm mb-8 text-xs text-charcoal/80 font-light font-body">
                    <strong>Highlight:</strong> {exp.highlight}
                  </div>

                  {/* CTA link */}
                  <div>
                    <Link
                      href={`/experiences#${exp.id}`}
                      className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-forest hover:text-gold transition-colors group"
                    >
                      <span>Explore Experience</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
