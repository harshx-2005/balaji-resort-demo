'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-charcoal text-warm-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="text-center px-4"
          >
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-gold/80 block mb-3 font-body">
              Mahabaleshwar
            </span>
            <h1 className="font-heading text-3xl md:text-5xl tracking-wide font-light mb-1">
              BALAJI EXCELLENCY
            </h1>
            <p className="font-subheading text-base md:text-xl text-gold tracking-widest block mb-8">
              RESORT
            </p>
            <div className="w-16 h-[1px] bg-gold/30 mx-auto relative overflow-hidden">
              <motion.div
                initial={{ left: '-100%' }}
                animate={{ left: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="absolute top-0 bottom-0 w-8 bg-gold"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
