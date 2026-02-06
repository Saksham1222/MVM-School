
import React from 'react';
import { Facebook, Instagram } from 'lucide-react';
import { SCHOOL_INFO, COLORS } from '../constants';

const FloatingSocials: React.FC = () => {
  const socials = [
    {
      name: 'Facebook',
      icon: <Facebook size={22} />,
      link: SCHOOL_INFO.socials.facebook,
      hoverBg: '#1877F2'
    },
    {
      name: 'Instagram',
      icon: <Instagram size={22} />,
      link: SCHOOL_INFO.socials.instagram,
      hoverBg: '#E4405F'
    },
    {
      name: 'WhatsApp',
      icon: (
        <svg 
          viewBox="0 0 24 24" 
          width="24" 
          height="24" 
          fill="currentColor"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.396.015 12.03c0 2.12.553 4.189 1.602 6.06L0 24l6.12-1.605a11.78 11.78 0 005.925 1.586h.005c6.635 0 12.032-5.396 12.035-12.031a11.77 11.77 0 00-3.53-8.506" />
        </svg>
      ),
      link: SCHOOL_INFO.socials.whatsapp,
      hoverBg: '#25D366'
    }
  ];

  return (
    <div className="fixed left-0 top-1/2 -translate-y-1/2 z-[60] flex flex-col space-y-3">
      {socials.map((social) => (
        <a
          key={social.name}
          href={social.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center bg-white shadow-2xl border-y border-r border-gray-100 p-3.5 first:rounded-tr-2xl last:rounded-br-2xl transition-all duration-300 hover:pr-5"
          title={social.name}
        >
          <span 
            className="transition-all duration-300 group-hover:scale-125"
            style={{ color: COLORS.primary }}
          >
            {social.icon}
          </span>
          <div className="absolute left-full ml-4 px-3 py-1.5 bg-gray-900 text-white text-[10px] font-black tracking-widest uppercase rounded-lg opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-xl">
            {social.name}
          </div>
          {/* Active indicator bar */}
          <div 
            className="absolute left-0 top-0 bottom-0 w-1 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-center"
            style={{ backgroundColor: social.hoverBg }}
          />
        </a>
      ))}
    </div>
  );
};

export default FloatingSocials;
