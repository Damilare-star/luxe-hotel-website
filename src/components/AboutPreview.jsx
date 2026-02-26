import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useInView } from '../hooks/useInView';

const AboutPreview = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="section-padding bg-white dark:bg-luxury-darkGray">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
            alt="Luxury Interior"
            className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-luxury-gold">
            Experience Unparalleled Luxury
          </h2>
          <p className="text-lg mb-6 leading-relaxed">
            Nestled in the heart of paradise, Luxe Haven offers an extraordinary escape where sophistication meets serenity. Our meticulously designed spaces blend contemporary elegance with timeless comfort.
          </p>
          <p className="text-lg mb-8 leading-relaxed">
            Every detail has been carefully curated to provide you with an unforgettable experience, from our world-class amenities to our personalized service that anticipates your every need.
          </p>
          <Link to="/about" className="btn-primary">
            Learn More About Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutPreview;
