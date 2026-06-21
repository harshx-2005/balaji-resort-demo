'use client';

import { motion } from 'framer-motion';
import { experiencesData } from '@/data/resortData';
import { Waves, Compass, Coffee, Smile, Users, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ExperiencesPage() {
  const iconMap: Record<string, any> = {
    'swimming-pool': Waves,
    'mountain-morning': Compass,
    'homely-food': Coffee,
    'gaming-zone': Smile,
  };

  // Additional resort experiences not listed in home teaser to enrich subpage
  const extraExperiences = [
    {
      id: 'family-gatherings',
      title: 'Family Gatherings & Events',
      subtitle: 'Where Generations Connect',
      description: 'Host unforgettable private family reunions, milestones, or weekend gatherings in our tailored lawns and indoor meeting spaces.',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800',
      icon: Users,
      highlight: 'Lawn spaces accommodate up to 40 guests for cozy get-togethers.'
    },
    {
      id: 'relaxation-spaces',
      title: 'Relaxation & Reading Lounges',
      subtitle: 'Peace in the Mist',
      description: 'Find quiet corners in our library lounge, outdoor swing decks, or landscaped garden seating to read, meditate, or write.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800',
      icon: Heart,
      highlight: 'Hammocks and reading nooks with mountain fog sweeps.'
    }
  ];

  return (
    <div className="bg-warm-white pb-12">
      {/* Immersive Header */}
      <div className="relative bg-charcoal text-warm-white py-24 mb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-35" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1200')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold font-semibold block">
            Resort Activities & Memories
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-light tracking-wide">
            Curated <span className="italic font-normal text-gold">Experiences</span>
          </h1>
          <p className="font-subheading text-base md:text-xl text-warm-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            From misty sunrise walks to table tennis challenges and hot homely dinners, create lasting memories with the people who matter.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Experiences List */}
        <div className="space-y-24 mb-24">
          {experiencesData.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            const Icon = iconMap[exp.id] || Waves;

            return (
              <div 
                key={exp.id} 
                id={exp.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-mt-24"
              >
                {/* Visual grid panel */}
                <div className={`col-span-1 lg:col-span-6 relative h-[350px] md:h-[450px] rounded overflow-hidden shadow-xl group ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}>
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: `url('${exp.image}')` }}
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-all duration-300" />
                  
                  {/* Gallery thumbnails inside */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                    {exp.gallery.map((img, i) => (
                      <div 
                        key={i} 
                        className="w-16 h-12 rounded border border-warm-white/30 overflow-hidden shadow-sm bg-charcoal/50 shrink-0"
                      >
                        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${img}')` }} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content Panel */}
                <div className={`col-span-1 lg:col-span-6 text-left space-y-6 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}>
                  <span className="text-gold uppercase tracking-widest text-[10px] font-semibold flex items-center gap-1.5">
                    <Icon className="w-4 h-4 text-gold shrink-0" />
                    {exp.subtitle}
                  </span>
                  <h2 className="font-heading text-3xl font-light text-charcoal tracking-wide">
                    {exp.title}
                  </h2>
                  <div className="w-12 h-[1px] bg-gold" />
                  <p className="font-body text-sm font-light text-charcoal/70 leading-relaxed">
                    {exp.longDescription}
                  </p>

                  <div className="bg-soft-beige/30 p-4 border-l-2 border-forest text-xs font-body text-charcoal/70 rounded-r-sm">
                    <strong>Exclusive Benefit:</strong> {exp.highlight}
                  </div>

                  <Link
                    href="/contact?book=true"
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-semibold text-forest hover:text-gold transition-colors group"
                  >
                    <span>Book Your Stay Experience</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Separator gold grid */}
        <div className="w-full h-[1px] bg-gold/15 mb-24" />

        {/* Additional Experiences Section */}
        <div className="mb-20 text-left">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-widest text-gold font-semibold block mb-2">More To Discover</span>
            <h2 className="font-heading text-2xl md:text-3xl font-light text-charcoal tracking-wide">
              Quiet &bull; Leisure &bull; Connection
            </h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {extraExperiences.map((exp) => {
              const Icon = exp.icon;
              return (
                <div key={exp.id} className="space-y-6 border border-gold/10 p-6 rounded bg-soft-beige/10 hover:border-gold/30 hover:shadow-lg transition-all duration-300">
                  <div className="relative h-64 rounded overflow-hidden shadow-md">
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${exp.image}')` }} />
                    <div className="absolute inset-0 bg-black/15" />
                  </div>
                  <div className="space-y-3">
                    <span className="text-gold font-semibold uppercase tracking-widest text-[9px] flex items-center gap-1.5">
                      <Icon className="w-4 h-4 text-gold" />
                      {exp.subtitle}
                    </span>
                    <h3 className="font-heading text-xl font-light text-charcoal tracking-wide">
                      {exp.title}
                    </h3>
                    <p className="font-body text-xs font-light text-charcoal/70 leading-relaxed">
                      {exp.description}
                    </p>
                    <p className="text-[11px] font-body text-forest font-semibold italic">
                      &bull; {exp.highlight}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
