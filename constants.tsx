
import React from 'react';
import { BookOpen, Users, ShieldCheck, Laptop, Microscope, Library, Music, Palette } from 'lucide-react';
import { IMAGES } from './assets/images';

export const COLORS = {
  primary: '#800000', // Rich Maroon
  accent: '#DAA520',  // Saffron Gold
  white: '#FFFFFF',
  lightGrey: '#F8F8F8',
  softBeige: '#FFF9EB'
};

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Academics', path: '/academics' },
  { name: 'Admissions', path: '/admissions' },
  { name: 'Facilities', path: '/facilities' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'News & Events', path: '/news' },
  { name: 'Contact Us', path: '/contact' }
];

export const SCHOOL_INFO = {
  name: "Malviya Vidya Mandir",
  abbreviation: "MVM",
  address: "4/7, Vivekanand Nagar, Nehru Nagar III, Nehru Nagar, Ghaziabad, Uttar Pradesh – 201002, India",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Malviya+Vidya+Mandir+School+Ghaziabad+Nehru+Nagar",
  phone: "+91 9891066222",
  email: "mvmschoolgzb@gmail.com",
  socials: {
    facebook: "https://www.facebook.com/people/Mvm-School/61570742475322/",
    instagram: "https://www.instagram.com/mvm_school_gzb?igsh=MWYyejhvaGFwOTV4dQ==",
    whatsapp: "https://wa.me/919891066222"
  }
};

export const HERO_IMAGES = IMAGES.HERO;

export const QUICK_HIGHLIGHTS = [
  { icon: <BookOpen className="w-8 h-8" />, title: "Quality Education", desc: "Nursery to Class 8 holistic learning environment." },
  { icon: <Palette className="w-8 h-8" />, title: "Smart Classes", desc: "Digital boards and interactive pedagogical tools." },
  { icon: <Users className="w-8 h-8" />, title: "Experienced Faculty", desc: "Qualified educators dedicated to child growth." },
  { icon: <ShieldCheck className="w-8 h-8" />, title: "Values Based", desc: "Traditional Indian values with a modern touch." }
];

export const FACILITIES = [
  { id: 1, title: 'Smart Classrooms', icon: <Laptop />, desc: 'Interactive boards and digital resources in every classroom.', img: IMAGES.FACILITIES.SMART_CLASS },
  { id: 2, title: 'Science & Computer Labs', icon: <Microscope />, desc: 'Well-equipped laboratories for practical hands-on experience.', img: IMAGES.FACILITIES.SCIENCE_LAB },
  { id: 3, title: 'Library', icon: <Library />, desc: 'A vast collection of books, journals, and reference materials.', img: IMAGES.FACILITIES.LIBRARY },
  { id: 4, title: 'Sports & Co-curricular', icon: <Music />, desc: 'Focus on physical fitness, arts, and cultural activities.', img: IMAGES.FACILITIES.SPORTS }
];
