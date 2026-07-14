import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

export default function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1E1E1E] text-white"
        >
          <div className="relative flex flex-col items-center">
            {/* Ambient Background Glow */}
            <div className="absolute w-64 h-64 rounded-full bg-[#B55D3B]/10 blur-3xl" />
            
            {/* Animated Gold Cloche / Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="relative flex items-center justify-center w-24 h-24 mb-6 rounded-full border-2 border-[#D4AF37]/30 bg-[#1E1E1E]/50"
            >
              <span className="text-4xl">🍽️</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-t border-b border-[#D4AF37]"
              />
            </motion.div>

            {/* Glowing Brand Title */}
            <motion.h1
              initial={{ letterSpacing: '0.1em', opacity: 0 }}
              animate={{ letterSpacing: '0.25em', opacity: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="font-serif text-3xl font-bold text-[#D4AF37] text-center tracking-widest uppercase mb-2"
            >
              Krishna Leela
            </motion.h1>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex items-center gap-1.5 text-xs text-gray-400 font-light tracking-widest uppercase"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#B55D3B]" />
              <span>Premium Family Dining</span>
              <Sparkles className="w-3.5 h-3.5 text-[#B55D3B]" />
            </motion.div>

            {/* Progress Bar */}
            <div className="w-48 h-[1px] bg-gray-800 rounded-full mt-8 overflow-hidden">
              <motion.div
                initial={{ left: '-100%' }}
                animate={{ left: '100%' }}
                transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                className="relative h-full w-1/2 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
