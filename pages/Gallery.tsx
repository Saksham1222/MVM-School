
import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { COLORS } from '../constants';
import { IMAGES } from '../assets/images';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = IMAGES.GALLERY;

  return (
    <div className="bg-white">
      <section className="py-24 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <h1 className="font-serif text-5xl font-bold mb-4">School Gallery</h1>
        <p className="text-gold font-bold tracking-widest uppercase" style={{ color: COLORS.accent }}>GLIMPSES OF MVM LIFE</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((url, i) => (
            <div key={i} className="group relative h-80 overflow-hidden rounded-2xl shadow-xl cursor-pointer" onClick={() => setSelectedImage(url)}>
              <img src={url} alt={`Gallery ${i}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <ZoomIn className="text-white" size={48} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} className="max-w-full max-h-full rounded-lg" alt="Full" />
          <button className="absolute top-8 right-8 text-white"><X size={48} /></button>
        </div>
      )}
    </div>
  );
};

export default Gallery;
