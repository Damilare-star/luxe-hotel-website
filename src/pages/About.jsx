import { motion } from 'framer-motion';
import { Award, Users, Heart, TrendingUp } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import { useState, useEffect } from 'react';

const Counter = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
};

const About = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const stats = [
    { icon: Users, value: 50000, label: 'Happy Guests', suffix: '+' },
    { icon: Award, value: 25, label: 'Awards Won', suffix: '+' },
    { icon: Heart, value: 98, label: 'Satisfaction Rate', suffix: '%' },
    { icon: TrendingUp, value: 15, label: 'Years Experience', suffix: '+' }
  ];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1920&q=80"
            alt="About Us"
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
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">About Luxe Haven</h1>
          <p className="text-xl md:text-2xl">A Legacy of Luxury and Excellence</p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="section-padding bg-white dark:bg-luxury-darkGray">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-luxury-gold">
            Our Story
          </h2>
          <p className="text-lg leading-relaxed mb-6">
            Founded in 2009, Luxe Haven has been a beacon of luxury hospitality, offering guests an unparalleled experience that combines timeless elegance with modern sophistication. Our journey began with a simple vision: to create a sanctuary where every guest feels like royalty.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Nestled in the heart of paradise, our hotel has become synonymous with exceptional service, exquisite accommodations, and unforgettable memories. Each corner of Luxe Haven tells a story of craftsmanship, attention to detail, and a commitment to excellence that has earned us recognition worldwide.
          </p>
          <p className="text-lg leading-relaxed">
            Today, we continue to set the standard for luxury hospitality, blending traditional values with innovative amenities to ensure that every stay is nothing short of extraordinary.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section ref={ref} className="section-padding bg-luxury-dark text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 text-luxury-gold mx-auto mb-4" />
                <div className="text-4xl font-bold text-luxury-gold mb-2">
                  {isInView && <Counter end={stat.value} />}
                  {stat.suffix}
                </div>
                <p className="text-gray-300">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-16 text-center text-luxury-gold">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellence',
                description: 'We strive for perfection in every detail, ensuring that each guest experience exceeds expectations.'
              },
              {
                title: 'Integrity',
                description: 'Honesty and transparency guide our relationships with guests, partners, and team members.'
              },
              {
                title: 'Innovation',
                description: 'We continuously evolve, embracing new ideas while honoring timeless traditions of hospitality.'
              }
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="p-8 glass-effect rounded-lg text-center"
              >
                <h3 className="text-2xl font-bold mb-4 text-luxury-gold">{value.title}</h3>
                <p className="leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
