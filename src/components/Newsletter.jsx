import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const Newsletter = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section ref={ref} className="section-padding bg-luxury-dark text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Mail className="w-16 h-16 text-luxury-gold mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-luxury-gold">
            Stay Connected
          </h2>
          <p className="text-lg mb-8 text-gray-300">
            Subscribe to receive exclusive offers and updates
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                disabled={submitted}
                className="flex-1 px-6 py-4 rounded bg-white/10 border border-white/20 focus:border-luxury-gold focus:outline-none transition-colors text-white placeholder-gray-400"
              />
              <button
                type="submit"
                disabled={submitted}
                className="btn-primary flex items-center gap-2 whitespace-nowrap"
              >
                {submitted ? (
                  <>
                    <Check size={20} />
                    Subscribed!
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-luxury-gold"
              >
                Thank you for subscribing!
              </motion.p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
