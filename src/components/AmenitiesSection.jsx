import { motion } from 'framer-motion';
import { Waves, Wifi, Coffee, Dumbbell, Car, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const AmenitiesSection = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const amenities = [
    { icon: Sparkles, title: 'Luxury Spa', description: 'Rejuvenate your senses' },
    { icon: Waves, title: 'Infinity Pool', description: 'Panoramic ocean views' },
    { icon: Wifi, title: 'Free WiFi', description: 'High-speed connectivity' },
    { icon: Coffee, title: 'Fine Dining', description: 'Michelin-star cuisine' },
    { icon: Dumbbell, title: 'Fitness Center', description: '24/7 state-of-the-art gym' },
    { icon: Car, title: 'Airport Pickup', description: 'Complimentary transfer' }
  ];

  return (
    <section ref={ref} className="section-padding bg-luxury-dark text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-luxury-gold">
            World-Class Amenities
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-gray-300">
            Indulge in exceptional facilities designed for your ultimate comfort
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group p-8 glass-effect rounded-lg hover:bg-luxury-gold/20 transition-all duration-300 cursor-pointer"
            >
              <amenity.icon className="w-12 h-12 text-luxury-gold mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold mb-2">{amenity.title}</h3>
              <p className="text-gray-300">{amenity.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
