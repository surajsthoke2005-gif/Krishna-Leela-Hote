import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, MessageSquare, Quote, PenTool } from 'lucide-react';
import { REVIEWS } from '../data';
import { Review } from '../types';

export default function ReviewsSection() {
  const [reviewsList, setReviewsList] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('krishna_leela_reviews');
      return saved ? JSON.parse(saved) : REVIEWS;
    } catch {
      return REVIEWS;
    }
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isWriteOpen, setIsWriteOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newLocation, setNewLocation] = useState('Bhusawal, MH');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Auto scroll testimonials every 6 seconds
  useEffect(() => {
    if (isWriteOpen) return; // Pause auto-scrolling when user is typing
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev === reviewsList.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [reviewsList.length, isWriteOpen]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviewsList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviewsList.length - 1 ? 0 : prev + 1));
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const newReviewItem: Review = {
      id: `custom-rev-${Date.now()}`,
      name: newName,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString().split('T')[0],
      location: newLocation || 'Bhusawal, MH',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150' // standard elegant default avatar
    };

    const updated = [newReviewItem, ...reviewsList];
    setReviewsList(updated);
    localStorage.setItem('krishna_leela_reviews', JSON.stringify(updated));

    setIsSubmitted(true);
    setNewName('');
    setNewComment('');
    setNewRating(5);
    setActiveIndex(0); // Show newest first

    setTimeout(() => {
      setIsWriteOpen(false);
      setIsSubmitted(false);
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 bg-charcoal text-white relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#B55D3B]/10 rounded-full filter blur-3xl opacity-50 -ml-40 -mt-40 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full filter blur-3xl opacity-40 -mr-40 -mb-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section title & rating details */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-widest text-gold uppercase mb-2 block">Our Guests' Voice</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Testimonials of Love
            </h2>
          </div>

          {/* Integrated Google stars badge */}
          <div className="flex items-center gap-4 bg-white/5 border border-white/10 p-4 rounded-2xl">
            <div className="text-right">
              <span className="text-xs text-gray-400 block tracking-widest uppercase">Google Rating</span>
              <span className="font-serif font-bold text-lg text-white">4.8 / 5.0 Stars</span>
            </div>
            <div className="h-10 w-[1px] bg-white/15" />
            <div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>
              <span className="text-[10px] text-gray-400 font-mono mt-1 block">1,200+ Verified Reviews</span>
            </div>
          </div>
        </div>

        {/* Testimonial slider structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main testimonial presentation area */}
          <div className="lg:col-span-8 bg-white/5 p-8 sm:p-12 rounded-3xl border border-white/5 shadow-2xl relative">
            <Quote className="absolute right-8 top-8 w-24 h-24 text-white/5 pointer-events-none" />
            
            <div className="min-h-[220px] flex flex-col justify-between">
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Testimonial Star list */}
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: reviewsList[activeIndex].rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="font-serif italic text-lg sm:text-xl text-gray-200 leading-relaxed mb-8">
                    "{reviewsList[activeIndex].comment}"
                  </p>

                  {/* Author detail */}
                  <div className="flex items-center gap-4">
                    <img
                      src={reviewsList[activeIndex].avatar}
                      alt={reviewsList[activeIndex].name}
                      className="w-12 h-12 rounded-full object-cover border border-[#D4AF37]/50"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-sans font-semibold text-base text-white">{reviewsList[activeIndex].name}</h4>
                      <p className="text-xs text-gray-400 font-mono tracking-wide">
                        {reviewsList[activeIndex].location} • {reviewsList[activeIndex].date}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider footer controls */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
                <div className="flex gap-1.5">
                  {reviewsList.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveIndex(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeIndex === i ? 'w-6 bg-[#B55D3B]' : 'w-1.5 bg-white/20'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    id="prev-testimonial-btn"
                    onClick={handlePrev}
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#B55D3B] transition-colors active:scale-90"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    id="next-testimonial-btn"
                    onClick={handleNext}
                    className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-[#B55D3B] transition-colors active:scale-90"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Interactive action panel / write a review toggle */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            {!isWriteOpen ? (
              <div className="text-center lg:text-left">
                <h3 className="font-serif text-xl sm:text-2xl font-bold mb-4">Did You Visit Us?</h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-6">
                  Your direct feedback encourages our kitchen master chefs and helpful serving staff to perform even better. Let us know your experience.
                </p>
                <button
                  id="write-review-toggle-btn"
                  onClick={() => setIsWriteOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-gold text-gold hover:bg-gold hover:text-charcoal transition-all duration-300"
                >
                  <PenTool className="w-4 h-4" />
                  <span>Write a Review</span>
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white text-charcoal p-6 sm:p-8 rounded-3xl border border-[#FFF8F2] shadow-2xl relative"
              >
                {/* Form header */}
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-serif text-lg font-bold text-charcoal">Write a Review</h4>
                  <button
                    id="close-review-form-btn"
                    onClick={() => setIsWriteOpen(false)}
                    className="text-xs text-gray-400 hover:text-terracotta"
                  >
                    Cancel
                  </button>
                </div>

                {isSubmitted ? (
                  <div className="text-center py-10">
                    <span className="text-4xl">🎉</span>
                    <h5 className="font-serif text-base font-bold text-emerald-600 mt-2">Thank you!</h5>
                    <p className="text-xs text-gray-500 mt-1">Your review is live and pinned to the top of our slider.</p>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    {/* Name input */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="e.g. Rahul Shinde"
                        className="w-full px-4 py-2 text-xs border border-gray-100 rounded-xl bg-warm-white focus:outline-none focus:ring-1 focus:ring-[#B55D3B]"
                      />
                    </div>

                    {/* Rating selector stars */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">Your Rating</label>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setNewRating(star)}
                            className="focus:outline-none"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= newRating ? 'text-gold fill-gold' : 'text-gray-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Location input */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">Your Location</label>
                      <input
                        type="text"
                        value={newLocation}
                        onChange={(e) => setNewLocation(e.target.value)}
                        placeholder="e.g. Bhusawal, MH"
                        className="w-full px-4 py-2 text-xs border border-gray-100 rounded-xl bg-warm-white focus:outline-none focus:ring-1 focus:ring-[#B55D3B]"
                      />
                    </div>

                    {/* Feedback comment */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-500 mb-1">Your Review</label>
                      <textarea
                        required
                        rows={3}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Share your dining experience..."
                        className="w-full px-4 py-2 text-xs border border-gray-100 rounded-xl bg-warm-white focus:outline-none focus:ring-1 focus:ring-[#B55D3B] resize-none"
                      />
                    </div>

                    <button
                      id="submit-review-btn"
                      type="submit"
                      className="w-full py-2.5 rounded-xl text-center text-xs font-semibold tracking-wider uppercase text-white bg-gradient-to-r from-terracotta to-gold hover:from-gold hover:to-terracotta transition-all shadow-lg"
                    >
                      Publish Review
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
