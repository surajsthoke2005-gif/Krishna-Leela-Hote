import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu as MenuIcon, X, Phone, Utensils, MessageSquare, Flame, HelpCircle } from 'lucide-react';

interface NavbarProps {
  onReserveClick: () => void;
}

export default function Navbar({ onReserveClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Monitor scroll height
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: '🏠' },
    { name: 'About', href: '#about', icon: '✨' },
    { name: 'Menu', href: '#menu', icon: '🍽️' },
    { name: 'Live Kitchen', href: '#live-kitchen', icon: '🔥' },
    { name: 'Why Choose Us', href: '#why-us', icon: '🏆' },
    { name: 'Reviews', href: '#reviews', icon: '⭐' },
    { name: 'Gallery', href: '#gallery', icon: '🖼️' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky nav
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
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#1E1E1E]/95 backdrop-blur-md py-4 shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-[#D4AF37]/10'
            : 'bg-gradient-to-b from-[#1E1E1E]/80 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Elegant Dual-Lingual Logo */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex flex-col select-none group"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl filter drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]">🍽️</span>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-wider text-[#D4AF37] group-hover:text-white transition-colors duration-300">
                  KRISHNA LEELA
                </span>
                <span className="hidden sm:inline-block ml-2 text-[10px] text-gray-400 border border-gray-700 px-1 py-0.5 rounded tracking-widest uppercase">
                  Bhusawal
                </span>
              </div>
            </div>
            <span className="font-marathi text-[10px] sm:text-xs text-gray-300 tracking-widest pl-8 -mt-1 group-hover:text-[#B55D3B] transition-colors duration-300">
              कृष्णा लीला फॅमिली रेस्टॉरंट
            </span>
          </a>

          {/* Desktop Navigation links */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Desktop navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="relative px-3 py-2 text-sm text-gray-300 font-medium hover:text-[#D4AF37] tracking-wide transition-colors duration-200 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#B55D3B] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-[#D4AF37] transition-colors duration-200"
            >
              <Phone className="w-4 h-4 text-[#B55D3B]" />
              <span className="font-mono tracking-wider font-medium">+91 98765 43210</span>
            </a>
            <button
              id="desktop-reserve-btn"
              onClick={onReserveClick}
              className="px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#B55D3B] text-white hover:from-[#B55D3B] hover:to-[#D4AF37] transition-all duration-300 shadow-[0_4px_15px_rgba(181,93,59,0.2)] hover:shadow-[0_4px_20px_rgba(212,175,55,0.3)] active:scale-95"
            >
              Reserve a Table
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="mobile-reserve-icon-btn"
              onClick={onReserveClick}
              className="sm:hidden p-2 rounded-full bg-[#B55D3B]/10 border border-[#B55D3B]/30 text-[#D4AF37] active:scale-90 transition-transform"
              title="Reserve"
            >
              <Utensils className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-lg text-gray-300 hover:text-[#D4AF37] hover:bg-[#1E1E1E] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/50"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-30 w-[80vw] max-w-sm bg-[#1E1E1E] border-l border-white/5 shadow-2xl flex flex-col justify-between lg:hidden"
            >
              <div className="pt-24 px-6 pb-6 overflow-y-auto">
                <div className="flex flex-col gap-2 mb-8">
                  <div className="font-serif text-lg font-bold text-[#D4AF37] tracking-wider">
                    KRISHNA LEELA
                  </div>
                  <div className="font-marathi text-xs text-gray-400">
                    कृष्णा लीला फॅमिली रेस्टॉरंट
                  </div>
                  <div className="h-[1px] bg-gradient-to-r from-[#D4AF37]/30 to-transparent mt-2" />
                </div>

                <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-[#D4AF37] hover:bg-white/5 transition-all duration-200"
                    >
                      <span className="text-lg">{link.icon}</span>
                      <span className="text-sm font-medium tracking-wide">{link.name}</span>
                    </a>
                  ))}
                </nav>
              </div>

              <div className="p-6 border-t border-white/5 bg-[#171717]/50 flex flex-col gap-4">
                <a
                  href="tel:+919876543210"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 text-sm text-gray-300 hover:text-[#D4AF37] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#B55D3B]" />
                  <span className="font-mono">+91 98765 43210</span>
                </a>
                <button
                  id="mobile-drawer-reserve-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onReserveClick();
                  }}
                  className="w-full py-3 rounded-xl font-semibold text-center text-sm tracking-wider uppercase bg-gradient-to-r from-[#D4AF37] to-[#B55D3B] text-white hover:from-[#B55D3B] hover:to-[#D4AF37] transition-all"
                >
                  Reserve table
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
