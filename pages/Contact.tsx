
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle, Clock, ChevronDown } from 'lucide-react';
import { SCHOOL_INFO, COLORS } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubjectDropdownOpen, setIsSubjectDropdownOpen] = useState(false);
  const subjectOptions = [
    'General Inquiry',
    'Admission Question',
    'Student Performance',
    'Feedback/Suggestion'
  ];

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setFormData({ ...formData, phone: value });
  };

  const handleNameInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    setFormData({ ...formData, name: value });
  };

  const selectSubject = (subject: string) => {
    setFormData({ ...formData, subject });
    setIsSubjectDropdownOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact Form:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <h1 className="font-serif text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-gold font-bold tracking-widest uppercase" style={{ color: COLORS.accent }}>WE ARE HERE TO HELP</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Info & Map */}
          <div className="space-y-10">
            <div>
              <h2 className="text-maroon font-serif text-4xl font-bold mb-6" style={{ color: COLORS.primary }}>Get in Touch</h2>
              <p className="text-gray-600 mb-10 leading-relaxed text-lg">
                Have a question about admissions, academics, or school activities? Our administrative office is ready to assist you during school hours.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-softBeige text-maroon rounded-full flex items-center justify-center shrink-0 border border-gold/30" style={{ color: COLORS.primary, backgroundColor: COLORS.softBeige }}>
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Our Location</h4>
                    <p className="text-gray-600">{SCHOOL_INFO.address}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-softBeige text-maroon rounded-full flex items-center justify-center shrink-0 border border-gold/30" style={{ color: COLORS.primary, backgroundColor: COLORS.softBeige }}>
                    <Phone />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Phone Numbers</h4>
                    <p className="text-gray-600">{SCHOOL_INFO.phone}</p>
                    <p className="text-xs text-gray-400">Available: Mon-Sat, 8:00 AM - 2:00 PM</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-softBeige text-maroon rounded-full flex items-center justify-center shrink-0 border border-gold/30" style={{ color: COLORS.primary, backgroundColor: COLORS.softBeige }}>
                    <Mail />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Email Addresses</h4>
                    <p className="text-gray-600">{SCHOOL_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-softBeige text-maroon rounded-full flex items-center justify-center shrink-0 border border-gold/30" style={{ color: COLORS.primary, backgroundColor: COLORS.softBeige }}>
                    <Clock />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">Visiting Hours</h4>
                    <p className="text-gray-600">Monday - Saturday: 8:30 AM to 12:30 PM (With appointment)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="h-80 w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white grayscale hover:grayscale-0 transition-all duration-500">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.5947726356973!2d77.44754301508282!3d28.649377982410385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf1b700000001%3A0x6a0c0c0c0c0c0c0c!2zNC83LCBWaXZla2FuYW5kIE5hZ2FyLCBOZWhydSBOYWdhciBJSUksIE5laHJ1IE5hZ2FyLCBHaGF6aWFiYWQsIFV0dGFyIFByYWRlc2ggMjAxMDAyLCBJbmRpYQ!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="School Location Map"
               ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
            <h3 className="font-serif text-3xl font-bold mb-6 text-maroon" style={{ color: COLORS.primary }}>Send a Message</h3>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 animate-scale-in">
                <CheckCircle size={64} className="text-green-500" />
                <h4 className="text-2xl font-bold">Message Sent!</h4>
                <p className="text-gray-600">We appreciate your interest. Our team will get back to you within 24-48 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-2 focus:ring-maroon focus:border-maroon focus:outline-none transition-all" 
                    onChange={handleNameInput}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                    <input 
                      type="email" required 
                      className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-2 focus:ring-maroon focus:border-maroon focus:outline-none transition-all" 
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="example@mail.com"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Phone Number</label>
                    <input 
                      type="tel" 
                      required 
                      pattern="[0-9]{10}"
                      maxLength={10}
                      inputMode="numeric"
                      title="Please enter a valid 10-digit phone number"
                      className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-2 focus:ring-maroon focus:border-maroon focus:outline-none transition-all" 
                      value={formData.phone}
                      onChange={handlePhoneInput}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>
                
                {/* Custom Subject Dropdown */}
                <div className="space-y-1 relative">
                  <label className="text-sm font-bold text-gray-700">Subject</label>
                  <button 
                    type="button"
                    onClick={() => setIsSubjectDropdownOpen(!isSubjectDropdownOpen)}
                    className={`w-full flex justify-between items-center px-4 py-3 border-2 border-gray-100 rounded-lg transition-all focus:ring-2 focus:ring-blue-500 text-left ${isSubjectDropdownOpen ? 'ring-2 ring-blue-500 border-blue-500' : ''}`}
                  >
                    <span>{formData.subject}</span>
                    <ChevronDown size={20} className={`text-gray-400 transition-transform duration-300 ${isSubjectDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isSubjectDropdownOpen && (
                    <div className="absolute z-[60] mt-1 w-full bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 py-3 overflow-hidden animate-in fade-in zoom-in duration-200">
                      {subjectOptions.map((opt) => (
                        <div 
                          key={opt}
                          onClick={() => selectSubject(opt)}
                          className="px-6 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors"
                        >
                          {opt}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700">Message</label>
                  <textarea 
                    rows={5} required
                    className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:ring-2 focus:ring-maroon focus:border-maroon focus:outline-none transition-all"
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full py-4 bg-maroon text-white font-bold rounded-lg shadow-xl hover:bg-opacity-90 hover:-translate-y-1 transition-all flex items-center justify-center space-x-2 text-lg"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  <Send size={20} />
                  <span>Send Message Now</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
