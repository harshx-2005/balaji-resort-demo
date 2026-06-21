'use client';

import { motion } from 'framer-motion';
import { Mountain, Waves, Coffee, Wifi, Dices, Users, Car, Wind, Accessibility } from 'lucide-react';

export default function WhyUs() {
  const features = [
    {
      icon: Mountain,
      title: "Scenic Mountain Views",
      desc: "Spectacular misty valley vistas of Mahabaleshwar right from your private room balcony.",
    },
    {
      icon: Waves,
      title: "Swimming Pool",
      desc: "Plunge into our temperature-controlled crystal clear pool surrounded by green hill horizons.",
    },
    {
      icon: Coffee,
      title: "Free Breakfast",
      desc: "Start your morning with regional Maharashtrian delicacies and farm-fresh strawberries.",
    },
    {
      icon: Wifi,
      title: "Free High-Speed WiFi",
      desc: "Seamless connectivity throughout the resort to share memories or attend details on the go.",
    },
    {
      icon: Dices,
      title: "Indoor Games Zone",
      desc: "Bond over Table Tennis, Carrom, Chess, and cards in our comfortable indoor gaming deck.",
    },
    {
      icon: Users,
      title: "Family Friendly",
      desc: "Specially designed spaces, kids pool area, and tailored experiences for all generations.",
    },
    {
      icon: Car,
      title: "Free Secure Parking",
      desc: "Spacious on-site private parking area for family SUVs and vehicles, guarded 24/7.",
    },
    {
      icon: Wind,
      title: "Air Conditioned Rooms",
      desc: "Premium, temperature-controlled environments for crisp coolness after outdoor excursions.",
    },
    {
      icon: Accessibility,
      title: "Accessible Property",
      desc: "Elevator systems, ramp accesses, and wide corridors ensuring smooth mobility for everyone.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const }
    },
  };

  return (
    <section className="py-24 bg-soft-beige/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-body font-semibold block mb-3">
            Crafted for Comfort
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wide font-light text-charcoal mb-4">
            Why Guests <span className="italic font-normal">Love Us</span>
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mb-6" />
          <p className="font-subheading text-base md:text-lg text-charcoal/70 font-light leading-relaxed">
            Every feature at Balaji Excellency is chosen to deliver on our promise: Check In As Guests. Leave As Family.
          </p>
        </div>

        {/* Feature Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, i) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={i}
                variants={cardVariants}
                className="bg-warm-white p-8 rounded-sm shadow-sm hover:shadow-xl hover:border-gold/30 border border-gold/5 transition-all duration-500 group flex flex-col items-start text-left"
              >
                <div className="w-12 h-12 rounded-full bg-forest/5 flex items-center justify-center mb-6 group-hover:bg-forest group-hover:text-warm-white transition-all duration-500 text-forest">
                  <IconComponent className="w-5 h-5 transition-transform duration-500 group-hover:rotate-6" />
                </div>
                <h3 className="font-heading text-lg font-medium text-charcoal mb-3 group-hover:text-gold transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="font-body text-sm font-light text-charcoal/75 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
