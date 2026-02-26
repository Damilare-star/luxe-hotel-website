import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, CreditCard, Check } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { roomsData } from '../data/roomsData';

const Booking = () => {
  const navigate = useNavigate();
  const { bookingData, updateBooking, calculateNights, calculateTotal } = useBooking();
  const [submitted, setSubmitted] = useState(false);
  
  const [formData, setFormData] = useState({
    checkIn: bookingData.checkIn || '',
    checkOut: bookingData.checkOut || '',
    guests: bookingData.guests || 2,
    roomId: bookingData.selectedRoom?.id || '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (e.target.name === 'roomId') {
      const room = roomsData.find(r => r.id === parseInt(e.target.value));
      updateBooking({ selectedRoom: room });
    }
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.checkIn) newErrors.checkIn = 'Check-in date is required';
    if (!formData.checkOut) newErrors.checkOut = 'Check-out date is required';
    if (!formData.roomId) newErrors.roomId = 'Please select a room';
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    
    if (formData.checkIn && formData.checkOut) {
      if (new Date(formData.checkOut) <= new Date(formData.checkIn)) {
        newErrors.checkOut = 'Check-out must be after check-in';
      }
    }
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    
    if (Object.keys(newErrors).length === 0) {
      updateBooking({
        checkIn: formData.checkIn,
        checkOut: formData.checkOut,
        guests: formData.guests
      });
      setSubmitted(true);
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } else {
      setErrors(newErrors);
    }
  };

  const selectedRoom = roomsData.find(r => r.id === parseInt(formData.roomId));
  const nights = calculateNights();
  const total = selectedRoom ? nights * selectedRoom.price : 0;

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center section-padding">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center glass-effect p-12 rounded-lg max-w-md"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 text-luxury-gold">Booking Confirmed!</h2>
          <p className="text-lg mb-6">
            Thank you for choosing Luxe Haven. A confirmation email has been sent to {formData.email}.
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Redirecting to home page...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center text-luxury-gold">
            Complete Your Booking
          </h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Booking Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Dates & Room */}
                <div className="glass-effect p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Calendar className="text-luxury-gold" />
                    Booking Details
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Check-in Date *</label>
                      <input
                        type="date"
                        name="checkIn"
                        value={formData.checkIn}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className={`w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border ${
                          errors.checkIn ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        } focus:border-luxury-gold focus:outline-none`}
                      />
                      {errors.checkIn && <p className="text-red-500 text-sm mt-1">{errors.checkIn}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Check-out Date *</label>
                      <input
                        type="date"
                        name="checkOut"
                        value={formData.checkOut}
                        onChange={handleChange}
                        min={formData.checkIn || new Date().toISOString().split('T')[0]}
                        className={`w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border ${
                          errors.checkOut ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        } focus:border-luxury-gold focus:outline-none`}
                      />
                      {errors.checkOut && <p className="text-red-500 text-sm mt-1">{errors.checkOut}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Number of Guests</label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none cursor-pointer"
                      >
                        {[1, 2, 3, 4, 5, 6].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Select Room *</label>
                      <select
                        name="roomId"
                        value={formData.roomId}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border ${
                          errors.roomId ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        } focus:border-luxury-gold focus:outline-none cursor-pointer`}
                      >
                        <option value="">Choose a room</option>
                        {roomsData.map(room => (
                          <option key={room.id} value={room.id}>
                            {room.name} - ${room.price}/night
                          </option>
                        ))}
                      </select>
                      {errors.roomId && <p className="text-red-500 text-sm mt-1">{errors.roomId}</p>}
                    </div>
                  </div>
                </div>

                {/* Guest Information */}
                <div className="glass-effect p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Users className="text-luxury-gold" />
                    Guest Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold mb-2">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border ${
                          errors.firstName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        } focus:border-luxury-gold focus:outline-none`}
                      />
                      {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border ${
                          errors.lastName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        } focus:border-luxury-gold focus:outline-none`}
                      />
                      {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border ${
                          errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        } focus:border-luxury-gold focus:outline-none`}
                      />
                      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border ${
                          errors.phone ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                        } focus:border-luxury-gold focus:outline-none`}
                      />
                      {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-semibold mb-2">Special Requests</label>
                      <textarea
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleChange}
                        rows="3"
                        className="w-full px-4 py-3 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none"
                        placeholder="Any special requirements or requests..."
                      />
                    </div>
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full text-lg">
                  Confirm Booking
                </button>
              </form>
            </div>

            {/* Booking Summary */}
            <div>
              <div className="glass-effect p-6 rounded-lg sticky top-24">
                <h3 className="text-xl font-bold mb-4 text-luxury-gold">Booking Summary</h3>
                {selectedRoom ? (
                  <>
                    <img
                      src={selectedRoom.image}
                      alt={selectedRoom.name}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                    <h4 className="font-bold text-lg mb-2">{selectedRoom.name}</h4>
                    <div className="space-y-2 mb-4 text-sm">
                      <div className="flex justify-between">
                        <span>Check-in:</span>
                        <span className="font-semibold">{formData.checkIn || '-'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Check-out:</span>
                        <span className="font-semibold">{formData.checkOut || '-'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Guests:</span>
                        <span className="font-semibold">{formData.guests}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Nights:</span>
                        <span className="font-semibold">{nights || 0}</span>
                      </div>
                    </div>
                    <div className="border-t border-gray-300 dark:border-gray-600 pt-4">
                      <div className="flex justify-between items-center mb-2">
                        <span>Price per night:</span>
                        <span className="font-semibold">${selectedRoom.price}</span>
                      </div>
                      <div className="flex justify-between items-center text-xl font-bold text-luxury-gold">
                        <span>Total:</span>
                        <span>${total}</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-center text-gray-600 dark:text-gray-400">
                    Please select a room to see the summary
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;
