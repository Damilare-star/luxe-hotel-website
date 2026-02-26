import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-luxury-darkGray text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-luxury-gold mb-4">
              LUXE HAVEN
            </h3>
            <p className="text-gray-300 mb-6">
              Where elegance meets tranquility. Experience luxury redefined.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-luxury-gold transition-colors cursor-pointer"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-luxury-gold transition-colors cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-full hover:bg-luxury-gold transition-colors cursor-pointer"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-luxury-gold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-luxury-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-luxury-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/rooms" className="text-gray-300 hover:text-luxury-gold transition-colors">
                  Rooms & Suites
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-luxury-gold transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-luxury-gold transition-colors">
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-luxury-gold">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Luxury Spa</li>
              <li>Fine Dining</li>
              <li>Wedding Events</li>
              <li>Business Conferences</li>
              <li>Airport Transfer</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-luxury-gold">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin size={20} className="text-luxury-gold mt-1 flex-shrink-0" />
                <span>123 Paradise Boulevard, Luxury District, Paradise Island</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone size={20} className="text-luxury-gold flex-shrink-0" />
                <a href="tel:+1234567890" className="hover:text-luxury-gold transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail size={20} className="text-luxury-gold flex-shrink-0" />
                <a href="mailto:info@luxehaven.com" className="hover:text-luxury-gold transition-colors">
                  info@luxehaven.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Luxe Haven. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
