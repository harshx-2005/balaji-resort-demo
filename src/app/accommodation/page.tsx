'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { roomsData } from '@/data/resortData';
import { Bed, Users, Expand, ShieldCheck, CheckCircle2, ChevronDown } from 'lucide-react';

export default function AccommodationPage() {
  const [filter, setFilter] = useState<'all' | 'deluxe' | 'suite' | 'family'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredRooms = filter === 'all' 
    ? roomsData 
    : roomsData.filter(room => room.category === filter);

  const faqs = [
    {
      q: "What are the standard Check-in and Check-out timings?",
      a: "Our standard check-in time is 12:00 PM and check-out is 10:00 AM. Early check-in or late check-out is subject to room availability and may incur a nominal charge."
    },
    {
      q: "Are extra beds available for additional guests?",
      a: "Yes, we can arrange extra mattresses/beds for a fee of ₹1000 per night, including complimentary breakfast. Please specify this requirement in your booking inquiry."
    },
    {
      q: "What is your cancellation policy?",
      a: "Cancellations made 7 days prior to check-in receive a 100% refund. Cancellations between 3 to 7 days receive a 50% refund, while cancellations under 72 hours are non-refundable."
    },
    {
      q: "Is breakfast included in the room rates?",
      a: "Yes! All direct bookings made through our website include a complimentary breakfast buffet consisting of warm homely Maharashtrian dishes, fresh juices, and organic seasonal strawberries."
    }
  ];

  return (
    <div className="bg-warm-white pb-12">
      {/* Editorial Header */}
      <div className="relative bg-charcoal text-warm-white py-24 mb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold font-semibold block">
            Balaji Excellency Spaces
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-light tracking-wide">
            Our Rooms & <span className="italic font-normal text-gold">Suites</span>
          </h1>
          <p className="font-subheading text-base md:text-xl text-warm-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Elegant wooden details, private balconies opening to mountain fog, and amenities designed for complete family relaxation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Interactive Filters */}
        <div className="flex justify-center space-x-2 md:space-x-4 mb-16 border-b border-gold/15 pb-6">
          {(['all', 'deluxe', 'suite', 'family'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                filter === cat 
                  ? 'bg-forest text-warm-white shadow-md' 
                  : 'bg-soft-beige/30 text-charcoal hover:bg-gold/15'
              }`}
            >
              {cat === 'all' ? 'All Spaces' : cat + 's'}
            </button>
          ))}
        </div>

        {/* Room list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <AnimatePresence mode="popLayout">
            {filteredRooms.map((room) => (
              <motion.div
                key={room.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-soft-beige/10 rounded-sm border border-gold/10 overflow-hidden hover:border-gold/30 hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden group">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${room.mainImage}')` }}
                  />
                  <div className="absolute inset-0 bg-black/10" />
                  <div className="absolute top-4 left-4 bg-charcoal/80 text-gold text-[9px] font-bold px-2.5 py-1 tracking-widest uppercase rounded-sm">
                    ₹{room.price} / Night
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-grow flex flex-col justify-between text-left">
                  <div>
                    <h3 className="font-heading text-xl font-light text-charcoal tracking-wide mb-3">
                      {room.name}
                    </h3>
                    <p className="font-body text-xs font-light text-charcoal/70 leading-relaxed line-clamp-3 mb-6">
                      {room.description}
                    </p>

                    {/* Room features list */}
                    <div className="grid grid-cols-3 gap-3 border-t border-b border-gold/10 py-3.5 mb-6 text-charcoal/70">
                      <div className="text-center border-r border-gold/10 last:border-r-0">
                        <Users className="w-4 h-4 mx-auto mb-1 text-gold/80" />
                        <span className="text-[10px] block font-light leading-none">{room.occupancy}</span>
                      </div>
                      <div className="text-center border-r border-gold/10 last:border-r-0">
                        <Bed className="w-4 h-4 mx-auto mb-1 text-gold/80" />
                        <span className="text-[10px] block font-light leading-none">{room.bedding}</span>
                      </div>
                      <div className="text-center">
                        <Expand className="w-4 h-4 mx-auto mb-1 text-gold/80" />
                        <span className="text-[10px] block font-light leading-none">{room.size}</span>
                      </div>
                    </div>

                    {/* Check marks */}
                    <ul className="space-y-2 mb-8">
                      {room.amenities.slice(0, 5).map((am, i) => (
                        <li key={i} className="flex items-center space-x-2 text-xs text-charcoal/80 font-light">
                          <CheckCircle2 className="w-3.5 h-3.5 text-forest" />
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Booking CTA */}
                  <Link
                    href={`/contact?book=true&room=${room.id}`}
                    className="w-full bg-forest hover:bg-forest/90 text-warm-white text-xs uppercase tracking-widest font-semibold py-3.5 rounded-sm shadow-md transition-all duration-300 text-center block"
                  >
                    Inquire Availability
                  </Link>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Accommodation Advantage Bar */}
        <div className="bg-forest text-warm-white p-8 rounded border border-gold/15 mb-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-2">
            <span className="text-gold font-bold uppercase tracking-wider text-xs block">Best Rate Guarantee</span>
            <p className="text-xs text-warm-white/80 font-light leading-relaxed">
              Booking directly on our website or calling us guarantees you get the absolute lowest tariff compared to online travel agencies.
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-gold font-bold uppercase tracking-wider text-xs block">Complimentary Upgrades</span>
            <p className="text-xs text-warm-white/80 font-light leading-relaxed">
              Subject to room availability at check-in, direct website inquiries are prioritized first for complimentary room upgrades.
            </p>
          </div>
          <div className="space-y-2">
            <span className="text-gold font-bold uppercase tracking-wider text-xs block">Personalized Inquiries</span>
            <p className="text-xs text-warm-white/80 font-light leading-relaxed">
              Our direct check-in allows customizing meals, extra mattresses, and travel guides directly on WhatsApp or over phone calls.
            </p>
          </div>
        </div>

        {/* Accommodation FAQs */}
        <div className="max-w-3xl mx-auto mb-20 text-left">
          <div className="text-center mb-12">
            <span className="text-[10px] uppercase tracking-widest text-gold font-semibold block mb-2">Answers to details</span>
            <h2 className="font-heading text-2xl md:text-3xl font-light text-charcoal tracking-wide">
              Accommodation <span className="italic font-normal text-gold">FAQs</span>
            </h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gold/10 bg-soft-beige/5 rounded">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-heading text-base font-medium text-charcoal hover:text-gold transition-colors focus:outline-none"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-gold shrink-0 transition-transform duration-300 ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`} />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-xs text-charcoal/70 font-light font-body leading-relaxed border-t border-gold/5 pt-3">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
