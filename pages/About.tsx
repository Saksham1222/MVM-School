
import React from 'react';
import { Target, Eye, ShieldCheck, Heart } from 'lucide-react';
import { COLORS } from '../constants';
import { IMAGES } from '../assets/images';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-24 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <h1 className="font-serif text-5xl font-bold mb-4">About Our School</h1>
        <p className="text-gold font-bold tracking-widest uppercase" style={{ color: COLORS.accent }}>THE LEGACY OF MALVIYA VIDYA MANDIR</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
             <img src={IMAGES.ABOUT.CAMPUS_HISTORY} alt="MVM School Campus" className="rounded-2xl shadow-2xl border-4 border-gold/20" />
          </div>
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-maroon font-serif text-4xl font-bold" style={{ color: COLORS.primary }}>Our History & Vision</h2>
            <div className="w-16 h-1 bg-gold" style={{ backgroundColor: COLORS.accent }}></div>
            <p className="text-gray-700 leading-relaxed text-lg">
              Malviya Vidya Mandir (MVM) was founded with a vision to provide quality education that respects culture while embracing modern global standards. Located in the heart of Ghaziabad, MVM offers holistic schooling from Nursery to Class 8.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our mission is to foster character, integrity, and intellectual curiosity in every child, preparing them for a bright and successful future.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-12 rounded-2xl shadow-xl border-l-8 border-gold" style={{ borderLeftColor: COLORS.accent }}>
            <div className="flex items-center space-x-4 mb-6">
              <Eye className="text-maroon" size={40} style={{ color: COLORS.primary }} />
              <h3 className="font-serif font-bold text-3xl">Our Vision</h3>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed italic">
              "To be a beacon of excellence in education, fostering a community of learners who are intellectually curious and morally upright."
            </p>
          </div>
          <div className="bg-white p-12 rounded-2xl shadow-xl border-l-8 border-maroon" style={{ borderLeftColor: COLORS.primary }}>
            <div className="flex items-center space-x-4 mb-6">
              <Target className="text-gold" size={40} style={{ color: COLORS.accent }} />
              <h3 className="font-serif font-bold text-3xl">Our Mission</h3>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              We aim to provide a safe, stimulating environment that integrates traditional values with innovative teaching methodologies.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
