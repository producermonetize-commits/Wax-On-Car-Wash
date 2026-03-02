
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-28">
          {/* Left side desktop links */}
          <div className="hidden md:flex space-x-8 w-1/3">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-gold ${
                  isActive(link.path) ? 'text-brand-gold' : 'text-brand-charcoal'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </div>

          {/* Centered Logo */}
          <div className="flex-shrink-0 flex flex-col items-center justify-center w-full md:w-1/3">
            <Link to="/" className="flex flex-col items-center group">
              <Logo size={100} className="transition-transform duration-300 group-hover:scale-110" />
            </Link>
          </div>

          {/* Right side desktop links */}
          <div className="hidden md:flex justify-end space-x-8 w-1/3">
            {navLinks.slice(2).map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-gold ${
                  isActive(link.path) ? 'text-brand-gold' : 'text-brand-charcoal'
                }`}
              >
                {link.name.toUpperCase()}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden absolute right-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-navy hover:text-brand-gold p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6 space-y-4 absolute top-28 left-0 w-full shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block text-sm font-medium tracking-wide py-2 ${
                isActive(link.path) ? 'text-brand-gold' : 'text-brand-charcoal'
              }`}
            >
              {link.name.toUpperCase()}
            </Link>
          ))}
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-brand-navy text-white py-3 rounded text-sm font-semibold tracking-wider hover:bg-brand-gold transition-colors"
          >
            CALL TO BOOK
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
