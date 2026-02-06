
import React, { useState, useRef } from 'react';
import { Send, Calendar, Info, CheckCircle, Download, ChevronDown } from 'lucide-react';
import { COLORS } from '../constants';

const Admissions: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    dateOfBirth: '',
    parentName: '',
    email: '',
    phone: '',
    classApplied: 'Nursery',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isClassDropdownOpen, setIsClassDropdownOpen] = useState(false);
  const classOptions = [
    'Nursery', 'LKG', 'UKG', 'Class 1', 'Class 2', 'Class 3', 
    'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleDateClick = (e: React.MouseEvent<HTMLInputElement>) => {
    if ('showPicker' in e.currentTarget) {
      try {
        e.currentTarget.showPicker();
      } catch (err) {
        // Fallback handled by CSS indicator overlay in index.html
      }
    }
  };

  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 10);
    setFormData({ ...formData, phone: value });
  };

  const handleNameInput = (e: React.ChangeEvent<HTMLInputElement>, field: 'studentName' | 'parentName') => {
    // Only allow letters and spaces
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, '');
    setFormData({ ...formData, [field]: value });
  };

  const selectClass = (className: string) => {
    setFormData({ ...formData, classApplied: className });
    setIsClassDropdownOpen(false);
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="py-24 bg-maroon text-white text-center" style={{ backgroundColor: COLORS.primary }}>
        <h1 className="font-serif text-5xl font-bold mb-4">Admissions</h1>
        <p className="text-gold font-bold tracking-widest uppercase" style={{ color: COLORS.accent }}>JOIN THE MVM FAMILY</p>
      </section>

      {/* Process Section */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-maroon font-serif text-4xl font-bold mb-4" style={{ color: COLORS.primary }}>Admission Process</h2>
          <p className="text-gray-600">Follow these simple steps to secure your child's seat at MVM.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {[
            { step: "01", title: "Enquiry", desc: "Visit our campus or fill out the online enquiry form." },
            { step: "02", title: "Interaction", desc: "A short assessment/interaction session for the child." },
            { step: "03", title: "Documentation", desc: "Submit required documents like Birth Certificate & Transfer Certificate." },
            { step: "04", title: "Fees Payment", desc: "Complete the admission by paying the first installment of fees." }
          ].map((item, idx) => (
            <div key={idx} className="relative p-8 bg-gray-50 rounded-xl text-center hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gold/30">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-maroon text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg" style={{ backgroundColor: COLORS.primary }}>{item.step}</span>
              <h4 className="font-bold text-xl mt-4 mb-2">{item.title}</h4>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Eligibility & Dates */}
          <div className="space-y-12">
            <div className="bg-softBeige p-8 rounded-2xl border border-gold/20" style={{ backgroundColor: COLORS.softBeige }}>
              <div className="flex items-center space-x-3 mb-6">
                <Info className="text-maroon" style={{ color: COLORS.primary }} />
                <h3 className="font-serif text-2xl font-bold">Eligibility Criteria</h3>
              </div>
              <ul className="space-y-4 text-gray-700">
                <li className="flex justify-between border-b border-gray-200 pb-2">
                  <span>Nursery</span>
                  <span className="font-bold">3+ Years</span>
                </li>
                <li className="flex justify-between border-b border-gray-200 pb-2">
                  <span>LKG / UKG</span>
                  <span className="font-bold">4+ / 5+ Years</span>
                </li>
                <li className="flex justify-between border-b border-gray-200 pb-2">
                  <span>Class 1</span>
                  <span className="font-bold">6+ Years</span>
                </li>
                <li className="flex justify-between border-b border-gray-200 pb-2">
                  <span>Class 2-8</span>
                  <span className="font-bold">As per Transfer Certificate</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-maroon" style={{ borderTopColor: COLORS.primary }}>
               <div className="flex items-center space-x-3 mb-6">
                <Calendar className="text-maroon" style={{ color: COLORS.primary }} />
                <h3 className="font-serif text-2xl font-bold">Important Dates</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-bold text-maroon" style={{ color: COLORS.primary }}>Forms Available</p>
                  <p className="text-sm text-gray-600">From 1st February for upcoming session</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-bold text-maroon" style={{ color: COLORS.primary }}>Interaction Dates</p>
                  <p className="text-sm text-gray-600">Scheduled on Saturdays (March & April)</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-bold text-maroon" style={{ color: COLORS.primary }}>Session Commences</p>
                  <p className="text-sm text-gray-600">First week of April</p>
                </div>
              </div>
            </div>
          </div>

          {/* Admission Form */}
          <div className="bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
            <h3 className="font-serif text-3xl font-bold mb-6 text-maroon" style={{ color: COLORS.primary }}>Admission Inquiry Form</h3>
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-scale-in">
                <CheckCircle size={64} className="text-green-500" />
                <h4 className="text-2xl font-bold">Thank You!</h4>
                <p className="text-gray-600">Our admission desk will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Student's Full Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.studentName}
                      className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-maroon focus:outline-none transition-all" 
                      onChange={(e) => handleNameInput(e, 'studentName')}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Date of Birth *</label>
                    <div className="relative">
                      <input 
                        type="date" 
                        required 
                        className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer text-gray-700 bg-white transition-all" 
                        onClick={handleDateClick}
                        onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Parent/Guardian Name *</label>
                    <input 
                      type="text" 
                      required 
                      value={formData.parentName}
                      className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-maroon focus:outline-none transition-all" 
                      onChange={(e) => handleNameInput(e, 'parentName')}
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Email Address *</label>
                    <input 
                      type="email" required 
                      className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-maroon focus:outline-none transition-all" 
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="example@mail.com"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-bold text-gray-700">Phone Number *</label>
                    <input 
                      type="tel" 
                      required 
                      pattern="[0-9]{10}"
                      maxLength={10}
                      inputMode="numeric"
                      title="Please enter a valid 10-digit phone number"
                      className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-maroon focus:outline-none transition-all" 
                      value={formData.phone}
                      onChange={handlePhoneInput}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                </div>
                
                {/* Custom Class Dropdown */}
                <div className="space-y-1 relative">
                    <label className="text-sm font-bold text-gray-700">Applying for Class *</label>
                    <button 
                      type="button"
                      onClick={() => setIsClassDropdownOpen(!isClassDropdownOpen)}
                      className={`w-full flex justify-between items-center px-4 py-2 border rounded bg-white text-gray-700 transition-all focus:ring-2 focus:ring-blue-500 ${isClassDropdownOpen ? 'ring-2 ring-blue-500' : ''}`}
                    >
                      <span>{formData.classApplied}</span>
                      <ChevronDown size={18} className={`transition-transform duration-300 ${isClassDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    {isClassDropdownOpen && (
                      <div className="absolute z-[60] mt-1 w-full bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 py-3 overflow-hidden animate-in fade-in zoom-in duration-200">
                        {classOptions.map((opt) => (
                          <div 
                            key={opt}
                            onClick={() => selectClass(opt)}
                            className="px-6 py-3 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors"
                          >
                            {opt}
                          </div>
                        ))}
                      </div>
                    )}
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-bold text-gray-700">Message / Any Question</label>
                  <textarea 
                    rows={4} 
                    className="w-full px-4 py-2 border rounded focus:ring-2 focus:ring-maroon focus:outline-none transition-all"
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full py-4 bg-maroon text-white font-bold rounded shadow-xl hover:bg-opacity-90 transition-all flex items-center justify-center space-x-2"
                  style={{ backgroundColor: COLORS.primary }}
                >
                  <Send size={18} />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Fee Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
           <div className="text-center mb-12">
             <h2 className="text-maroon font-serif text-3xl font-bold mb-4" style={{ color: COLORS.primary }}>Fee Structure</h2>
             <p className="text-gray-600">MVM is committed to providing high-quality education at affordable rates.</p>
           </div>
           <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
             <table className="w-full text-left">
               <thead className="bg-maroon text-white" style={{ backgroundColor: COLORS.primary }}>
                 <tr>
                   <th className="px-6 py-4 font-bold">Category</th>
                   <th className="px-6 py-4 font-bold">Details</th>
                 </tr>
               </thead>
               <tbody className="text-gray-700">
                 <tr className="border-b">
                   <td className="px-6 py-4 font-bold">Registration Fee</td>
                   <td className="px-6 py-4">One-time (Non-refundable)</td>
                 </tr>
                 <tr className="border-b bg-gray-50">
                   <td className="px-6 py-4 font-bold">Annual Charges</td>
                   <td className="px-6 py-4">Paid at the start of session</td>
                 </tr>
                 <tr className="border-b">
                   <td className="px-6 py-4 font-bold">Tuition Fee</td>
                   <td className="px-6 py-4">Quarterly installments</td>
                 </tr>
                 <tr>
                   <td className="px-6 py-4 font-bold">Activity Fund</td>
                   <td className="px-6 py-4">Including Labs, Sports, Events</td>
                 </tr>
               </tbody>
             </table>
             <div className="p-6 bg-gold/10 text-center italic text-sm" style={{ backgroundColor: COLORS.accent + '1a' }}>
               * For detailed fee breakdown per class, please visit the school office.
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Admissions;
