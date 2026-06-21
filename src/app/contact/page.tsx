'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Phone, MapPin, Mail, Clock, Calendar, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';
import { WhatsApp } from '@/components/icons';
import { createBooking } from '@/actions/bookings';
import confetti from 'canvas-confetti';

const BookingFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Phone number must be at least 10 digits" }),
  checkIn: z.string().min(1, { message: "Check-in date is required" }),
  checkOut: z.string().min(1, { message: "Check-out date is required" }),
  guests: z.number().min(1, { message: "Must have at least 1 guest" }),
  rooms: z.number().min(1, { message: "Must have at least 1 room" }),
  message: z.string().optional(),
});

type FormInput = z.infer<typeof BookingFormSchema>;

function ContactFormInner() {
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [responseMsg, setResponseMsg] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<FormInput>({
    resolver: zodResolver(BookingFormSchema),
  });

  // Extract query parameters to pre-fill the booking form
  useEffect(() => {
    const checkInParam = searchParams.get('checkIn');
    const checkOutParam = searchParams.get('checkOut');
    const guestsParam = searchParams.get('guests');
    const roomsParam = searchParams.get('rooms');
    const roomType = searchParams.get('room');

    if (checkInParam) setValue('checkIn', checkInParam);
    if (checkOutParam) setValue('checkOut', checkOutParam);
    if (guestsParam) setValue('guests', Number(guestsParam));
    if (roomsParam) setValue('rooms', Number(roomsParam));

    if (roomType) {
      const roomNames: Record<string, string> = {
        'deluxe-valley-view': 'Deluxe Valley View Room',
        'executive-poolside-suite': 'Executive Poolside Suite',
        'royal-family-suite': 'Royal Family Suite',
      };
      const roomName = roomNames[roomType] || '';
      if (roomName) {
        setValue('message', `Inquiring specifically for the: ${roomName}.`);
      }
    }
  }, [searchParams, setValue]);

  const onSubmit = async (data: FormInput) => {
    setIsSubmitting(true);
    setResponseMsg('');
    
    try {
      const result = await createBooking(data);
      if (result.success) {
        setIsSuccess(true);
        setResponseMsg(result.message);
        
        // Confetti burst!
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 }
        });
      } else {
        setIsSuccess(false);
        setResponseMsg(result.message);
      }
    } catch (e) {
      setIsSuccess(false);
      setResponseMsg("Could not process booking inquiry. Please check your network and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isBookMode = searchParams.get('book') === 'true';

  return (
    <div className="bg-soft-beige/10 p-8 rounded border border-gold/15 shadow-xl text-left">
      <span className="text-[10px] uppercase tracking-widest text-gold font-semibold flex items-center gap-1.5 mb-2">
        <Calendar className="w-3.5 h-3.5" />
        {isBookMode ? 'Direct Booking Portal' : 'General Inquiry'}
      </span>
      <h3 className="font-heading text-2xl font-light text-charcoal mb-4">
        {isBookMode ? 'Reserve Your Stay' : 'Get In Touch'}
      </h3>
      <p className="font-body text-xs text-charcoal/60 leading-relaxed font-light mb-6">
        No payment details required initially. Submit your requirements and our family hosts will contact you on WhatsApp to confirm details.
      </p>

      {/* Response Status */}
      {responseMsg && (
        <div className={`p-4 rounded mb-6 text-xs font-body flex items-start gap-2.5 leading-relaxed ${
          isSuccess ? 'bg-forest/10 border border-forest/30 text-forest' : 'bg-red-50 border border-red-200 text-red-700'
        }`}>
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{responseMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 font-body text-xs">
        {/* Row 1: Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Full Name</label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Ramesh Deshmukh"
              {...register('name')}
              className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
            />
            {errors.name && <p className="text-red-500 text-[10px]">{errors.name.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="e.g. ramesh@example.com"
              {...register('email')}
              className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
            />
            {errors.email && <p className="text-red-500 text-[10px]">{errors.email.message}</p>}
          </div>
        </div>

        {/* Row 2: Phone */}
        <div className="space-y-1.5">
          <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">WhatsApp / Phone Number</label>
          <input
            id="phone"
            type="tel"
            placeholder="e.g. +91 9876543210"
            {...register('phone')}
            className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
          />
          {errors.phone && <p className="text-red-500 text-[10px]">{errors.phone.message}</p>}
        </div>

        {/* Row 3: Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="checkIn" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Check-In</label>
            <input
              id="checkIn"
              type="date"
              {...register('checkIn')}
              className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
            />
            {errors.checkIn && <p className="text-red-500 text-[10px]">{errors.checkIn.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="checkOut" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Check-Out</label>
            <input
              id="checkOut"
              type="date"
              {...register('checkOut')}
              className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
            />
            {errors.checkOut && <p className="text-red-500 text-[10px]">{errors.checkOut.message}</p>}
          </div>
        </div>

        {/* Row 4: Guests & Rooms */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="guests" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Guests</label>
            <input
              id="guests"
              type="number"
              min={1}
              defaultValue={2}
              {...register('guests', { valueAsNumber: true })}
              className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
            />
            {errors.guests && <p className="text-red-500 text-[10px]">{errors.guests.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="rooms" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Rooms</label>
            <input
              id="rooms"
              type="number"
              min={1}
              defaultValue={1}
              {...register('rooms', { valueAsNumber: true })}
              className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none"
            />
            {errors.rooms && <p className="text-red-500 text-[10px]">{errors.rooms.message}</p>}
          </div>
        </div>

        {/* Row 5: Message */}
        <div className="space-y-1.5">
          <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-gold font-semibold block">Special Requests / Room Preferences</label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about extra beds, kids pool requirements, or dining customizations..."
            {...register('message')}
            className="w-full bg-warm-white border border-charcoal/10 focus:border-gold rounded-sm p-3 outline-none resize-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-forest hover:bg-forest/90 disabled:bg-forest/50 text-warm-white font-body text-xs uppercase tracking-widest font-semibold py-4 rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
        >
          {isSubmitting ? (
            <span>Sending Request...</span>
          ) : (
            <span>Submit Booking Inquiry</span>
          )}
        </button>
      </form>

      <div className="mt-6 flex items-center justify-center space-x-2 text-[10px] uppercase tracking-widest text-charcoal/50 font-semibold border-t border-gold/10 pt-4">
        <ShieldCheck className="w-4 h-4 text-forest" />
        <span>Direct Booking SSL Secured</span>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const whatsappLink = "https://wa.me/918976309994?text=Hi%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20stay%20at%20Balaji%20Excellency%20Resort.";

  return (
    <div className="bg-warm-white pb-12">
      {/* Header */}
      <div className="relative bg-charcoal text-warm-white py-24 mb-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] text-gold font-semibold block">
            Direct Concierge Desk
          </span>
          <h1 className="font-heading text-4xl md:text-6xl font-light tracking-wide">
            Plan Your <span className="italic font-normal text-gold">Escape</span>
          </h1>
          <p className="font-subheading text-base md:text-xl text-warm-white/70 max-w-2xl mx-auto font-light leading-relaxed">
            Reach out via WhatsApp, make a direct phone call, or submit a booking inquiry to lock in local Mahabaleshwar rates.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-stretch">
          
          {/* Contact Details Cards */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              {/* Card 1: Call Details */}
              <div className="bg-soft-beige/10 border border-gold/10 p-6 rounded-sm flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold text-charcoal mb-1">Direct Call desk</h4>
                  <a href="tel:+918976309994" className="font-body text-sm font-semibold hover:text-gold block">+91 8976309994</a>
                  <a href="tel:+918097309994" className="font-body text-sm font-semibold hover:text-gold block">+91 8097309994</a>
                  <span className="text-[10px] text-charcoal/50 uppercase tracking-widest font-semibold block mt-2">Available 24/7 for support</span>
                </div>
              </div>

              {/* Card 2: WhatsApp Chat */}
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500/5 hover:bg-green-500/10 border border-green-500/20 p-6 rounded-sm flex items-start space-x-4 group transition-colors duration-300 block"
              >
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-600 shrink-0 mt-1">
                  <WhatsApp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold text-charcoal mb-1 group-hover:text-green-600 transition-colors">WhatsApp Concierge</h4>
                  <p className="font-body text-xs text-charcoal/70 leading-relaxed">
                    Chat directly with our family hosts. Get instant room quotes, photo updates, or route information.
                  </p>
                  <span className="text-[10px] text-green-600 uppercase tracking-widest font-bold block mt-3">Start Live Chat &bull; Fast Response</span>
                </div>
              </a>

              {/* Card 3: Operating Hours */}
              <div className="bg-soft-beige/10 border border-gold/10 p-6 rounded-sm flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest shrink-0 mt-1">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold text-charcoal mb-1">Check-in & Check-out</h4>
                  <p className="font-body text-xs text-charcoal/70">
                    Check-In Time: <span className="font-semibold text-charcoal">12:00 PM</span>
                  </p>
                  <p className="font-body text-xs text-charcoal/70 mt-1">
                    Check-Out Time: <span className="font-semibold text-charcoal">10:00 AM</span>
                  </p>
                </div>
              </div>

              {/* Card 4: Address */}
              <div className="bg-soft-beige/10 border border-gold/10 p-6 rounded-sm flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-forest/5 flex items-center justify-center text-forest shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading text-base font-semibold text-charcoal mb-1">Resort Coordinates</h4>
                  <p className="font-body text-xs text-charcoal/70 leading-relaxed">
                    SH 58 Navali, Machutar Road, Navali, Mahabaleshwar, Satara, Maharashtra 412806
                  </p>
                </div>
              </div>

            </div>

            <div className="bg-gold/5 border border-gold/15 p-5 rounded-sm flex items-start gap-3">
              <Heart className="w-5 h-5 text-gold shrink-0 mt-0.5 fill-gold/10" />
              <p className="text-[11px] text-charcoal/60 leading-relaxed font-light">
                <strong>LGBTQ+ Friendly & Family Sanctuary:</strong> We are proud to maintain a fully inclusive and safe resort environment for guests of all configurations, backgrounds, and identities.
              </p>
            </div>
          </div>

          {/* Contact Form wrapped in Suspense */}
          <div className="lg:col-span-7">
            <Suspense fallback={
              <div className="bg-soft-beige/10 p-8 rounded border border-gold/15 shadow-xl text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                <span className="text-xs uppercase tracking-widest text-gold font-semibold animate-pulse">Loading Direct Booking Form...</span>
              </div>
            }>
              <ContactFormInner />
            </Suspense>
          </div>

        </div>

        {/* Location Map section */}
        <div className="h-[450px] rounded overflow-hidden border border-gold/15 shadow-xl bg-warm-white mb-16 relative">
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
  );
}
