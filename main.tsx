import React from 'react';
import { MessageSquare, Phone, MapPin, Sparkles, Send, Flame } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer id="footer" className="bg-[#171717] text-white pt-20 pb-10 border-t border-[#D4AF37]/10 relative overflow-hidden">
      
      {/* Decorative vertical stroke lines */}
      <div className="absolute right-24 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#D4AF37]/5 via-white/5 to-transparent hidden xl:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Restaurant branding */}
          <div className="lg:col-span-4 space-y-6">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex flex-col group select-none"
            >
              <div className="flex items-center gap-2">
                <span className="text-3xl filter drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]">🍽️</span>
                <span className="font-serif text-2xl font-bold tracking-wider text-[#D4AF37] group-hover:text-white transition-colors">
                  KRISHNA LEELA
                </span>
              </div>
              <span className="font-marathi text-xs text-gray-400 tracking-widest pl-9 -mt-1 group-hover:text-terracotta transition-colors">
                कृष्णा लीला फॅमिली रेस्टॉरंट
              </span>
            </a>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              An award-winning, premium family restaurant in Bhusawal. We merge warm hospitality, sophisticated brick-and-wood designs, and culinary genius to form memorable fine-dining vegetarian moments.
            </p>
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 text-gold hover:bg-[#B55D3B] hover:text-white transition-colors cursor-pointer text-xs">𝕏</span>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 text-gold hover:bg-[#B55D3B] hover:text-white transition-colors cursor-pointer text-xs">f</span>
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/5 text-gold hover:bg-[#B55D3B] hover:text-white transition-colors cursor-pointer text-xs">📸</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-serif text-lg font-bold text-[#D4AF37] tracking-wider relative inline-block">
              Quick Links
              <span className="absolute bottom-[-6px] left-0 right-1/2 h-[1.5px] bg-[#B55D3B]" />
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm text-gray-400">
              {[
                { name: 'Home Ambiance', href: '#home' },
                { name: 'Our Legacy Story', href: '#about' },
                { name: 'Gourmet Digital Menu', href: '#menu' },
                { name: 'Live Kitchen Highlights', href: '#live-kitchen' },
                { name: 'What Guests Say', href: '#reviews' },
                { name: 'Photo Gallery', href: '#gallery' }
              ].map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-gold hover:translate-x-1.5 transition-all inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact information */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="font-serif text-lg font-bold text-[#D4AF37] tracking-wider relative inline-block">
              Immediate Connections
              <span className="absolute bottom-[-6px] left-0 right-1/3 h-[1.5px] bg-[#B55D3B]" />
            </h4>
            
            <div className="space-y-4 text-xs sm:text-sm text-gray-400">
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#B55D3B] shrink-0 mt-0.5" />
                <span>NH-6, Opposite Station Junction, Bhusawal, Maharashtra - 425201</span>
              </div>
              
              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#B55D3B] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-gold font-mono">+91 98765 43210</a>
              </div>

              {/* Chat on WhatsApp */}
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-emerald-500 shrink-0" />
                <a
                  href="https://wa.me/919876543210?text=I'd%20like%20to%20reserve%20a%20table%20at%20Krishna%20Leela"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  Direct WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Newsletter Subscription input */}
            <div className="pt-2">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2.5">Subscribe to gourmet offers</span>
              <div className="flex rounded-xl overflow-hidden border border-white/10 bg-white/5">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-2.5 bg-transparent text-xs text-white placeholder-gray-500 focus:outline-none"
                />
                <button
                  id="footer-subscribe-btn"
                  className="px-4 bg-[#B55D3B] hover:bg-gold hover:text-charcoal transition-all text-xs flex items-center justify-center"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Lower footer copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {currentYear} Krishna Leela Family Restaurant, Bhusawal. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms & Conditions</span>
            <span className="text-gold flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#B55D3B]" />
              <span>100% Pure Veg Fine Dining</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
