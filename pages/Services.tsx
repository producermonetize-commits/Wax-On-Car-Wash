
import React, { useState } from 'react';
import { Check, Info, ArrowRight, Car, Bike, Truck, Users, MapPin, Sparkles, ShieldCheck, Droplets, Wind, Target } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'exterior' | 'inout' | 'interior'>('inout');

  const mainServices = {
    exterior: {
      title: 'Exterior Only',
      description: 'Full exterior wash and dry of your vehicle, plus tyre care.',
      icon: <Droplets className="w-8 h-8" />,
      pricing: [
        { type: 'Motorbike', price: 'R75', icon: <Bike className="w-4 h-4" /> },
        { type: 'Hatchback', price: 'R90', icon: <Car className="w-4 h-4" /> },
        { type: 'Sedan / Single Cab', price: 'R90', icon: <Car className="w-4 h-4" /> },
        { type: 'SUV / Double Cab', price: 'R100', icon: <Truck className="w-4 h-4" /> },
        { type: 'Minivan', price: 'R110', icon: <Users className="w-4 h-4" /> },
      ]
    },
    inout: {
      title: 'In and Out',
      description: 'Full clean of interior and exterior for a complete rejuvenation.',
      icon: <Sparkles className="w-8 h-8" />,
      featured: true,
      pricing: [
        { type: 'Hatchback', price: 'R160', icon: <Car className="w-4 h-4" /> },
        { type: 'Sedan / Single Cab', price: 'R160', icon: <Car className="w-4 h-4" /> },
        { type: 'SUV / Double Cab', price: 'R180', icon: <Truck className="w-4 h-4" /> },
        { type: 'Minivan', price: 'R200', icon: <Users className="w-4 h-4" /> },
      ]
    },
    interior: {
      title: 'Interior Only',
      description: 'Wipe down of interior surfaces and a thorough vacuum.',
      icon: <Wind className="w-8 h-8" />,
      pricing: [
        { type: 'Hatchback', price: 'R80', icon: <Car className="w-4 h-4" /> },
        { type: 'Sedan / Single Cab', price: 'R80', icon: <Car className="w-4 h-4" /> },
        { type: 'SUV / Double Cab', price: 'R90', icon: <Truck className="w-4 h-4" /> },
        { type: 'Minivan', price: 'R100', icon: <Users className="w-4 h-4" /> },
      ]
    }
  };

  const extraServices = [
    'Custom Deep Clean Packages',
    'Interior Stain Removal',
    'Carpet Extraction',
    'Interior Steam Clean',
    'Tar Removal',
    'Roof Lining Renewal',
    'Ceramic Nano Guard'
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-24 bg-brand-light border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-navy mb-6">Service <span className="text-brand-gold">Menu</span></h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto font-light leading-relaxed">
            Professional detailing tailored to your vehicle type. We bring the showroom shine to you.
          </p>
        </div>
      </section>

      {/* Callout Fee Banner */}
      <div className="bg-brand-navy py-6 border-b border-brand-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-gold/10 rounded-lg">
              <MapPin className="w-5 h-5 text-brand-gold" />
            </div>
            <p className="text-white text-sm font-medium tracking-widest uppercase">
              Mobile Service Area: Worcester & Surrounds
            </p>
          </div>
          <div className="hidden md:block w-px h-4 bg-gray-700"></div>
          <p className="text-gray-300 text-sm font-light">
            A callout fee of <span className="text-brand-gold font-bold">R6.50 per km</span> applies to all mobile bookings.
          </p>
        </div>
      </div>

      {/* Interactive Pricing Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Selection */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {(Object.keys(mainServices) as Array<keyof typeof mainServices>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-8 py-4 rounded-full text-sm font-bold tracking-widest transition-all duration-300 border-2 ${
                  activeTab === key
                    ? 'bg-brand-navy text-white border-brand-navy shadow-xl scale-105'
                    : 'bg-white text-brand-navy border-gray-100 hover:border-brand-gold'
                }`}
              >
                {mainServices[key].title.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Active Service Display */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-brand-light rounded-3xl p-8 md:p-16 border border-gray-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-5">
                {mainServices[activeTab].icon}
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-brand-navy text-brand-gold rounded-xl">
                    {mainServices[activeTab].icon}
                  </div>
                  <h2 className="text-3xl font-heading font-bold text-brand-navy">{mainServices[activeTab].title}</h2>
                </div>
                
                <p className="text-brand-muted text-lg mb-12 max-w-xl">
                  {mainServices[activeTab].description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {mainServices[activeTab].pricing.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center justify-between p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:border-brand-gold transition-colors group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-brand-light text-brand-navy rounded-lg group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors">
                          {item.icon}
                        </div>
                        <span className="font-bold text-brand-navy tracking-wide">{item.type}</span>
                      </div>
                      <span className="text-2xl font-black text-brand-gold">{item.price}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-12 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="flex items-center gap-3 text-brand-muted">
                    <Check className="w-5 h-5 text-brand-gold" />
                    <span className="text-sm font-medium">Professional Microfiber Finish</span>
                  </div>
                  <a 
                    href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                    className="bg-brand-navy text-white px-10 py-4 rounded-xl font-bold tracking-widest hover:bg-brand-gold transition-colors shadow-lg flex items-center gap-3"
                  >
                    CALL TO BOOK NOW <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Extra Services Section */}
      <section className="py-24 bg-brand-navy text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-gold rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-gold rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold tracking-[0.3em] text-brand-gold uppercase mb-4">Premium Add-ons</h2>
            <h3 className="text-3xl md:text-5xl font-heading font-bold mb-6">Extra Services</h3>
            <p className="text-gray-400 max-w-2xl mx-auto font-light">
              Elevate your vehicle's condition with our specialized treatments. Contact us for a custom quote on these premium options.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {extraServices.map((service, idx) => (
              <div 
                key={idx}
                className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-brand-gold/50 transition-all group"
              >
                <div className="w-10 h-10 bg-brand-gold/10 text-brand-gold rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors">
                  <Target className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-bold text-lg mb-2">{service}</h4>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Custom Quote</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Notice */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-light p-10 rounded-3xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="p-4 bg-white rounded-2xl shadow-sm">
                <Info className="w-8 h-8 text-brand-gold flex-shrink-0" />
              </div>
              <div>
                <h4 className="font-heading font-bold text-brand-navy mb-1">Fleet or Business?</h4>
                <p className="text-sm text-brand-muted">We offer tailored packages for dealerships and unique detailing projects.</p>
              </div>
            </div>
            <a href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-brand-navy font-bold tracking-widest uppercase text-sm group">
              Contact Us <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
