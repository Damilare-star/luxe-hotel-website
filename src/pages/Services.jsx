import { motion } from 'framer-motion';
import { Heart, Briefcase, UtensilsCrossed, Palmtree, Sparkles, Wine, Music, Camera } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Heart,
      title: 'Wedding Events',
      description: 'Create the wedding of your dreams in our stunning venues. Our dedicated event team will ensure every detail is perfect, from elegant decorations to gourmet catering.',
      image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?auto=format&fit=crop&w=800&q=80',
      features: ['Customized Packages', 'Professional Planning', 'Floral Arrangements', 'Photography Services']
    },
    {
      icon: Briefcase,
      title: 'Business Conferences',
      description: 'State-of-the-art conference facilities equipped with the latest technology. Perfect for corporate meetings, seminars, and business events.',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      features: ['High-Speed WiFi', 'AV Equipment', 'Catering Services', 'Business Center']
    },
    {
      icon: UtensilsCrossed,
      title: 'Rooftop Dining',
      description: 'Experience fine dining with panoramic views. Our Michelin-star chefs create culinary masterpieces using the finest ingredients.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=800&q=80',
      features: ['Gourmet Cuisine', 'Wine Pairing', 'Private Tables', 'Live Music']
    },
    {
      icon: Palmtree,
      title: 'Private Beach Access',
      description: 'Exclusive access to pristine private beaches. Enjoy water sports, beachside service, and stunning sunset views.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=800&q=80',
      features: ['Water Sports', 'Beach Cabanas', 'Sunset Cocktails', 'Beach Butler']
    },
    {
      icon: Sparkles,
      title: 'Luxury Spa',
      description: 'Rejuvenate your body and mind with our world-class spa treatments. From massages to facials, experience ultimate relaxation.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
      features: ['Massage Therapy', 'Facial Treatments', 'Sauna & Steam', 'Couples Packages']
    },
    {
      icon: Wine,
      title: 'Wine Tasting',
      description: 'Explore our extensive wine cellar featuring rare vintages from around the world. Private tastings available.',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
      features: ['Rare Vintages', 'Expert Sommelier', 'Pairing Events', 'Private Cellar Tours']
    },
    {
      icon: Music,
      title: 'Live Entertainment',
      description: 'Enjoy live music, cultural performances, and exclusive events throughout your stay.',
      image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=800&q=80',
      features: ['Live Bands', 'Cultural Shows', 'DJ Nights', 'Special Events']
    },
    {
      icon: Camera,
      title: 'Photography Services',
      description: 'Professional photography services to capture your special moments at our stunning locations.',
      image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=800&q=80',
      features: ['Professional Photographers', 'Drone Photography', 'Photo Albums', 'Digital Delivery']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1920&q=80"
            alt="Services"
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
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">Our Services</h1>
          <p className="text-xl md:text-2xl">Exceptional Experiences Await</p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="relative h-64 rounded-lg overflow-hidden mb-6">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-6 left-6">
                    <service.icon className="w-12 h-12 text-luxury-gold mb-2" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-luxury-gold">{service.title}</h3>
                <p className="text-lg mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 bg-luxury-gold rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
