import { motion } from 'motion/react';
import { Sparkles, Utensils, Compass, ShoppingBag } from 'lucide-react';

interface HeroProps {
  onReserveClick: () => void;
  onExploreMenuClick: () => void;
  onOrderOnlineClick: () => void;
}

export default function Hero({ onReserveClick, onExploreMenuClick, onOrderOnlineClick }: HeroProps) {
  // Generate coordinates for ambient floating golden particles
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 8 + 6,
    delay: Math.random() * 5
  }));

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-charcoal"
    >
      {/* Cinematic Parallax Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-1000"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600')`,
          transform: 'translateY(0) scale(1.03)',
        }}
        aria-hidden="true"
      />

      {/* Dynamic Multi-layered Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-charcoal/30 via-transparent to-warm-white" />

      {/* Floating Golden Particles Layer */}
      <div className="absolute inset-0 z-12 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: '100%' }}
            animate={{
              opacity: [0, 0.7, 0.7, 0],
              y: ['100%', '-10%'],
              x: [`${p.x}%`, `${p.x + (Math.random() * 10 - 5)}%`],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear',
            }}
            style={{
              position: 'absolute',
              width: `${p.size}px`,
              height: `${p.size}px`,
              borderRadius: '50%',
              background: 'radial-gradient(circle, #D4AF37 0%, rgba(212,175,55,0) 70%)',
              boxShadow: '0 0 8px #D4AF37',
            }}
          />
        ))}
      </div>

      {/* Elegant Hero Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left w-full pt-20">
        <div className="max-w-3xl">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 bg-black/40 backdrop-blur-md border border-[#D4AF37]/30 px-4 py-1.5 rounded-full mb-6"
          >
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <span className="font-sans text-xs sm:text-sm font-medium tracking-widest text-[#D4AF37] uppercase">
              Bhusawal's Premier Dining Landmark
            </span>
          </motion.div>

          {/* Master Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-tight mb-4"
          >
            Krishna Leela <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-terracotta filter drop-shadow-[0_2px_10px_rgba(212,175,55,0.2)]">
              Family Restaurant
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif italic text-xl sm:text-2xl text-[#D4AF37] tracking-wide mb-6"
          >
            Where Great Food Meets Great Moments
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-sans text-gray-300 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl"
          >
            Experience premium, pure-vegetarian dining with authentic Indian, Sizzling Chinese, crispy South Indian, and creative fusion cuisines served in an ambiance of pure wood and brick luxury.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start"
          >
            <button
              id="hero-reserve-btn"
              onClick={onReserveClick}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase border border-gold bg-gradient-to-r from-gold to-terracotta text-white hover:from-terracotta hover:to-gold transition-all duration-300 shadow-[0_4px_20px_rgba(181,93,59,0.35)] active:scale-95"
            >
              <Utensils className="w-4 h-4" />
              <span>Reserve a Table</span>
            </button>

            <button
              id="hero-explore-btn"
              onClick={onExploreMenuClick}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase border border-gray-600 bg-black/40 text-white hover:bg-[#1E1E1E] hover:border-gold transition-all duration-300 active:scale-95"
            >
              <Compass className="w-4 h-4 text-gold" />
              <span>Explore Menu</span>
            </button>

            <button
              id="hero-order-btn"
              onClick={onOrderOnlineClick}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold tracking-wider uppercase border border-transparent bg-white text-charcoal hover:bg-[#FFF8F2] hover:text-terracotta transition-all duration-300 shadow-lg active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-terracotta" />
              <span>Order Online</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2">
        <span className="font-sans text-[10px] tracking-widest text-gray-400 uppercase">Scroll to Discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-gray-500 flex justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-gold" />
        </motion.div>
      </div>
    </section>
  );
}
