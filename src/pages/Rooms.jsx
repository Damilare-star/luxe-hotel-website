import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Maximize, Filter } from 'lucide-react';
import { roomsData } from '../data/roomsData';
import { useBooking } from '../context/BookingContext';

const Rooms = () => {
  const { updateBooking } = useBooking();
  const [filters, setFilters] = useState({
    type: '',
    maxPrice: 2000,
    capacity: ''
  });

  const filteredRooms = roomsData.filter(room => {
    if (filters.type && room.type !== filters.type) return false;
    if (room.price > filters.maxPrice) return false;
    if (filters.capacity && room.capacity < parseInt(filters.capacity)) return false;
    return true;
  });

  const handleBookNow = (room) => {
    updateBooking({ selectedRoom: room, roomType: room.type });
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=80"
            alt="Rooms"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center text-white px-6"
        >
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">Our Rooms</h1>
          <p className="text-xl md:text-2xl">Discover Your Perfect Sanctuary</p>
        </motion.div>
      </section>

      {/* Filters */}
      <section className="section-padding bg-white dark:bg-luxury-darkGray">
        <div className="max-w-7xl mx-auto">
          <div className="glass-effect p-6 rounded-lg mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="text-luxury-gold" />
              <h3 className="text-xl font-bold">Filter Rooms</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Room Type</label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none cursor-pointer"
                >
                  <option value="">All Types</option>
                  <option value="Standard">Standard</option>
                  <option value="Suite">Suite</option>
                  <option value="Villa">Villa</option>
                  <option value="Penthouse">Penthouse</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Max Price: ${filters.maxPrice}
                </label>
                <input
                  type="range"
                  min="200"
                  max="2000"
                  step="50"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
                  className="w-full cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Min Capacity</label>
                <select
                  value={filters.capacity}
                  onChange={(e) => setFilters({ ...filters, capacity: e.target.value })}
                  className="w-full px-4 py-2 rounded bg-white dark:bg-luxury-dark border border-gray-300 dark:border-gray-600 focus:border-luxury-gold focus:outline-none cursor-pointer"
                >
                  <option value="">Any</option>
                  <option value="2">2+ Guests</option>
                  <option value="3">3+ Guests</option>
                  <option value="4">4+ Guests</option>
                </select>
              </div>
            </div>
          </div>

          {/* Rooms Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white dark:bg-luxury-darkGray rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-luxury-gold text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {room.type}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-bold mb-2">{room.name}</h3>
                  <div className="flex items-center gap-4 mb-3 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Users size={16} />
                      {room.capacity} Guests
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize size={16} />
                      {room.size}
                    </span>
                  </div>
                  <p className="text-sm mb-4 line-clamp-2">{room.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-3xl font-bold text-luxury-gold">${room.price}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400"> / night</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/rooms/${room.id}`}
                      className="flex-1 px-4 py-2 border-2 border-luxury-gold text-luxury-gold rounded text-center hover:bg-luxury-gold hover:text-white transition-colors"
                    >
                      View Details
                    </Link>
                    <Link
                      to="/booking"
                      onClick={() => handleBookNow(room)}
                      className="flex-1 px-4 py-2 bg-luxury-gold text-white rounded text-center hover:bg-opacity-90 transition-colors"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredRooms.length === 0 && (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600 dark:text-gray-400">
                No rooms match your filters. Try adjusting your criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Rooms;
