import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, Briefcase, UtensilsCrossed, Palmtree } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const ExperienceSection = () => {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  const experiences = [
    {
      icon: Heart,
      title: 'Wedding Events',
      description: 'Create magical moments in our stunning venues',
      image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c2b0?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Briefcase,
      title: 'Conferences',
      description: 'State-of-the-art facilities for business events',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: UtensilsCrossed,
      title: 'Rooftop Dining',
      description: 'Exquisite cuisine with breathtaking views',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80'
    },
    {
      icon: Palmtree,
      title: 'Private Beach',
      description: 'Exclusive access to pristine shores',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=600&q=80'
    }
  ];

  return (
    <section ref={ref} className="section-padding bg-white dark:bg-luxury-darkGray">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-luxury-gold">
            Curated Experiences
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            Discover unforgettable moments tailored to your desires
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to="/services"
                className="block group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={exp.image}
                    alt={exp.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <exp.icon className="w-8 h-8 text-luxury-gold mb-3" />
                  <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                  <p className="text-sm text-gray-200">{exp.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
