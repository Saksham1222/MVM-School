
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, COLORS } from '../constants';
import { IMAGES } from '../assets/images';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav 
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-1' : 'bg-white py-3 border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center space-x-3 group shrink-0">
            <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
               <img 
                 src={IMAGES.LOGO} 
                 alt="MVM School Logo" 
                 className="w-full h-full object-contain"
                 style={{ mixBlendMode: 'multiply' }}
               />
            </div>
            <div className="flex flex-col whitespace-nowrap">
              <span className="text-maroon font-serif font-bold text-lg md:text-2xl leading-none group-hover:text-gold transition-colors duration-300" style={{ color: COLORS.primary }}>
                MALVIYA VIDYA MANDIR
              </span>
              <span className="text-gold text-[10px] md:text-[11px] font-black tracking-[0.25em] uppercase mt-1" style={{ color: COLORS.accent }}>
                GHAZIABAD
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-sm font-bold transition-all duration-300 relative group whitespace-nowrap ${
                  isActive(link.path) ? 'text-maroon' : 'text-gray-600 hover:text-maroon'
                }`}
                style={{ color: isActive(link.path) ? COLORS.primary : '' }}
              >
                {link.name}
                <span 
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-gold transform origin-left transition-transform duration-300 ${
                    isActive(link.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                  style={{ backgroundColor: COLORS.accent }}
                ></span>
              </Link>
            ))}
            <Link
              to="/admissions"
              className="ml-4 px-6 py-2.5 bg-maroon text-white text-xs font-black uppercase tracking-widest rounded-full shadow-lg hover:shadow-maroon/30 hover:-translate-y-0.5 transition-all whitespace-nowrap"
              style={{ backgroundColor: COLORS.primary }}
            >
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-700 hover:text-maroon transition-colors"
              style={{ color: isOpen ? COLORS.primary : '' }}
            >
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`lg:hidden fixed inset-0 z-40 bg-white transition-transform duration-500 ease-in-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: scrolled ? '88px' : '104px' }}
      >
        <div className="px-8 py-10 space-y-6 overflow-y-auto max-h-[calc(100vh-100px)]">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block text-2xl font-serif font-bold border-b border-gray-50 pb-5 transition-colors whitespace-nowrap ${
                isActive(link.path) ? 'text-maroon' : 'text-gray-800'
              }`}
              style={{ color: isActive(link.path) ? COLORS.primary : '' }}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/admissions"
            onClick={() => setIsOpen(false)}
            className="block w-full text-center py-5 bg-maroon text-white font-black rounded-2xl shadow-2xl mt-8 uppercase tracking-widest whitespace-nowrap"
            style={{ backgroundColor: COLORS.primary }}
          >
            Start Admission
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
