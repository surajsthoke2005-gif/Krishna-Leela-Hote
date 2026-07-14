import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SIGNATURE_EXPERIENCES } from '../data';

interface AboutProps {
  onLearnMoreClick: () => void;
}

export default function About({ onLearnMoreClick }: AboutProps) {
  return (
    <section id="about" className="py-24 bg-warm-white relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-soft-beige rounded-full filter blur-3xl opacity-60 -mr-20 -mt-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-terracotta/5 rounded-full filter blur-3xl opacity-50 -ml-20 -mb-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* About Story Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          
          {/* Visual Side */}
          <div className="relative">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(30,30,30,0.15)] z-10 border border-white"
            >
              <img
                src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1000"
                alt="Krishna Leela Premium Interior"
                className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              {/* Image dark overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent pointer-events-none" />
            </motion.div>

            {/* Decorative Overlay Card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 z-20 glass-light p-6 rounded-2xl shadow-xl max-w-[280px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">👨‍👩‍👧‍👦</span>
                <h4 className="font-serif text-lg font-bold text-charcoal">Pure Veg Fine Dining</h4>
              </div>
              <p className="text-xs text-dark-slate leading-relaxed">
                Designed to comfort families with warm hospitality, private alcoves, and hygienic preparation.
              </p>
            </motion.div>

            {/* Behind Background Frame */}
            <div className="absolute inset-4 -top-4 -left-4 border-2 border-terracotta/30 rounded-2xl -z-0 pointer-events-none" />
          </div>

          {/* Text Story Side */}
          <div className="flex flex-col justify-center">
            <span className="text-xs font-semibold tracking-widest text-[#B55D3B] uppercase mb-3">Our Legacy</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal mb-6 leading-tight">
              A Culinary Journey of <span className="text-terracotta">Tradition</span> & Modern Style
            </h2>
            
            <div className="space-y-4 text-dark-slate leading-relaxed text-sm sm:text-base">
              <p>
                Welcome to <strong>Krishna Leela Family Restaurant</strong>, the heart of premium dining in Bhusawal. Our philosophy centers on creating the feeling of entering a high-end luxury sanctuary where families gather, bond, and celebrate life over delicious, wholesome food.
              </p>
              <p>
                Inspired by the cozy warm woods and premium brick-clad cafés of Mumbai and Pune, our interiors are crafted with meticulous attention to detail—from ambient custom lighting fixtures to spacious plush booths.
              </p>
              <p>
                We host a state-of-the-art <strong>Live Kitchen Experience</strong>, letting you witness the precision, sanitation, and pure culinary artistry behind every Paneer Tikka or sizzling Hakka Noodle.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mt-8 pt-6 border-t border-soft-beige">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-terracotta/10 flex items-center justify-center text-terracotta font-serif font-bold text-lg">
                  100%
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Pure Vegetarian</h4>
                  <p className="text-xs text-gray-500">No compromised ingredients</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold font-serif font-bold text-lg">
                  5★
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal">Hygienic standard</h4>
                  <p className="text-xs text-gray-500">Live inspection ready</p>
                </div>
              </div>
            </div>

            <button
              id="about-learn-more-btn"
              onClick={onLearnMoreClick}
              className="mt-8 self-start px-6 py-3 rounded-full text-xs font-semibold tracking-wider uppercase border border-terracotta text-terracotta hover:bg-terracotta hover:text-white transition-all duration-300"
            >
              Explore Our Story
            </button>
          </div>

        </div>

        {/* Signature Experiences bento grid */}
        <div className="mt-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold tracking-widest text-[#B55D3B] uppercase mb-2 block">Our Benchmarks</span>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-charcoal">
              Signature Dining Experiences
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-3">
              We design every element of your visit to reflect modern luxury, comfort, and uncompromising flavor profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SIGNATURE_EXPERIENCES.map((exp, index) => {
              // Resolve lucide icons dynamically safely
              const IconName = exp.iconName;
              const IconComponent = (Icons as any)[IconName] || Icons.Utensils;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-white p-8 rounded-2xl border border-soft-beige shadow-[0_4px_20px_rgba(181,93,59,0.03)] hover:shadow-[0_12px_30px_rgba(181,93,59,0.08)] transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-soft-beige flex items-center justify-center text-terracotta mb-6 group-hover:bg-terracotta group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-charcoal mb-3 group-hover:text-terracotta transition-colors">
                    {exp.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {exp.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
