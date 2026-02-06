
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ArrowRight, BookOpen, Award, CheckCircle, Palette, Sparkles } from 'lucide-react';
import { HERO_IMAGES, QUICK_HIGHLIGHTS, FACILITIES, COLORS } from '../constants';
import { IMAGES } from '../assets/images';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[95vh] min-h-[700px] overflow-hidden">
        {HERO_IMAGES.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${
              idx === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent z-10"></div>
            <img src={img} alt={`MVM Banner ${idx + 1}`} className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[10000ms]" />
          </div>
        ))}

        <div className="relative z-20 h-full flex items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-48">
          <div className="max-w-4xl space-y-10 animate-fade-in-up">
            <div className="inline-flex items-center space-x-3 bg-white/10 px-5 py-2.5 rounded-full border border-white/20 backdrop-blur-md">
               <Sparkles className="text-gold animate-pulse" size={18} style={{ color: COLORS.accent }} />
               <span className="text-white font-black tracking-[0.2em] uppercase text-xs">
                Registration Open for 2026-27
               </span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-white font-serif text-5xl md:text-8xl font-bold leading-[1.1]">
                Inspired by <br />
                <span className="text-gold italic drop-shadow-2xl" style={{ color: COLORS.accent }}>Knowledge & Values</span>
              </h1>
              <p className="text-white/80 text-lg md:text-2xl max-w-2xl font-medium leading-relaxed">
                Welcome to Malviya Vidya Mandir (MVM) School, Ghaziabad. We nurture minds from Nursery to Class 8 with a focus on holistic development.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6 pt-6">
              <Link to="/admissions" className="w-full sm:w-auto px-12 py-5 bg-maroon text-white font-black rounded-full shadow-2xl hover:scale-105 hover:shadow-maroon/40 transition-all flex items-center justify-center text-xl uppercase tracking-widest" style={{ backgroundColor: COLORS.primary }}>
                Apply Now <ChevronRight className="ml-2" />
              </Link>
              <Link to="/about" className="w-full sm:w-auto px-12 py-5 border-2 border-white/30 text-white font-black rounded-full hover:bg-white hover:text-maroon hover:border-white transition-all text-center text-xl backdrop-blur-sm uppercase tracking-widest">
                Our Story
              </Link>
            </div>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 flex space-x-4">
          {HERO_IMAGES.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setCurrentSlide(i)}
              className={`h-2 rounded-full transition-all duration-500 ${currentSlide === i ? 'w-12 bg-gold' : 'w-4 bg-white/20 hover:bg-white/50'}`}
              style={{ backgroundColor: currentSlide === i ? COLORS.accent : '' }}
            />
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="relative z-30 -mt-24 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {QUICK_HIGHLIGHTS.map((h, i) => (
            <div key={i} className="bg-white p-12 rounded-[2.5rem] shadow-2xl border-t-8 border-gold group hover:-translate-y-4 transition-all duration-500 flex flex-col items-center text-center" style={{ borderTopColor: COLORS.accent }}>
              <div className="w-20 h-20 bg-softBeige rounded-3xl flex items-center justify-center text-maroon mb-8 group-hover:bg-maroon group-hover:text-white group-hover:rotate-12 transition-all duration-500" style={{ color: COLORS.primary }}>
                {h.icon}
              </div>
              <h3 className="font-serif font-bold text-2xl mb-4 text-gray-900 leading-tight">{h.title}</h3>
              <p className="text-gray-600 text-base leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-40 px-4 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col lg:flex-row items-center gap-24">
          <div className="lg:w-1/2 relative">
             <div className="absolute -top-16 -left-16 w-64 h-64 bg-maroon/5 rounded-full blur-[100px]"></div>
             <div className="relative z-10 p-6 border-2 border-gray-100 rounded-[4rem] shadow-2xl bg-white/50 backdrop-blur-sm">
               <img src={IMAGES.ABOUT.STORY_PREVIEW} alt="MVM Spirit" className="rounded-[3rem] shadow-2xl transition-all duration-700" />
             </div>
          </div>
          <div className="lg:w-1/2 space-y-10">
            <div className="space-y-6">
              <h4 className="text-gold font-black tracking-[0.4em] uppercase text-sm flex items-center" style={{ color: COLORS.accent }}>
                <span className="w-10 h-px bg-gold mr-4"></span> The MVM Ethos
              </h4>
              <h2 className="text-maroon font-serif text-5xl md:text-7xl font-bold leading-tight" style={{ color: COLORS.primary }}>
                Character & Excellence
              </h2>
              <div className="w-28 h-2 bg-gold rounded-full" style={{ backgroundColor: COLORS.accent }}></div>
            </div>
            <div className="space-y-6 text-gray-700 text-xl leading-relaxed">
              <p>
                Inspired by modern academic standards and deep-rooted Indian values, Malviya Vidya Mandir is dedicated to the holistic growth of students. Our mission is to combine tradition with critical thinking for the 21st century.
              </p>
              <p className="text-gray-600 text-lg">
                For over a decade, we have been a beacon of educational excellence in Ghaziabad, fostering an environment where every child is treated as a unique learner.
              </p>
            </div>
            <div className="pt-8">
              <Link to="/about" className="inline-flex items-center text-maroon font-black group text-xl border-b-4 border-gold pb-2 hover:text-gold transition-all" style={{ color: COLORS.primary }}>
                Explore Our Legacy <ArrowRight className="ml-3 group-hover:translate-x-3 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities Preview */}
      <section className="py-40 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-24 space-y-6">
            <h4 className="text-gold font-black tracking-widest uppercase text-sm" style={{ color: COLORS.accent }}>Our Campus</h4>
            <h2 className="text-maroon font-serif text-5xl md:text-6xl font-bold" style={{ color: COLORS.primary }}>Infrastructure</h2>
            <div className="w-32 h-1.5 bg-gold mx-auto rounded-full" style={{ backgroundColor: COLORS.accent }}></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {FACILITIES.map((f) => (
              <div key={f.id} className="group relative bg-white rounded-[3rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full">
                <div className="h-72 overflow-hidden relative">
                  <img src={f.img} alt={f.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                </div>
                <div className="p-10 flex-grow space-y-6">
                  <div className="w-14 h-14 bg-softBeige rounded-2xl flex items-center justify-center text-maroon shadow-inner" style={{ color: COLORS.primary }}>
                    {f.icon}
                  </div>
                  <h3 className="font-serif font-bold text-2xl group-hover:text-maroon transition-colors" style={{ color: COLORS.primary }}>{f.title}</h3>
                  <p className="text-gray-600 text-base leading-relaxed line-clamp-3">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
