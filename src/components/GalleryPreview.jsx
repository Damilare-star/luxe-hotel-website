import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { galleryImages } from '../data/roomsData';
import { useInView } from '../hooks/useInView';

const GalleryPreview = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const previewImages = galleryImages.slice(0, 6);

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
            Gallery
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            A glimpse into the luxury that awaits you
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {previewImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative overflow-hidden rounded-lg aspect-square group cursor-pointer"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Link to="/gallery" className="btn-primary">
            View Full Gallery
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default GalleryPreview;
