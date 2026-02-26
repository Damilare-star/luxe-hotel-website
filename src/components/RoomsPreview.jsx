import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Maximize } from 'lucide-react';
import { roomsData } from '../data/roomsData';
import { useInView } from '../hooks/useInView';
import { useBooking } from '../context/BookingContext';

const RoomsPreview = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const { updateBooking } = useBooking();
  const featuredRooms = roomsData.filter(room => room.featured).slice(0, 4);

  const handleBookNow = (room) => {
    updateBooking({ selectedRoom: room, roomType: room.type });
  };

  return (
    <section ref={ref} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-luxury-gold">
            Featured Accommodations
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Discover our handpicked selection of luxurious rooms and suites
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {featuredRooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-2xl font-bold mb-2">{room.name}</h3>
                <div className="flex items-center gap-4 mb-3 text-sm">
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
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-3xl font-bold text-luxury-gold">${room.price}</span>
                    <span className="text-sm"> / night</span>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/rooms/${room.id}`}
                      className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded hover:bg-white/30 transition-colors text-sm"
                    >
                      View Details
                    </Link>
                    <Link
                      to="/booking"
                      onClick={() => handleBookNow(room)}
                      className="px-4 py-2 bg-luxury-gold rounded hover:bg-opacity-90 transition-colors text-sm"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Link to="/rooms" className="btn-secondary">
            View All Rooms
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default RoomsPreview;
