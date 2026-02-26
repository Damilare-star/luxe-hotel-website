import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Users, Home } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { useInView } from '../hooks/useInView';

const BookingWidget = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const navigate = useNavigate();
  const { bookingData, updateBooking } = useBooking();
  
  const [formData, setFormData] = useState({
    checkIn: bookingData.checkIn || '',
    checkOut: bookingData.checkOut || '',
    guests: bookingData.guests || 2,
    roomType: bookingData.roomType || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateBooking(formData);
    navigate('/booking');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section ref={ref} className="section-padding bg-white dark:bg-luxury-darkGray">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-luxury-gold">
            Check Availability
          </h2>
          <p className="text-lg">Find your perfect stay</p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="glass-effect p-8 rounded-lg shadow-2xl"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-2">
                <Calendar size={18} className="text-luxury-gold" />
                Check-in
              </label>
              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-2">
                <Calendar size={18} className="text-luxury-gold" />
                Check-out
              </label>
              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                required
                min={formData.checkIn || new Date().toISOString().split('T')[0]}
                className="w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-2">
                <Users size={18} className="text-luxury-gold" />
                Guests
              </label>
              <select
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none transition-colors cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-semibold mb-2">
                <Home size={18} className="text-luxury-gold" />
                Room Type
              </label>
              <select
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none transition-colors cursor-pointer"
              >
                <option value="">All Types</option>
                <option value="Standard">Standard</option>
                <option value="Suite">Suite</option>
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn-primary w-full mt-8">
            Check Availability
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default BookingWidget;
