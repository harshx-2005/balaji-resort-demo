'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Eye, X, Award } from 'lucide-react';
import { Instagram } from '@/components/icons';
import Link from 'next/link';

interface Reel {
  id: string;
  views: string;
  thumbnail: string;
  videoUrl: string;
  caption: string;
  likes: string;
}

export default function ReelsSection() {
  const [activeReel, setActiveReel] = useState<Reel | null>(null);

  const reels: Reel[] = [
    {
      id: 'reel-1',
      views: '205K+',
      likes: '14.2K',
      thumbnail: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=600',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-swimming-pool-with-palm-trees-31295-large.mp4',
      caption: 'When morning looks like this. Waking up to pristine waters and mountain fog at Balaji Excellency Resort. 🌲✨',
    },
    {
      id: 'reel-2',
      views: '49K+',
      likes: '3.8K',
      thumbnail: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=600',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-foggy-mountains-and-forest-12035-large.mp4',
      caption: 'The view that makes you forget all your stress. Sit back, relax, and check-in as family. ⛰️☕',
    },
    {
      id: 'reel-3',
      views: '47K+',
      likes: '4.1K',
      thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-swimming-pool-with-clear-blue-water-11754-large.mp4',
      caption: 'A day by our temperature-controlled pool. Clear blue skies, crisp air, and absolute peace. 🏊‍♀️☁️',
    },
    {
      id: 'reel-4',
      views: '29K+',
      likes: '2.5K',
      thumbnail: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-waves-in-a-turquoise-pool-16016-large.mp4',
      caption: 'Authentic homely food prepared by local chefs. Taste the local spices of Mahabaleshwar. 🍓🍛',
    },
  ];

  return (
    <section className="py-24 bg-charcoal text-warm-white relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-forest/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-gold font-body font-semibold flex items-center justify-center gap-1.5 mb-3">
            <Instagram className="w-3.5 h-3.5" />
            Loved By Thousands
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl tracking-wide font-light mb-4">
            Resort Life on <span className="italic font-normal text-gold">Instagram</span>
          </h2>
          <div className="w-12 h-[1px] bg-gold mx-auto mb-6" />
          <p className="font-subheading text-base md:text-lg text-warm-white/70 font-light leading-relaxed">
            See the real stories, reviews, and unscripted family memories captured at @balajiexcellencyresort.
          </p>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {reels.map((reel) => (
            <motion.div
              key={reel.id}
              whileHover={{ y: -8 }}
              className="group relative h-[420px] rounded-md overflow-hidden shadow-2xl border border-warm-white/10 cursor-pointer bg-charcoal/50"
              onClick={() => setActiveReel(reel)}
            >
              {/* Image Thumbnail */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-108"
                style={{ backgroundImage: `url('${reel.thumbnail}')` }}
              />
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/20 transition-opacity duration-300 group-hover:opacity-90" />

              {/* View count tag */}
              <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-full flex items-center space-x-1.5 text-[10px] tracking-wider text-charcoal font-semibold uppercase shadow-sm">
                <Eye className="w-3 h-3 text-forest" />
                <span>{reel.views} Views</span>
              </div>

              {/* Likes count tag */}
              <div className="absolute top-4 right-4 bg-gold/90 text-charcoal px-2.5 py-1 rounded-sm text-[9px] font-bold tracking-widest uppercase">
                {reel.likes} Likes
              </div>

              {/* Central Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="w-14 h-14 rounded-full bg-warm-white/95 text-charcoal flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:bg-gold group-hover:text-charcoal relative overflow-hidden"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                  {/* Subtle pulsing background */}
                  <span className="absolute inset-0 rounded-full border border-warm-white animate-ping opacity-25" />
                </motion.div>
              </div>

              {/* Bottom Caption Info */}
              <div className="absolute bottom-0 left-0 w-full p-6 text-left">
                <span className="text-[10px] text-gold font-body tracking-wider uppercase block mb-1">
                  @balajiexcellencyresort
                </span>
                <p className="font-body text-xs text-warm-white/80 font-light line-clamp-2 leading-relaxed">
                  {reel.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA section below */}
        <div className="text-center bg-warm-white/5 border border-warm-white/10 rounded p-8 max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl backdrop-blur-sm">
          <div className="text-left flex items-start space-x-4">
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 mt-1">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading text-lg text-warm-white font-medium">Create Your Own Memories</h3>
              <p className="font-body text-xs text-warm-white/60 font-light leading-relaxed mt-1">
                Post your resort stories with tag <span className="text-gold">#BalajiExcellency</span> to get featured on our board.
              </p>
            </div>
          </div>
          <Link
            href="/contact?book=true"
            className="w-full md:w-auto bg-gold hover:bg-gold/90 text-charcoal font-body text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded-sm transition-all duration-300 shrink-0 text-center"
          >
            Book Your Stay
          </Link>
        </div>
      </div>

      {/* Fullscreen Video Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            {/* Close handler on backdrop click */}
            <div className="absolute inset-0 cursor-pointer" onClick={() => setActiveReel(null)} />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-sm aspect-[9/16] bg-charcoal rounded-md overflow-hidden shadow-2xl border border-warm-white/15 z-10 flex flex-col justify-between"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveReel(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 hover:bg-black text-warm-white flex items-center justify-center transition-colors z-20 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Video Player */}
              <video
                src={activeReel.videoUrl}
                autoPlay
                controls
                loop
                playsInline
                className="w-full h-full object-cover"
              />

              {/* Bottom text info overlay */}
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black via-black/40 to-transparent pt-12 text-left z-10">
                <span className="text-[10px] text-gold tracking-widest font-semibold block mb-1">
                  @balajiexcellencyresort
                </span>
                <p className="font-body text-xs text-warm-white leading-relaxed">
                  {activeReel.caption}
                </p>
                <span className="text-[9px] uppercase tracking-wider text-warm-white/50 block mt-3">
                  {activeReel.views} Views &bull; Instagram Synchronized
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
