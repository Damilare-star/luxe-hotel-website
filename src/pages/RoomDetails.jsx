import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Users, Maximize, Check } from 'lucide-react';
import { roomsData } from '../data/roomsData';
import { useBooking } from '../context/BookingContext';

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updateBooking } = useBooking();
  const room = roomsData.find(r => r.id === parseInt(id));
  const [currentImage, setCurrentImage] = useState(0);

  if (!room) {
    return (
      <div className="pt-20 section-padding text-center">
        <h2 className="text-3xl font-bold mb-4">Room not found</h2>
        <Link to="/rooms" className="btn-primary">
          Back to Rooms
        </Link>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % room.images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + room.images.length) % room.images.length);
  };

  const handleBookNow = () => {
    updateBooking({ selectedRoom: room, roomType: room.type });
    navigate('/booking');
  };

  return (
    <div className="pt-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <Link to="/rooms" className="inline-flex items-center gap-2 text-luxury-gold hover:underline mb-8">
            <ChevronLeft size={20} />
            Back to Rooms
          </Link>

          {/* Image Gallery */}
          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="relative">
              <div className="relative h-[500px] rounded-lg overflow-hidden">
                <img
                  src={room.images[currentImage]}
                  alt={`${room.name} ${currentImage + 1}`}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight size={24} />
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-4">
                {room.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`h-20 rounded overflow-hidden cursor-pointer ${
                      currentImage === index ? 'ring-2 ring-luxury-gold' : ''
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Room Info */}
            <div>
              <div className="inline-block px-4 py-1 bg-luxury-gold/20 text-luxury-gold rounded-full text-sm font-semibold mb-4">
                {room.type}
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">{room.name}</h1>
              <div className="flex items-center gap-6 mb-6 text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-2">
                  <Users size={20} />
                  Up to {room.capacity} Guests
                </span>
                <span className="flex items-center gap-2">
                  <Maximize size={20} />
                  {room.size}
                </span>
              </div>
              <p className="text-lg leading-relaxed mb-8">{room.description}</p>

              <div className="glass-effect p-6 rounded-lg mb-8">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-bold text-luxury-gold">${room.price}</span>
                  <span className="text-gray-600 dark:text-gray-400">per night</span>
                </div>
                <button onClick={handleBookNow} className="btn-primary w-full">
                  Book This Room
                </button>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="text-2xl font-bold mb-4">Room Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {room.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Check size={18} className="text-luxury-gold flex-shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-effect p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3 text-luxury-gold">Check-in</h3>
              <p>From 3:00 PM</p>
            </div>
            <div className="glass-effect p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3 text-luxury-gold">Check-out</h3>
              <p>Until 12:00 PM</p>
            </div>
            <div className="glass-effect p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3 text-luxury-gold">Cancellation</h3>
              <p>Free cancellation up to 48 hours before check-in</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoomDetails;
