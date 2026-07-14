import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { value: 'all', label: 'All Photos' },
    { value: 'restaurant', label: 'Ambiance & Seating' },
    { value: 'food', label: 'Gourmet Food' },
    { value: 'kitchen', label: 'Live Kitchen' },
    { value: 'guests', label: 'Happy Guests' }
  ];

  // Filter gallery items
  const filteredGallery = useMemo(() => {
    if (selectedCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => {
        if (prev === 0) return filteredGallery.length - 1;
        return (prev ?? 0) - 1;
      });
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => {
        if (prev === filteredGallery.length - 1) return 0;
        return (prev ?? 0) + 1;
      });
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#FFF8F2] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#B55D3B] uppercase mb-2 block">A Glimpse of Grandeur</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal">
            Our Interior & Culinary Gallery
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            Browse through moments of warm ambient lighting, elegant seating structures, sizzling flame woks, and the satisfied laughter of dining families.
          </p>
        </div>

        {/* Filter categories bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => {
                setSelectedCategory(cat.value);
                setLightboxIndex(null); // Reset lightbox to avoid index misalignment
              }}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                selectedCategory === cat.value
                  ? 'bg-[#1E1E1E] text-[#D4AF37] border border-[#D4AF37]/30 shadow-lg'
                  : 'bg-white text-gray-500 hover:bg-[#FFF8F2] hover:text-[#B55D3B] border border-transparent'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry image layout */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="relative group rounded-2xl overflow-hidden cursor-pointer bg-gray-100 shadow-md border border-white hover:border-gold/30 aspect-square sm:aspect-video lg:aspect-square"
              >
                {/* Image element */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Subtle visual hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center gap-2 text-gold mb-1">
                    <Camera className="w-4 h-4" />
                    <span className="text-[10px] uppercase tracking-widest font-semibold">{item.category}</span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-gray-300 font-light mt-1 flex items-center gap-1">
                    <Maximize2 className="w-3 h-3 text-[#B55D3B]" />
                    <span>Click to expand view</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox pop up component */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar controls */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white z-51">
              <div>
                <span className="font-serif text-lg font-bold text-[#D4AF37] tracking-wider">Krishna Leela</span>
                <span className="text-xs text-gray-400 block -mt-1">{filteredGallery[lightboxIndex].title}</span>
              </div>
              <button
                id="close-lightbox-btn"
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 rounded-full bg-white/10 text-white hover:bg-[#B55D3B] transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Slider container */}
            <div className="relative max-w-5xl w-full max-h-[75vh] flex items-center justify-center">
              {/* Prev button */}
              <button
                id="lightbox-prev-btn"
                onClick={handlePrev}
                className="absolute left-4 p-3 rounded-full bg-black/40 text-white hover:bg-[#B55D3B] border border-white/10 z-52 active:scale-90 transition-transform"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Central Expanded image */}
              <motion.img
                key={lightboxIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={filteredGallery[lightboxIndex].url}
                alt={filteredGallery[lightboxIndex].title}
                className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-white/5"
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()}
              />

              {/* Next button */}
              <button
                id="lightbox-next-btn"
                onClick={handleNext}
                className="absolute right-4 p-3 rounded-full bg-black/40 text-white hover:bg-[#B55D3B] border border-white/10 z-52 active:scale-90 transition-transform"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Image numbering indicators */}
            <div className="absolute bottom-6 text-xs text-gray-400 font-mono tracking-widest uppercase">
              Image {lightboxIndex + 1} of {filteredGallery.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
