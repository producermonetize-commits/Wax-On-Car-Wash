
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 border-b border-gray-700 pb-12">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="inline-block group">
              <Logo size={80} className="transition-transform duration-300 group-hover:scale-105" />
            </Link>
            <p className="text-gray-400 leading-relaxed text-sm max-w-xs">
              Exceptional quality and meticulous attention to detail. We treat every vehicle with the care it deserves.
            </p>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h4 className="text-lg font-heading font-semibold text-brand-gold tracking-wide uppercase text-sm mb-6">Connect</h4>
            <div className="flex items-start space-x-3 group">
              <MapPin className="w-5 h-5 text-brand-gold flex-shrink-0 mt-1" />
              <span className="text-gray-400 text-sm group-hover:text-white transition-colors">{CONTACT_INFO.address}</span>
            </div>
            <div className="flex items-center space-x-3 group">
              <Phone className="w-5 h-5 text-brand-gold flex-shrink-0" />
              <span className="text-gray-400 text-sm group-hover:text-white transition-colors">{CONTACT_INFO.phone}</span>
            </div>
            <div className="flex items-center space-x-3 group">
              <Mail className="w-5 h-5 text-brand-gold flex-shrink-0" />
              <span className="text-gray-400 text-sm group-hover:text-white transition-colors">{CONTACT_INFO.email}</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-heading font-semibold text-brand-gold tracking-wide uppercase text-sm mb-6">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-white text-sm transition-colors">About Our Story</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white text-sm transition-colors">Service Offerings</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} Wax-On Auto Detailing. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Built with pride in Worcester, South Africa.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
