import React from 'react';
import { motion } from 'motion/react';
import { Award, Compass, Heart, Flame, ShieldAlert, Sparkles, Smile, Star, Coffee, Utensils } from 'lucide-react';

export default function WhyChooseUs() {
  const highlights = [
    {
      title: 'Luxury Interior',
      desc: 'Plush velvet booth seating, rich wood panels, custom-designed brick textures, and ambient lighting inspired by top metropolitan cafes.',
      icon: SofaIcon
    },
    {
      title: 'Premium Hygiene',
      desc: '100% pure vegetarian-only preparation areas, UV-sanitized cutlery, and clean-certified ingredients with zero food additives.',
      icon: Star
    },
    {
      title: 'Quick Service',
      desc: 'Enjoy rapid table preparation and warm, attentive Marathi hospitality from our dedicated fine-dining table managers.',
      icon: Coffee
    },
    {
      title: 'Family Friendly',
      desc: 'Spacious child-friendly high-chairs, special mild-spiced recipe options, and private family cabins for absolute comfort.',
      icon: Smile
    }
  ];

  const stats = [
    { value: '25,000+', label: 'Happy Families Served', sub: 'Since establishment' },
    { value: '4.8★', label: 'Google Rating', sub: 'From 1,200+ direct reviews' },
    { value: '15+', label: 'Master Chefs', sub: 'Specializing in multiple cuisines' },
    { value: '120+', label: 'Pure Veg Delicacies', sub: 'Handcrafted recipe selections' }
  ];

  return (
    <section id="why-us" className="py-24 bg-warm-white relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full filter blur-3xl opacity-40 -ml-40 pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-[#B55D3B]/5 rounded-full filter blur-3xl opacity-40 -mr-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#B55D3B] uppercase mb-2 block">Our Standard of Excellence</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal">
            Why Dine at Krishna Leela?
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            More than just serving gourmet plates, we curate an experience of pure sanitation, majestic visuals, and uncompromised culinary authenticity.
          </p>
        </div>

        {/* Highlight reasons grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {highlights.map((item, index) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="bg-white p-8 rounded-3xl border border-[#FFF8F2] shadow-[0_4px_30px_rgba(181,93,59,0.03)] hover:shadow-[0_15px_40px_rgba(181,93,59,0.08)] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFF8F2] to-[#FFF8F2] border border-soft-beige flex items-center justify-center text-[#B55D3B] mb-6 group-hover:bg-[#B55D3B] group-hover:text-white transition-all duration-300">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-charcoal mb-3 group-hover:text-terracotta transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="h-[2px] w-12 bg-gold/30 mt-6 group-hover:w-full transition-all duration-300" />
              </motion.div>
            );
          })}
        </div>

        {/* Live Statistics Ribbon */}
        <div className="bg-[#1E1E1E] rounded-3xl p-8 sm:p-12 border border-[#D4AF37]/15 shadow-2xl relative overflow-hidden">
          {/* Background glowing circle */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/10 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 relative z-10 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                {/* Value counter display */}
                <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B55D3B] tracking-tight filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.2)]">
                  {stat.value}
                </span>
                
                {/* Label title */}
                <span className="font-serif text-sm font-semibold text-white mt-3 tracking-wide">
                  {stat.label}
                </span>

                {/* Subtext description */}
                <span className="text-[10px] text-gray-400 mt-1 font-light tracking-wider">
                  {stat.sub}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// Custom simple sofa icon matching aesthetic
function SofaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M4 9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v6H4V9Z" />
      <path d="M2 14v5a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-5" />
      <path d="M4 11h16" />
      <path d="M12 7v4" />
    </svg>
  );
}
