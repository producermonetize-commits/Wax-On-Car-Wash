
import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, ExternalLink } from 'lucide-react';
import { CONTACT_INFO, BUSINESS_HOURS } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your inquiry. Our team will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', service: 'General Inquiry', message: '' });
  };

  return (
    <div className="flex flex-col">
       {/* Header */}
       <section className="py-24 bg-brand-light border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-navy mb-6">Connect <span className="text-brand-gold">With Us</span></h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto font-light leading-relaxed">
            Ready to give your vehicle the attention it deserves? Visit us or drop a message.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            
            {/* Info Column */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-8 tracking-wide uppercase text-sm border-b border-gray-100 pb-4">Our Studio</h3>
                <div className="space-y-6">
                  <div className="flex gap-4 group">
                    <MapPin className="w-6 h-6 text-brand-gold flex-shrink-0" />
                    <div>
                      <p className="font-bold text-brand-navy mb-1">Location</p>
                      <p className="text-sm text-brand-muted leading-relaxed group-hover:text-brand-navy transition-colors">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <Phone className="w-6 h-6 text-brand-gold flex-shrink-0" />
                    <div>
                      <p className="font-bold text-brand-navy mb-1">Call Us</p>
                      <a 
                        href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                        className="text-sm text-brand-muted group-hover:text-brand-navy transition-colors"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-4 group">
                    <Mail className="w-6 h-6 text-brand-gold flex-shrink-0" />
                    <div>
                      <p className="font-bold text-brand-navy mb-1">Email</p>
                      <a 
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-sm text-brand-muted group-hover:text-brand-navy transition-colors"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-heading font-bold text-brand-navy mb-8 tracking-wide uppercase text-sm border-b border-gray-100 pb-4">Operating Hours</h3>
                <div className="space-y-3">
                  {BUSINESS_HOURS.map((h) => (
                    <div key={h.day} className="flex justify-between text-sm py-1 border-b border-gray-50 last:border-0">
                      <span className="font-medium text-brand-navy">{h.day}</span>
                      <span className="text-brand-muted">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <div className="bg-brand-light p-10 rounded-2xl border border-gray-100">
                <h3 className="text-2xl font-heading font-bold text-brand-navy mb-8">Send A Message</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="e.g. Johan Smith"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-md py-4 px-5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="e.g. johan@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-md py-4 px-5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="e.g. 076 000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-md py-4 px-5 text-sm focus:outline-none focus:border-brand-gold transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">Service Required</label>
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-md py-4 px-5 text-sm focus:outline-none focus:border-brand-gold transition-colors appearance-none"
                    >
                      <option>General Inquiry</option>
                      <option>Maintenance Wash</option>
                      <option>Full Valet Detail</option>
                      <option>Ultimate Protection</option>
                    </select>
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-[10px] font-bold tracking-widest text-brand-muted uppercase">Your Message</label>
                    <textarea 
                      required
                      rows={5}
                      placeholder="Tell us about your vehicle and any specific concerns..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full bg-white border border-gray-200 rounded-md py-4 px-5 text-sm focus:outline-none focus:border-brand-gold transition-colors resize-none"
                    ></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <button 
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 bg-brand-navy text-white font-bold tracking-[0.2em] py-5 rounded-md hover:bg-brand-gold transition-colors"
                    >
                      SEND MESSAGE <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stylized Location Section - No Image */}
      <section className="py-24 bg-brand-navy relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-gold/20 via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-2xl mx-auto">
          <div className="inline-block p-6 bg-white/5 rounded-full border border-white/10 mb-8">
            <MapPin className="w-12 h-12 text-brand-gold" />
          </div>
          <h4 className="text-4xl font-heading font-bold mb-6">Visit Us In Worcester</h4>
          <p className="text-xl text-gray-300 font-light mb-10 leading-relaxed">
            We are conveniently located in the heart of Worcester. Find us at {CONTACT_INFO.address}.
          </p>
          <a 
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_INFO.address)}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-3 bg-brand-gold text-brand-navy px-12 py-4 rounded-md font-bold tracking-widest uppercase hover:bg-white transition-all shadow-xl mx-auto w-fit"
          >
            GET DIRECTIONS <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Contact;
