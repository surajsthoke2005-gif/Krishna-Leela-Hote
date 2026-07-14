import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, Flame, Sparkles, SlidersHorizontal, Eye, ShoppingCart } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuSectionProps {
  onOrderClick: (item: MenuItem) => void;
}

export default function MenuSection({ onOrderClick }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [favorites, setFavorites] = useState<Record<string, boolean>>(() => {
    // Read cached favorites if any
    try {
      const saved = localStorage.getItem('krishna_leela_favs');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const categories = useMemo(() => {
    return ['All', 'Starters', 'Chinese', 'Punjabi', 'South Indian', 'Breakfast', 'Beverages', 'Desserts', 'Main Course', 'Rice', 'Roti'];
  }, []);

  // Filter items based on selected category & search query
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            (item.nameMarathi && item.nameMarathi.includes(searchQuery)) ||
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const toggleFavorite = (itemId: string) => {
    setFavorites((prev) => {
      const updated = { ...prev, [itemId]: !prev[itemId] };
      localStorage.setItem('krishna_leela_favs', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <section id="menu" className="py-24 bg-soft-beige relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-white rounded-full filter blur-3xl opacity-40 -ml-40 pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#B55D3B]/5 rounded-full filter blur-3xl opacity-50 -mr-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-terracotta uppercase mb-2 block">Our Culinary Masterpieces</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal">
            Explore Our Premium Menu
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            Handcrafted vegetarian legacy spanning robust North Indian, savory Chinese woks, fresh morning breakfast, and elegant traditional desserts.
          </p>
        </div>

        {/* Filter and Search Container Bar */}
        <div className="bg-white p-4 sm:p-6 rounded-3xl border border-soft-beige shadow-[0_8px_30px_rgba(181,93,59,0.04)] mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            
            {/* Real-time search bar */}
            <div className="relative w-full lg:max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food (e.g. Paneer Tikka, Dosa, चीज बॉल्स)..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-100 bg-warm-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B55D3B]/40 focus:bg-white transition-all text-dark-slate"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 hover:text-[#B55D3B]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Total count badge */}
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <SlidersHorizontal className="w-4 h-4 text-terracotta" />
              <span>Showing {filteredItems.length} delicacies</span>
            </div>
          </div>

          {/* Categories Sliding container */}
          <div className="flex items-center gap-2 overflow-x-auto py-4 mt-4 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider whitespace-nowrap uppercase transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-terracotta to-gold text-white shadow-[0_4px_15px_rgba(181,93,59,0.25)]'
                    : 'bg-[#F8F7F4] text-gray-500 hover:bg-[#FFF8F2] hover:text-[#B55D3B]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic menu items grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[300px]"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="bg-white rounded-3xl border border-soft-beige/50 shadow-[0_4px_25px_rgba(30,30,30,0.02)] hover:shadow-[0_15px_40px_rgba(181,93,59,0.08)] transition-all overflow-hidden group relative flex flex-col justify-between"
              >
                
                {/* Visual Top Area */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  {/* Subtle Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Top floating absolute buttons */}
                  <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                    
                    {/* Badge */}
                    <div className="flex flex-col gap-1 items-start">
                      {item.isPopular && (
                        <span className="flex items-center gap-1 bg-gradient-to-r from-[#D4AF37] to-[#B55D3B] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-lg">
                          <Sparkles className="w-3 h-3 text-white" />
                          <span>Popular</span>
                        </span>
                      )}
                      {item.isSpicy && (
                        <span className="flex items-center gap-1 bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-lg">
                          <Flame className="w-3 h-3 text-white fill-white" />
                          <span>Spicy</span>
                        </span>
                      )}
                    </div>

                    {/* Favorite Heart trigger */}
                    <button
                      id={`fav-btn-${item.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.id);
                      }}
                      className={`p-2.5 rounded-full backdrop-blur-md shadow-lg border transition-all active:scale-90 ${
                        favorites[item.id]
                          ? 'bg-red-500 border-red-500 text-white'
                          : 'bg-black/40 border-white/20 text-white hover:bg-white hover:text-[#B55D3B]'
                      }`}
                      aria-label="Add to favorites"
                    >
                      <Heart className="w-4 h-4" fill={favorites[item.id] ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  {/* Bottom category strip */}
                  <div className="absolute bottom-3 left-4 bg-black/50 backdrop-blur-md px-3 py-0.5 rounded-full border border-white/10">
                    <span className="text-[10px] font-semibold text-[#D4AF37] tracking-widest uppercase">{item.category}</span>
                  </div>
                </div>

                {/* Card Information Body */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Title & Marathi translation */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="font-serif text-lg font-bold text-charcoal group-hover:text-terracotta transition-colors">
                          {item.name}
                        </h3>
                        {item.nameMarathi && (
                          <span className="font-marathi text-xs text-[#B55D3B] font-medium tracking-wide">
                            {item.nameMarathi}
                          </span>
                        )}
                      </div>
                      
                      {/* Premium Price Tag */}
                      <div className="flex flex-col items-end">
                        <span className="font-mono text-base font-bold text-terracotta">
                          ₹{item.price}
                        </span>
                        <span className="text-[10px] text-gray-400">incl. tax</span>
                      </div>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed mb-6 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer order trigger */}
                  <div className="flex items-center gap-3 pt-4 border-t border-soft-beige">
                    <button
                      id={`order-btn-${item.id}`}
                      onClick={() => onOrderClick(item)}
                      className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase border border-gold bg-[#1E1E1E] text-gold hover:bg-gold hover:text-charcoal transition-all duration-300"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Order Now</span>
                    </button>
                  </div>

                </div>

              </motion.div>
            ))}
          </AnimatePresence>

          {/* Empty search results layout */}
          {filteredItems.length === 0 && (
            <div className="col-span-full py-16 flex flex-col items-center justify-center text-center">
              <span className="text-5xl mb-4">🔍</span>
              <h3 className="font-serif text-xl font-bold text-charcoal">No Dishes Match Your Search</h3>
              <p className="text-xs text-gray-400 max-w-sm mt-1">
                We couldn't find anything matching "{searchQuery}". Try selecting another category or typing a different keyword like "Paneer" or "Noodles".
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-6 px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase bg-terracotta text-white hover:bg-[#1E1E1E] transition-all"
              >
                Reset Filters
              </button>
            </div>
          )}
        </motion.div>

      </div>
    </section>
  );
}
