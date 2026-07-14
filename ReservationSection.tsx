import { motion } from 'motion/react';
import { Flame, Sparkles, ShieldCheck, HeartPulse, ShieldAlert } from 'lucide-react';

export default function LiveKitchen() {
  const safetyGuidelines = [
    {
      title: 'Zero Artificial Preservatives',
      description: 'We believe in pure vegetarian food, prepared in front of your eyes using fresh unadulterated cold-pressed oils and local farm vegetables.',
      icon: ShieldCheck,
      color: 'text-emerald-500'
    },
    {
      title: '100% Transparent Hygiene',
      description: 'Our high-end live kitchen uses medical-grade stainless steel surfaces, fully sterilized cutting tools, and chefs with absolute sanitation certification.',
      icon: HeartPulse,
      color: 'text-red-500'
    },
    {
      title: 'Custom Heat & Spice Levels',
      description: 'Customize your Punjabi curries or Chinese sizzling woks in real-time. Simply tell our master chefs your preferred heat, garlic, or salt ratios!',
      icon: Flame,
      color: 'text-[#B55D3B]'
    }
  ];

  return (
    <section id="live-kitchen" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Absolute decorative embers / particles */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#B55D3B]/10 rounded-full filter blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full filter blur-3xl opacity-40 -ml-20 -mb-20 pointer-events-none" />

      {/* Decorative vertical stroke lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-white/5 via-[#D4AF37]/10 to-transparent hidden xl:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Story layout: Image on right, detailed stats on left */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Detailed text side */}
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#B55D3B]/10 border border-[#B55D3B]/30 px-4 py-1.5 rounded-full mb-6">
              <Flame className="w-4 h-4 text-terracotta animate-pulse" />
              <span className="text-xs font-semibold tracking-widest text-[#D4AF37] uppercase">The Theatre of Taste</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              Bhusawal's Premium <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B55D3B]">Live Kitchen Experience</span>
            </h2>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-8">
              At Krishna Leela, food is not just served; it is celebrated. Our signature live kitchen lets families participate in the theatrical preparation of their meals. Experience the crackle of fresh curry leaves, the dancing flames of hot woks, and the aromatic burst of freshly ground spices.
            </p>

            {/* Custom interactive details list */}
            <div className="space-y-6">
              {safetyGuidelines.map((item, index) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/20 transition-all group"
                  >
                    <div className="p-3 rounded-xl bg-white/5 text-[#D4AF37] group-hover:bg-[#B55D3B]/20 transition-all">
                      <IconComp className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <div>
                      <h4 className="font-serif text-base font-bold text-white mb-1 group-hover:text-[#D4AF37] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-gray-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Cinematic visual side with chef tossing noodles */}
          <div className="relative">
            {/* Cinematic Live Photo Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group"
            >
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000"
                alt="Chef preparing meals in live kitchen"
                className="w-full h-[550px] object-cover group-hover:scale-105 transition-transform duration-[2000ms]"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              
              {/* Golden gradient spotlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-transparent to-transparent pointer-events-none" />

              {/* Bottom floating details */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-white/10">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-3 h-3 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">Live Preparation</span>
                </div>
                <h4 className="font-serif text-lg font-bold text-white mt-1.5">
                  "Purity in every slice, passion in every flame."
                </h4>
                <p className="text-xs text-gray-400 mt-1 font-light">
                  Our professional chefs adhere to strict global culinary sanitation protocols while serving you.
                </p>
              </div>
            </motion.div>

            {/* Glowing circle accents */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full border border-[#D4AF37]/20 pointer-events-none -z-0" />
            <div className="absolute -top-6 -right-6 w-32 h-32 rounded-full border border-[#B55D3B]/20 pointer-events-none -z-0" />
          </div>

        </div>

      </div>
    </section>
  );
}
