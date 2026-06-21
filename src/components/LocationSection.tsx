'use client';

import { MapPin, Clock, Navigation, Compass } from 'lucide-react';

export default function LocationSection() {
  const attractions = [
    { name: 'Venna Lake', time: '10 Mins', dist: '4.5 km', desc: 'Boating, horseback riding, and street food stalls.' },
    { name: 'Mahabaleshwar Market', time: '12 Mins', dist: '5.2 km', desc: 'Local shops, leather goods, spices, and fresh syrups.' },
    { name: 'Lingmala Waterfall', time: '15 Mins', dist: '7.8 km', desc: 'Spectacular water drops and forest walking paths.' },
    { name: 'Mapro Garden', time: '20 Mins', dist: '11.5 km', desc: 'Famous strawberry cream, gardens, and fruit products.' },
    { name: 'Wilson Point (Sunrise)', time: '18 Mins', dist: '7.0 km', desc: 'The highest point in Mahabaleshwar, ideal for sunrise.' },
    { name: 'Arthur Seat Point', time: '35 Mins', dist: '14.0 km', desc: 'Breath-taking cliff-edge views over Savitri River.' },
  ];

  return (
    <section className="py-24 bg-soft-beige/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-body font-semibold flex items-center justify-center gap-1.5 mb-3">
            <Compass className="w-3.5 h-3.5" />
            Strategic Location
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wide font-light text-charcoal mb-4">
            At the Heart of <span className="italic font-normal text-gold">Mahabaleshwar</span>
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mb-4" />
          <p className="font-subheading text-base md:text-lg text-charcoal/70 font-light max-w-xl mx-auto">
            Situated on Navali Machutar Road, Balaji Excellency combines complete mountain seclusion with easy access to all iconic sights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Attractions Guide */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between">
            <div>
              <div className="flex items-start space-x-3 mb-6 bg-warm-white p-4 rounded border border-gold/15 shadow-sm">
                <MapPin className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-heading text-sm font-semibold text-charcoal mb-1">Our Coordinates</h4>
                  <p className="font-body text-xs text-charcoal/70 leading-relaxed">
                    SH 58 Navali, Machutar Road, Navali, Mahabaleshwar, Satara, Maharashtra 412806
                  </p>
                </div>
              </div>

              <h3 className="font-heading text-xl text-charcoal font-medium tracking-wide mb-6">
                Nearby Attractions & Travel Times
              </h3>

              <div className="space-y-4">
                {attractions.map((att, i) => (
                  <div key={i} className="flex items-start justify-between border-b border-gold/10 pb-3 last:border-0">
                    <div className="pr-4">
                      <h4 className="font-body text-xs font-semibold text-charcoal">{att.name}</h4>
                      <p className="font-body text-[11px] text-charcoal/50 font-light mt-0.5">{att.desc}</p>
                    </div>
                    <div className="flex flex-col items-end shrink-0 text-right">
                      <span className="bg-forest/10 text-forest text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 font-body">
                        <Clock className="w-2.5 h-2.5" /> {att.time}
                      </span>
                      <span className="text-[10px] text-gold font-body tracking-wider mt-1">{att.dist}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 bg-gold/5 border border-gold/15 p-4 rounded-sm">
              <span className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1 mb-1">
                <Navigation className="w-3.5 h-3.5" /> Easy Access Notice
              </span>
              <p className="text-xs text-charcoal/60 leading-relaxed font-light">
                Private cabs and tourist vehicles are easily available directly at our reception for sightseeing and market tours. Free on-site parking is provided.
              </p>
            </div>
          </div>

          {/* Map Embed Panel */}
          <div className="lg:col-span-7 h-[450px] lg:h-auto min-h-[400px] relative rounded overflow-hidden shadow-2xl border border-gold/15 bg-warm-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.691719545464!2d73.70732607587895!3d17.89874028307223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc26f50b6ab1b95%3A0xf1dcdc50d0b946e7!2sBalaji%20Excellency%20Resort!5e0!3m2!1sen!2sin!4v1718976000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Location of Balaji Excellency Resort"
              className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
