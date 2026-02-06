
import React from 'react';
import { Laptop, Microscope, Library, Music, ShieldCheck, HeartPulse } from 'lucide-react';
import { COLORS } from '../constants';

const Facilities: React.FC = () => {
  const facilityItems = [
    {
      title: "Smart Classrooms",
      icon: <Laptop size={48} />,
      img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800",
      desc: "Our classrooms are equipped with modern interactive smart boards and digital resources to foster an engaging learning environment.",
      features: ["Interactive Boards", "E-Learning Resources", "Creative Wall Displays", "Ergonomic Seating"]
    },
    {
      title: "Science & Computer Labs",
      icon: <Microscope size={48} />,
      img: "https://xsxws1v77v.ufs.sh/f/6QrdUP74xy2v5XahWQxh8FYRJO6H1vIBpTr7asjPQ9fw20Ab",
      desc: "Well-equipped laboratories for practical hands-on experience in science and modern computer skills.",
      features: ["Hands-on Experiments", "Individual Workstations", "Latest Hardware", "Supervised Access"]
    },
    {
      title: "Library",
      icon: <Library size={48} />,
      img: "https://xsxws1v77v.ufs.sh/f/6QrdUP74xy2vlx9dGb8yd16SR5PMtnsTxzcNpOeD4VCfYE3w",
      desc: "A quiet sanctuary housing a diverse collection of books to encourage reading and research from a young age.",
      features: ["Diverse Book Collection", "Reading Area", "Reference Section", "Journals"]
    },
    {
      title: "Sports & Co-curricular",
      icon: <Music size={48} />,
      img: "https://xsxws1v77v.ufs.sh/f/6QrdUP74xy2vtJlKvDFFO3AloHwDJ2Lfihmxan7R15PjV6eG",
      desc: "Focus on physical fitness, arts, and cultural activities to ensure holistic development.",
      features: ["Professional Coaching", "Annual Events", "Music & Dance", "Sports Ground"]
    }
  ];

  return (
    <div className="bg-white">
      <section className="py-24 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <h1 className="font-serif text-5xl font-bold mb-4">Infrastructure & Facilities</h1>
        <p className="text-gold font-bold tracking-widest uppercase" style={{ color: COLORS.accent }}>PREMIUM CAMPUS FOR HOLISTIC GROWTH</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="space-y-24">
          {facilityItems.map((facility, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
              <div className="lg:w-1/2 group relative overflow-hidden rounded-[3rem] shadow-2xl">
                 <img src={facility.img} alt={facility.title} className="w-full h-[400px] object-cover" />
              </div>
              <div className="lg:w-1/2 space-y-6">
                <h2 className="text-maroon font-serif text-4xl font-bold" style={{ color: COLORS.primary }}>{facility.title}</h2>
                <p className="text-gray-700 text-lg leading-relaxed">{facility.desc}</p>
                <div className="grid grid-cols-2 gap-4">
                  {facility.features.map((feature, fIdx) => (
                    <div key={fIdx} className="bg-gray-50 p-4 rounded-xl border-l-4 border-gold" style={{ borderLeftColor: COLORS.accent }}>
                      <span className="font-bold text-gray-800 text-sm uppercase">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Facilities;
