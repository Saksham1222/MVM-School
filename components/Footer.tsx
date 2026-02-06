
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin, Send } from 'lucide-react';
import { COLORS, SCHOOL_INFO, NAV_LINKS } from '../constants';
import { IMAGES } from '../assets/images';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1A0000] text-white pt-24 pb-12" style={{ backgroundColor: '#1A0000' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center space-x-4 group">
              <div className="relative w-20 h-20 flex items-center justify-center bg-white rounded-2xl p-2 shadow-xl border-2 border-gold overflow-hidden" style={{ borderColor: COLORS.accent }}>
                <img 
                  src={IMAGES.LOGO} 
                  alt="MVM Logo" 
                  className="w-full h-full object-contain"
                  style={{ mixBlendMode: 'multiply' }}
                />
              </div>
              <span className="font-serif font-bold text-2xl leading-tight group-hover:text-gold transition-colors whitespace-nowrap" style={{ color: COLORS.white }}>
                Malviya <br /> Vidya Mandir
              </span>
            </Link>
            <p className="text-gray-400 text-lg leading-relaxed font-medium">
              A sacred center for learning where wisdom, culture, and innovation converge to shape the brilliant minds of tomorrow.
            </p>
            <div className="flex space-x-5">
              {[
                { icon: <Facebook size={24} />, link: SCHOOL_INFO.socials.facebook },
                { icon: <Instagram size={24} />, link: SCHOOL_INFO.socials.instagram }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-gold hover:text-maroon transition-all duration-300 border border-white/10"
                  style={{ color: 'inherit' }}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:pl-8">
            <h3 className="font-serif font-bold text-2xl mb-10 flex items-center whitespace-nowrap">
              Quick Links <span className="w-8 h-0.5 bg-gold ml-4" style={{ backgroundColor: COLORS.accent }}></span>
            </h3>
            <ul className="grid grid-cols-1 gap-5">
              {NAV_LINKS.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-gold hover:translate-x-2 transition-all inline-flex items-center text-lg whitespace-nowrap">
                    <span className="mr-3 opacity-30 text-gold" style={{ color: COLORS.accent }}>◈</span> {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif font-bold text-2xl mb-10 flex items-center whitespace-nowrap">
              Our Campus <span className="w-8 h-0.5 bg-gold ml-4" style={{ backgroundColor: COLORS.accent }}></span>
            </h3>
            <ul className="space-y-7">
              <li className="flex items-start">
                <a 
                  href={SCHOOL_INFO.mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-start group focus:outline-none"
                >
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mr-5 group-hover:bg-maroon transition-all border border-white/10 shrink-0">
                    <MapPin size={22} className="text-gold" style={{ color: COLORS.accent }} />
                  </div>
                  <span className="text-gray-400 text-base leading-relaxed group-hover:text-white transition-colors">{SCHOOL_INFO.address}</span>
                </a>
              </li>
              <li className="flex items-center">
                <a 
                  href={`tel:${SCHOOL_INFO.phone.replace(/\s+/g, '')}`} 
                  className="flex items-center group focus:outline-none"
                >
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mr-5 group-hover:bg-maroon transition-all border border-white/10 shrink-0">
                    <Phone size={22} className="text-gold" style={{ color: COLORS.accent }} />
                  </div>
                  <span className="text-gray-400 text-xl font-black whitespace-nowrap group-hover:text-white transition-colors">{SCHOOL_INFO.phone}</span>
                </a>
              </li>
              <li className="flex items-center">
                <a 
                  href={`mailto:${SCHOOL_INFO.email}`} 
                  className="flex items-center group focus:outline-none"
                >
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mr-5 group-hover:bg-maroon transition-all border border-white/10 shrink-0">
                    <Mail size={22} className="text-gold" style={{ color: COLORS.accent }} />
                  </div>
                  <span className="text-gray-400 text-base whitespace-nowrap group-hover:text-white transition-colors">{SCHOOL_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif font-bold text-2xl mb-10 flex items-center whitespace-nowrap">
              Newsletter <span className="w-8 h-0.5 bg-gold ml-4" style={{ backgroundColor: COLORS.accent }}></span>
            </h3>
            <p className="text-gray-400 mb-8 text-sm">Receive official announcements and seasonal newsletters from MVM.</p>
            <form className="relative group" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter email address" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-6 focus:outline-none focus:ring-2 focus:ring-gold text-white transition-all"
              />
              <button className="absolute right-2 top-2 w-12 h-12 bg-gold rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-xl">
                <Send size={20} className="text-maroon" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-6">
          <p className="whitespace-nowrap">© {new Date().getFullYear()} Malviya Vidya Mandir (MVM) School, Ghaziabad.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Compliance</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
          <p className="text-gold/50 font-black tracking-widest uppercase text-[9px] whitespace-nowrap" style={{ color: COLORS.accent + '80' }}>
            Temple of Learning • Ghaziabad
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
