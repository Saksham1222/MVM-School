
import React from 'react';
import { BookOpen, Award, Layers, Search } from 'lucide-react';
import { COLORS } from '../constants';

const Academics: React.FC = () => {
  return (
    <div className="bg-white">
      <section className="py-24 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <h1 className="font-serif text-5xl font-bold mb-4">Academic Excellence</h1>
        <p className="text-gold font-bold tracking-widest uppercase" style={{ color: COLORS.accent }}>NURTURING POTENTIAL FROM NURSERY TO CLASS 8</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {["Pre-Primary", "Primary", "Middle School"].map((level, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center">
              <h3 className="text-2xl font-bold mb-4 text-maroon" style={{ color: COLORS.primary }}>{level}</h3>
              <p className="text-gray-600 mb-6">Innovative, activity-based curriculum following the NEP framework for holistic foundation.</p>
              <ul className="text-left space-y-2 text-sm font-semibold">
                <li className="flex items-center"><span className="text-gold mr-2">◈</span> Conceptual Learning</li>
                <li className="flex items-center"><span className="text-gold mr-2">◈</span> Skill Development</li>
                <li className="flex items-center"><span className="text-gold mr-2">◈</span> Value Education</li>
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Academics;
