
import React from 'react';
import { Bell, Calendar, Megaphone, Star, ChevronRight } from 'lucide-react';
import { COLORS } from '../constants';

const NewsEvents: React.FC = () => {
  const upcomingEvents = [
    { date: "15 Aug", month: "2024", title: "Independence Day Celebration", type: "Cultural" },
    { date: "05 Sep", month: "2024", title: "Teacher's Day Special Assembly", type: "Academic" },
    { date: "14 Nov", month: "2024", title: "Annual Sports Meet - Zenith", type: "Sports" },
    { date: "24 Dec", month: "2024", title: "Winter Carnival & Christmas Fest", type: "Social" }
  ];

  const latestNews = [
    {
      id: 1,
      tag: "Notice",
      date: "24 July, 2024",
      title: "Revision of School Timings for Monsoon",
      desc: "Due to heavy rainfall forecasts, school timings will be from 8:30 AM to 1:30 PM for all classes until further notice."
    },
    {
      id: 2,
      tag: "Achievement",
      date: "18 July, 2024",
      title: "MVM Wins Inter-School Debate Competition",
      desc: "Proud to announce that our students secured the 1st runner-up trophy at the District level debate championship held last week."
    },
    {
      id: 3,
      tag: "Event",
      date: "10 July, 2024",
      title: "Parent-Teacher Meeting (PTM)",
      desc: "Scheduled for Classes Nursery to 8. We invite parents to discuss student progress and collect half-yearly reports."
    }
  ];

  const holidays = [
    { name: "Raksha Bandhan", date: "19 Aug" },
    { name: "Janmashtami", date: "26 Aug" },
    { name: "Gandhi Jayanti", date: "02 Oct" },
    { name: "Dussehra", date: "12 Oct" },
    { name: "Diwali Holidays", date: "31 Oct - 03 Nov" },
    { name: "Guru Nanak Jayanti", date: "15 Nov" }
  ];

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <h1 className="font-serif text-5xl font-bold mb-4">News & Announcements</h1>
        <p className="text-gold font-bold tracking-widest uppercase" style={{ color: COLORS.accent }}>STAY UPDATED WITH MVM</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main News Feed */}
          <div className="lg:col-span-2 space-y-12">
            <h2 className="text-maroon font-serif text-3xl font-bold flex items-center" style={{ color: COLORS.primary }}>
              <Megaphone className="mr-3" /> Latest Notices
            </h2>
            <div className="space-y-8">
              {latestNews.map(news => (
                <div key={news.id} className="bg-white border border-gray-100 shadow-lg rounded-2xl p-8 hover:shadow-2xl transition-all border-l-8 border-maroon" style={{ borderLeftColor: COLORS.primary }}>
                  <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-gold text-maroon text-xs font-bold rounded uppercase" style={{ backgroundColor: COLORS.accent, color: COLORS.primary }}>{news.tag}</span>
                    <span className="text-gray-400 text-sm font-semibold">{news.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 hover:text-maroon transition-colors cursor-pointer" style={{ color: COLORS.primary }}>{news.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-4">{news.desc}</p>
                  <button className="text-maroon font-bold flex items-center text-sm group" style={{ color: COLORS.primary }}>
                    Read Full Notice <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-12">
            {/* Upcoming Events */}
            <div className="bg-softBeige p-8 rounded-2xl shadow-xl border border-gold/20" style={{ backgroundColor: COLORS.softBeige }}>
              <h3 className="font-serif text-2xl font-bold mb-8 flex items-center border-b border-gold/30 pb-4" style={{ borderBottomColor: COLORS.accent + '4d' }}>
                <Calendar className="mr-3 text-maroon" style={{ color: COLORS.primary }} /> Upcoming Events
              </h3>
              <div className="space-y-6">
                {upcomingEvents.map((ev, i) => (
                  <div key={i} className="flex space-x-4">
                    <div className="bg-maroon text-white w-14 h-14 rounded-lg flex flex-col items-center justify-center shrink-0 font-bold" style={{ backgroundColor: COLORS.primary }}>
                      <span className="text-lg leading-none">{ev.date.split(' ')[0]}</span>
                      <span className="text-[10px] uppercase">{ev.date.split(' ')[1]}</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm leading-tight mb-1">{ev.title}</h4>
                      <span className="text-[10px] px-2 py-0.5 bg-maroon/10 text-maroon rounded font-bold uppercase" style={{ color: COLORS.primary }}>{ev.type}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Holiday List */}
            <div className="bg-white p-8 rounded-2xl shadow-xl border-t-4 border-maroon" style={{ borderTopColor: COLORS.primary }}>
              <h3 className="font-serif text-2xl font-bold mb-6 flex items-center">
                <Star className="mr-3 text-gold" style={{ color: COLORS.accent }} /> Holiday List 2024
              </h3>
              <div className="space-y-4">
                {holidays.map((h, i) => (
                  <div key={i} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                    <span className="text-gray-700 font-semibold">{h.name}</span>
                    <span className="text-maroon font-bold" style={{ color: COLORS.primary }}>{h.date}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[10px] text-gray-400 italic">* Subject to lunar visibility and government announcements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Annual Functions Callout */}
      <section className="py-20 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-4xl font-bold">Annual Function: Srijan</h2>
          <p className="text-lg text-gray-200 italic leading-relaxed">
            "Srijan" is our annual cultural extravaganza where every student gets a chance to showcase their talent on stage. It's a night of music, dance, and drama that celebrates the diversity and creativity of Malviya Vidya Mandir.
          </p>
          <div className="pt-4">
            <Link to="/gallery" className="px-8 py-3 bg-gold text-maroon font-bold rounded shadow-lg hover:bg-white transition-all" style={{ backgroundColor: COLORS.accent }}>
              View Last Year's Highlights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// Add explicit import for Link as I used it in the callout
import { Link } from 'react-router-dom';

export default NewsEvents;
