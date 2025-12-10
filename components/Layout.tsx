import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, Phone, Mail, MapPin, Youtube, MessageCircle } from 'lucide-react';
import { PERSONAL_DETAILS } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Services', href: '/services' },
    { name: 'Resume', href: '/resume' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <Link to="/" className="flex flex-col">
                <span className="font-heading font-bold text-2xl text-primary-900 tracking-tight">
                  ER. SHIVA BHANDARI
                </span>
                <span className="text-xs text-primary-600 font-semibold tracking-widest uppercase">
                  Civil Engineer
                </span>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'text-primary-600 border-b-2 border-primary-600'
                      : 'text-slate-600 hover:text-primary-900'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-primary-900 text-white px-5 py-2.5 rounded-sm text-sm font-bold hover:bg-primary-800 transition-colors shadow-lg shadow-primary-900/20"
              >
                Get In Touch
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-primary-900 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium ${
                    isActive(item.href)
                      ? 'bg-primary-50 text-primary-600'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-primary-900'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-xl font-heading font-bold">Er. Shiva Bhandari</h3>
              <p className="text-primary-100 text-sm leading-relaxed max-w-xs">
                Dedicated Civil Engineer and Educator committed to building resilient infrastructure and shaping the next generation of engineers.
              </p>
              <div className="flex space-x-4">
                <a href={PERSONAL_DETAILS.linkedin} target="_blank" rel="noreferrer" className="text-primary-100 hover:text-white transition-colors">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" className="text-primary-100 hover:text-white transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
                 <a href={`https://wa.me/${PERSONAL_DETAILS.phone.replace(/\s+/g, '')}`} className="text-primary-100 hover:text-white transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary-500 mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {navigation.slice(0, 4).map((item) => (
                  <li key={item.name}>
                    <Link to={item.href} className="text-primary-100 hover:text-white text-sm transition-colors">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-primary-500 mb-4">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <MapPin className="h-5 w-5 text-primary-500 mr-3 mt-0.5" />
                  <span className="text-primary-100 text-sm">{PERSONAL_DETAILS.location}</span>
                </li>
                <li className="flex items-center">
                  <Mail className="h-5 w-5 text-primary-500 mr-3" />
                  <a href={`mailto:${PERSONAL_DETAILS.email}`} className="text-primary-100 hover:text-white text-sm">
                    {PERSONAL_DETAILS.email}
                  </a>
                </li>
                <li className="flex items-center">
                  <Phone className="h-5 w-5 text-primary-500 mr-3" />
                  <a href={`tel:${PERSONAL_DETAILS.phone}`} className="text-primary-100 hover:text-white text-sm">
                    {PERSONAL_DETAILS.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-primary-100 text-sm">
              &copy; {new Date().getFullYear()} Er. Shiva Bhandari. All rights reserved.
            </p>
            <p className="text-primary-800 text-xs mt-2 md:mt-0">
              Designed for Excellence
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;