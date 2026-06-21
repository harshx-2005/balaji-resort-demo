'use client';

import { motion } from 'framer-motion';
import { Heart, Compass, ShieldCheck, Quote, Trees } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const coreValues = [
    {
      icon: Heart,
      title: "Warm Family Core",
      desc: "We operate on the belief that a hotel is not a mere building, but an extension of our home. We listen, adapt, and serve with genuine heart."
    },
    {
      icon: Trees,
      title: "Nature Integration",
      desc: "From architectural lines that respect the surrounding forests to sunrise view terraces, we believe nature is the ultimate healer."
    },
    {
      icon: ShieldCheck,
      title: "Sincere Standards",
      desc: "Premium bedding, temperature-controlled pool cleanliness, and fresh organic local ingredients are details we check daily with absolute rigor."
    }
  ];

  return (
    <div className="bg-warm-white pb-12">
      {/* Immersive Header */}
      <div className="relative bg-charcoal text-warm-white py-24 mb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold font-semibold block">
            Our Philosophy
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-light tracking-wide">
            A Place To <span className="italic font-normal text-gold">Belong</span>
          </h1>
          <p className="font-subheading text-base md:text-xl text-warm-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Discover the values, story, and family dedication behind Balaji Excellency Resort, Mahabaleshwar.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Section 1: The Heart of Hospitality */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-24 text-left">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-gold font-body text-xs uppercase tracking-widest block font-semibold">
              The Origin Story
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-light text-charcoal leading-tight">
              A Family Retreat Turned <br />
              <span className="italic font-normal text-gold">Mountain Haven</span>
            </h2>
            <div className="w-12 h-[1px] bg-gold" />
            
            <p className="font-body text-sm font-light text-charcoal/70 leading-relaxed">
              Balaji Excellency Resort began with a simple vision: to create a private sanctuary in Mahabaleshwar where our family could escape the fast-paced cities, gather together under the mist-swept valleys, and share hot home-cooked meals.
            </p>
            
            <p className="font-body text-sm font-light text-charcoal/70 leading-relaxed">
              As friends and extended relatives visited, they fell in love with the crisp morning air, the spectacular sunset viewpoints, and the distinct warmth of checking into a place that felt entirely theirs. It was then we realized: this feeling of complete safety, connection, and renewal was something we wanted to share with families across India.
            </p>

            <p className="font-body text-sm font-light text-charcoal/70 leading-relaxed font-semibold italic">
              &ldquo;Check In As Guests. Leave As Family.&rdquo; is not a marketing tagline for us. It is the filter through which we choose our staff, prepare our menus, and polish our spaces every single morning.
            </p>
          </div>

          {/* Styled Image Frame */}
          <div className="lg:col-span-6 relative h-[400px] md:h-[500px] w-full rounded overflow-hidden shadow-2xl border border-gold/15">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=800')" }}
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>
        </div>

        {/* Large Quote Block */}
        <div className="bg-soft-beige/25 rounded border border-gold/15 p-10 md:p-16 text-center max-w-4xl mx-auto mb-24 relative overflow-hidden">
          <Quote className="w-16 h-16 text-gold/10 mx-auto mb-6 rotate-180" />
          <p className="font-heading text-xl md:text-3xl font-light text-charcoal/80 leading-relaxed italic mb-8">
            &ldquo;There is a unique magic to Mahabaleshwar—the way the sun breaks through the valley fog, the scent of wet eucalyptus leaves, the fresh strawberries. We built this resort to frame that beauty, making it a peaceful playground for families to connect.&rdquo;
          </p>
          <span className="text-[10px] uppercase tracking-widest text-gold font-body font-semibold block">
            The Balaji Excellency Founders
          </span>
        </div>

        {/* Story Section 2: Core Values Grid */}
        <div className="mb-24 text-left">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] uppercase tracking-widest text-gold font-semibold block mb-2">Our Pillars</span>
            <h2 className="font-heading text-3xl font-light text-charcoal tracking-wide">
              The Values That <span className="italic font-normal text-gold">Guide Us</span>
            </h2>
            <div className="w-12 h-[1px] bg-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((val, i) => {
              const Icon = val.icon;
              return (
                <div 
                  key={i} 
                  className="bg-soft-beige/10 p-8 rounded border border-gold/10 hover:border-gold/30 hover:shadow-lg transition-all duration-300 space-y-4"
                >
                  <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest">
                    <Icon className="w-5 h-5 text-forest" />
                  </div>
                  <h3 className="font-heading text-lg font-medium text-charcoal">
                    {val.title}
                  </h3>
                  <p className="font-body text-xs font-light text-charcoal/70 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to action bar */}
        <div className="bg-forest text-warm-white p-12 rounded border border-gold/15 text-center space-y-6 mb-16">
          <h3 className="font-heading text-2xl md:text-3xl font-light tracking-wide max-w-xl mx-auto">
            Ready to experience warm, nature-focused hospitality?
          </h3>
          <p className="font-subheading text-sm text-warm-white/70 max-w-md mx-auto leading-relaxed">
            Reserve your family room or suite directly to lock in complimentary breakfast and valley sunrise privileges.
          </p>
          <div className="pt-2">
            <Link
              href="/contact?book=true"
              className="bg-gold hover:bg-gold/90 text-charcoal font-body text-xs uppercase tracking-widest font-semibold px-8 py-4 rounded-sm transition-all duration-300 inline-block shadow-md"
            >
              Reserve Your Stay
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
