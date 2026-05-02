import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-purple-600 dark:bg-purple-900 border-t border-purple-500 dark:border-purple-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <img src="/logo.png" alt="Ratala IT Solutions Logo" className="h-16 w-auto object-contain bg-white rounded-lg p-1" />
            </Link>
            <p className="text-purple-100 mt-4 leading-relaxed">
              Innovative IT Solutions for Modern Businesses. We deliver scalable, secure, and user-friendly digital systems to power your growth.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-purple-200 hover:text-white transition-colors">
                Facebook
              </a>
              <a href="#" className="text-purple-200 hover:text-white transition-colors">
                Twitter
              </a>
              <a href="#" className="text-purple-200 hover:text-white transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-purple-200 hover:text-white transition-colors">
                Instagram
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-purple-100 hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-6">Our Services</h3>
            <ul className="space-y-3">
              {['Hospitality System', 'School Management', 'Pharmacy Management', '3D AI Design Tool'].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-purple-100 hover:text-white transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-purple-100">
                <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <span>Town Planning Kirtipur,<br /> Kathmandu, 44600</span>
              </li>
              <li className="flex items-center gap-3 text-purple-100">
                <Phone className="w-5 h-5 text-white flex-shrink-0" />
                <span>+977-9864326842</span>
              </li>
              <li className="flex items-center gap-3 text-purple-100">
                <Mail className="w-5 h-5 text-white flex-shrink-0" />
                <span>info@ratalaitsolution.com</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-purple-500 dark:border-purple-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-purple-200 text-sm">
            © {currentYear} Ratala IT Solutions. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-purple-200">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
