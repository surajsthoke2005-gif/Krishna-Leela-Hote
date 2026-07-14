import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Users, Gift, User, Phone, CheckCircle, MapPin, Sparkles, Navigation } from 'lucide-react';
import { BookingDetails } from '../types';

interface ReservationSectionProps {
  initialFormState?: Partial<BookingDetails>;
}

export default function ReservationSection({ initialFormState }: ReservationSectionProps) {
  const [formData, setFormData] = useState<BookingDetails>({
    name: initialFormState?.name || '',
    phone: initialFormState?.phone || '',
    guests: initialFormState?.guests || 4,
    date: initialFormState?.date || '',
    time: initialFormState?.time || '',
    occasion: initialFormState?.occasion || 'Casual Dining',
    specialRequests: initialFormState?.specialRequests || '',
    tableType: initialFormState?.tableType || 'Window Table'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedTicket, setConfirmedTicket] = useState<BookingDetails | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setConfirmedTicket(formData);
      // Reset form
      setFormData({
        name: '',
        phone: '',
        guests: 4,
        date: '',
        time: '',
        occasion: 'Casual Dining',
        specialRequests: '',
        tableType: 'Window Table'
      });
    }, 1500);
  };

  const tableTypes = ['Window Table', 'Quiet Corner', 'Live Kitchen View', 'Private Cabin (Family)'];
  const occasions = ['Casual Dining', 'Birthday', 'Anniversary', 'Business Meeting', 'Celebration'];

  return (
    <section id="reservation" className="py-24 bg-warm-white relative overflow-hidden">
      {/* Background soft lighting vectors */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-soft-beige rounded-full filter blur-3xl opacity-50 -ml-40 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-terracotta/5 rounded-full filter blur-3xl opacity-40 -mr-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-terracotta uppercase mb-2 block">Secure Your Table</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-charcoal">
            Table Reservations
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-3">
            Ensure an exquisite spot for your family. Choose your preferred table arrangement, select your timing, and let us prepare for your arrival.
          </p>
        </div>

        {/* 2-Column layout: Booking Form & Map/Address info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Booking Form Card (7 cols) */}
          <div className="lg:col-span-7 flex flex-col">
            <AnimatePresence mode="wait">
              {!confirmedTicket ? (
                <motion.div
                  key="booking-form"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30 }}
                  className="bg-white p-6 sm:p-10 rounded-3xl border border-soft-beige shadow-[0_10px_40px_rgba(181,93,59,0.06)] flex-grow"
                >
                  <h3 className="font-serif text-2xl font-bold text-charcoal mb-6 flex items-center gap-2">
                    <span>Reserve Online</span>
                    <Sparkles className="w-5 h-5 text-gold animate-pulse" />
                  </h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Anand Deshpande"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 bg-[#F8F7F4] text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-dark-slate"
                          />
                        </div>
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Contact Number *</label>
                        <div className="relative">
                          <Phone className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="e.g. +91 98765 XXXXX"
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 bg-[#F8F7F4] text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-dark-slate"
                          />
                        </div>
                      </div>

                      {/* Number of guests */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Guests count</label>
                        <div className="relative">
                          <Users className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <select
                            value={formData.guests}
                            onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 bg-[#F8F7F4] text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-dark-slate appearance-none"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15].map((g) => (
                              <option key={g} value={g}>{g} {g === 1 ? 'Guest' : 'Guests'}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Occasions dropdown */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Occasion type</label>
                        <div className="relative">
                          <Gift className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <select
                            value={formData.occasion}
                            onChange={(e) => setFormData({ ...formData, occasion: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 bg-[#F8F7F4] text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-dark-slate appearance-none"
                          >
                            {occasions.map((occ) => (
                              <option key={occ} value={occ}>{occ}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Date selection */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Booking Date *</label>
                        <div className="relative">
                          <Calendar className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <input
                            type="date"
                            required
                            min={new Date().toISOString().split('T')[0]}
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 bg-[#F8F7F4] text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-dark-slate"
                          />
                        </div>
                      </div>

                      {/* Time selection */}
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Booking Time *</label>
                        <div className="relative">
                          <Clock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                          <select
                            required
                            value={formData.time}
                            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-100 bg-[#F8F7F4] text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-dark-slate appearance-none"
                          >
                            <option value="">Select Time Slot</option>
                            <option value="11:30 AM">11:30 AM (Lunch)</option>
                            <option value="12:15 PM">12:15 PM (Lunch)</option>
                            <option value="01:00 PM">01:00 PM (Lunch)</option>
                            <option value="02:00 PM">02:00 PM (Lunch)</option>
                            <option value="03:00 PM">03:00 PM (Lunch)</option>
                            <option value="07:00 PM">07:00 PM (Dinner)</option>
                            <option value="07:45 PM">07:45 PM (Dinner)</option>
                            <option value="08:30 PM">08:30 PM (Dinner)</option>
                            <option value="09:15 PM">09:15 PM (Dinner)</option>
                            <option value="10:00 PM">10:00 PM (Dinner)</option>
                          </select>
                        </div>
                      </div>

                    </div>

                    {/* Table types choice block */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Preferred seating zone</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {tableTypes.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData({ ...formData, tableType: type })}
                            className={`px-3 py-2.5 rounded-xl text-[10px] sm:text-xs font-medium border tracking-wider text-center transition-all ${
                              formData.tableType === type
                                ? 'border-[#B55D3B] bg-[#FFF8F2] text-[#B55D3B] font-bold'
                                : 'border-gray-100 bg-[#F8F7F4] text-gray-400 hover:text-[#B55D3B] hover:bg-[#FFF8F2]/40'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Special requests textarea */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">Special Requests (Optional)</label>
                      <textarea
                        rows={2}
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                        placeholder="e.g. Require high chair for baby, celebrate birthday cake cutting, flower decorations on table..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-[#F8F7F4] text-xs focus:outline-none focus:ring-1 focus:ring-terracotta text-dark-slate resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      id="submit-reservation-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl text-center text-xs font-semibold tracking-widest uppercase text-white bg-gradient-to-r from-terracotta to-gold hover:from-gold hover:to-terracotta transition-all duration-300 shadow-xl"
                    >
                      {isSubmitting ? 'Authenticating request...' : 'Reserve Table Now'}
                    </button>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="booking-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-[#1E1E1E] text-white p-8 sm:p-12 rounded-3xl border border-gold/20 shadow-2xl flex flex-col justify-between items-center text-center relative overflow-hidden flex-grow"
                >
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#B55D3B]/10 rounded-full filter blur-3xl pointer-events-none" />
                  
                  {/* Confirmed Icon */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    
                    <span className="text-[10px] font-bold tracking-widest uppercase text-[#D4AF37] mb-1.5">Reservation Confirmed</span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold mb-6">See You Soon, {confirmedTicket.name}!</h3>
                  </div>

                  {/* Dining Ticket Presentation */}
                  <div className="w-full max-w-sm bg-white text-charcoal rounded-2xl p-6 border-2 border-dashed border-[#D4AF37] relative z-10 text-left shadow-lg">
                    <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-4">
                      <div>
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-mono">Receipt Token</span>
                        <span className="font-mono text-sm font-bold text-terracotta">KL-{Math.floor(Math.random() * 90000) + 10000}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest block font-mono">Occasion</span>
                        <span className="text-xs font-bold text-gray-700">{confirmedTicket.occasion}</span>
                      </div>
                    </div>

                    <div className="space-y-3.5 text-xs">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Reserved For:</span>
                        <span className="font-semibold text-gray-700">{confirmedTicket.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Total Guests:</span>
                        <span className="font-bold text-gray-700">{confirmedTicket.guests} Person(s)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Seating Zone:</span>
                        <span className="font-semibold text-[#B55D3B]">{confirmedTicket.tableType}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Schedule:</span>
                        <span className="font-semibold text-gray-700">{confirmedTicket.date} at {confirmedTicket.time}</span>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 mt-5 pt-4 text-center">
                      <span className="text-[10px] text-gray-400 block tracking-widest uppercase mb-2">Purity Verification QR</span>
                      <div className="inline-block p-1.5 border border-gray-100 bg-white rounded-lg">
                        <span className="text-xl">🍽️⭐💯</span>
                      </div>
                    </div>
                  </div>

                  {/* Reset action button */}
                  <button
                    id="book-another-btn"
                    onClick={() => setConfirmedTicket(null)}
                    className="mt-8 px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border border-gray-700 text-gray-400 hover:text-white hover:border-white transition-all z-10"
                  >
                    Book Another Table
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact & Map card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Address info card */}
            <div className="bg-[#1E1E1E] text-white p-6 sm:p-8 rounded-3xl border border-white/5 shadow-xl">
              <h4 className="font-serif text-lg font-bold text-gold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-terracotta" />
                <span>Our Address</span>
              </h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mb-6">
                <strong>Krishna Leela Family Restaurant</strong><br />
                National Highway 6, Near Railway Station Junction,<br />
                Bhusawal, Maharashtra - 425201
              </p>

              <div className="h-[1px] bg-white/10 my-6" />

              <h4 className="font-serif text-lg font-bold text-gold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-terracotta" />
                <span>Opening Hours</span>
              </h4>
              <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Sunday:</span>
                  <span className="font-mono text-gold">11:00 AM - 11:30 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Pure Veg Live Grill:</span>
                  <span className="font-mono text-gold">06:30 PM - 11:00 PM</span>
                </div>
              </div>

              <div className="h-[1px] bg-white/10 my-6" />

              <div className="flex items-center gap-3">
                <a
                  href="https://maps.google.com/?q=Krishna+Leela+Restaurant+Bhusawal"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-grow inline-flex items-center justify-center gap-2 py-3 rounded-xl text-center text-xs font-semibold tracking-wider uppercase bg-[#B55D3B] text-white hover:bg-gold hover:text-charcoal transition-all duration-300"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Embed real beautiful Google Map with elegant framing */}
            <div className="rounded-3xl overflow-hidden border border-soft-beige shadow-lg relative h-64 sm:h-auto flex-grow bg-gray-100">
              <iframe
                title="Krishna Leela Restaurant Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14896.791557008127!2d75.79245465!3d21.02476595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDAxJzI5LjIiTiA3NfKwNDcnMzIuOCJF!5e0!3m2!1sen!2sin!4v1657800000000!5m2!1sen!2sin"
                className="w-full h-full min-h-[250px]"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
