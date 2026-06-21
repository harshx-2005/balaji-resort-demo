'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { roomsData } from '@/data/resortData';
import { Bed, Users, Expand, Eye, Check } from 'lucide-react';

export default function RoomsShowcase() {
  // Store active image indexes for each room card to allow interactive thumbnail switches
  const [activeImageIndexes, setActiveImageIndexes] = useState<Record<string, number>>({
    'deluxe-valley-view': 0,
    'executive-poolside-suite': 0,
    'royal-family-suite': 0,
  });

  const handleImageSwitch = (roomId: string, index: number) => {
    setActiveImageIndexes((prev) => ({
      ...prev,
      [roomId]: index,
    }));
  };

  return (
    <section className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-body font-semibold block mb-3">
              Luxury Accommodation
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wide font-light text-charcoal mb-4">
              Settle Into <span className="italic font-normal text-gold">Elegance</span>
            </h2>
            <div className="w-12 h-[1px] bg-gold mb-4" />
            <p className="font-subheading text-base md:text-lg text-charcoal/70 font-light max-w-xl">
              Each room is designed as a sanctuary of warmth, combining private valley-view balconies, modern luxuries, and family comforts.
            </p>
          </div>
          <Link
            href="/accommodation"
            className="text-xs uppercase tracking-widest text-charcoal border-b border-gold hover:border-charcoal pb-1 transition-all font-semibold shrink-0"
          >
            View All Rooms &bull; Rates
          </Link>
        </div>

        {/* Room List Container */}
        <div className="space-y-16">
          {roomsData.map((room, index) => {
            const isEven = index % 2 === 0;
            const activeImgIdx = activeImageIndexes[room.id] || 0;
            const currentImg = room.gallery[activeImgIdx] || room.mainImage;

            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-gold/10 p-6 md:p-8 rounded bg-soft-beige/10 hover:border-gold/30 hover:shadow-xl transition-all duration-500`}
              >
                {/* Image Gallery Column */}
                <div className={`col-span-1 lg:col-span-7 flex flex-col space-y-3 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="relative h-[320px] md:h-[420px] rounded overflow-hidden shadow-md group">
                    <motion.div
                      key={currentImg}
                      initial={{ opacity: 0.8, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url('${currentImg}')` }}
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300" />
                    
                    {/* View overlay */}
                    <div className="absolute bottom-4 left-4 bg-charcoal/80 text-gold px-3.5 py-1.5 rounded-sm text-[10px] tracking-wider uppercase font-semibold flex items-center space-x-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{room.view}</span>
                    </div>
                  </div>

                  {/* Thumbnail Switchers */}
                  <div className="flex space-x-3 justify-center lg:justify-start">
                    {room.gallery.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleImageSwitch(room.id, idx)}
                        className={`w-20 h-14 rounded overflow-hidden border-2 transition-all duration-300 ${
                          activeImgIdx === idx ? 'border-gold scale-102 shadow-md' : 'border-transparent hover:border-gold/40'
                        }`}
                        aria-label={`View room image ${idx + 1}`}
                      >
                        <div 
                          className="w-full h-full bg-cover bg-center" 
                          style={{ backgroundImage: `url('${img}')` }}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Info Text Column */}
                <div className={`col-span-1 lg:col-span-5 flex flex-col justify-center text-left ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <span className="text-[10px] uppercase tracking-widest text-gold font-semibold block mb-2">
                    Premium Rates from ₹{room.price} / Night
                  </span>
                  <h3 className="font-heading text-2xl md:text-3xl font-light text-charcoal tracking-wide mb-4">
                    {room.name}
                  </h3>
                  <p className="font-body text-sm font-light text-charcoal/75 leading-relaxed mb-6">
                    {room.description}
                  </p>

                  {/* Room Specs */}
                  <div className="grid grid-cols-3 gap-4 border-t border-b border-gold/15 py-4 mb-6 text-charcoal/70">
                    <div className="flex flex-col items-start">
                      <span className="text-[9px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1 mb-1">
                        <Users className="w-3 h-3" /> Occupancy
                      </span>
                      <span className="text-xs font-medium">{room.occupancy}</span>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-[9px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1 mb-1">
                        <Bed className="w-3 h-3" /> Bedding
                      </span>
                      <span className="text-xs font-medium">{room.bedding}</span>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-[9px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1 mb-1">
                        <Expand className="w-3 h-3" /> Size
                      </span>
                      <span className="text-xs font-medium">{room.size}</span>
                    </div>
                  </div>

                  {/* Amenities Highlights (First 4) */}
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-8">
                    {room.amenities.slice(0, 4).map((amenity, i) => (
                      <span key={i} className="text-xs font-light text-charcoal/80 flex items-center gap-2">
                        <span className="w-3.5 h-3.5 rounded-full bg-forest/10 flex items-center justify-center text-forest">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        {amenity}
                      </span>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/contact?book=true&room=${room.id}`}
                      className="bg-forest hover:bg-forest/90 text-warm-white font-body text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded-sm shadow-md transition-all duration-300 flex-grow text-center"
                    >
                      Book This Room
                    </Link>
                    <Link
                      href="/accommodation"
                      className="border border-charcoal/20 hover:border-gold hover:text-gold text-charcoal font-body text-xs uppercase tracking-widest px-6 py-3.5 rounded-sm transition-all duration-300 text-center"
                    >
                      View details
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
