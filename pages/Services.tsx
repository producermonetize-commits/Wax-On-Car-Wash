
import React from 'react';
import { Check, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../constants';

const Services: React.FC = () => {
  const tiers = [
    {
      name: 'Maintenance Wash',
      description: 'The perfect regular upkeep for busy vehicles.',
      price: 'R XXX',
      features: [
        'High-pressure water rinse',
        'pH neutral foam cannon wash',
        'Wheel & rim cleaning',
        'Hand microfiber dry',
        'Basic interior vacuum'
      ]
    },
    {
      name: 'Full Valet Detail',
      description: 'Complete rejuvenation for interior and exterior.',
      price: 'R XXX',
      featured: true,
      features: [
        'All Maintenance Wash features',
        'Deep steam disinfection',
        'Full interior upholstery deep clean',
        'Leather conditioning & treatment',
        'Paint protection sealant application',
        'Odor elimination'
      ]
    },
    {
      name: 'Ultimate Protection',
      description: 'Specialized care for high-value vehicles.',
      price: 'R XXX',
      features: [
        'All Full Valet features',
        'Machine paint correction (stage 1)',
        'Premium wax application',
        'Engine bay detailed cleaning',
        'Clay bar treatment',
        'Headlight restoration'
      ]
    }
  ];

  return (
    <div className="flex flex-col">
       {/* Header */}
       <section className="py-24 bg-brand-light border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-navy mb-6">Service <span className="text-brand-gold">Packages</span></h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto font-light leading-relaxed">
            From basic upkeep to showroom finishes, choose the treatment that fits your vehicle.
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tiers.map((tier) => (
              <div 
                key={tier.name} 
                className={`relative flex flex-col p-10 rounded-2xl border transition-all duration-500 ${
                  tier.featured 
                    ? 'border-brand-gold bg-brand-navy text-white shadow-2xl scale-105 z-10' 
                    : 'border-gray-100 bg-white text-brand-navy'
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-navy px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                    Most Popular
                  </div>
                )}
                
                <h3 className={`text-2xl font-heading font-bold mb-4 ${tier.featured ? 'text-brand-gold' : 'text-brand-navy'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-8 ${tier.featured ? 'text-gray-400' : 'text-brand-muted'}`}>
                  {tier.description}
                </p>
                <div className="mb-8">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className={`text-sm ml-2 ${tier.featured ? 'text-gray-400' : 'text-brand-muted'}`}>from</span>
                </div>
                
                <ul className="space-y-4 mb-10 flex-grow">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${tier.featured ? 'text-brand-gold' : 'text-brand-gold'}`} />
                      <span className={`text-sm ${tier.featured ? 'text-gray-300' : 'text-brand-charcoal'}`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`}
                  className={`w-full text-center py-4 rounded-md font-bold tracking-widest text-sm transition-colors ${
                    tier.featured 
                      ? 'bg-brand-gold text-brand-navy hover:bg-white' 
                      : 'bg-brand-navy text-white hover:bg-brand-gold'
                  }`}
                >
                  CALL TO BOOK
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-24 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h2 className="text-xs font-bold tracking-[0.3em] text-brand-gold uppercase mb-4">Advanced Options</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold mb-8">Specialized Treatment</h3>
            <p className="text-gray-400 leading-relaxed mb-10 text-lg">
              Some jobs require more than standard tools. We are proud to be the only company in Worcester offering these specialized automotive care solutions.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                  <Check className="text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg mb-2">Steam Extraction</h4>
                  <p className="text-sm text-gray-400">Deep sanitation of ventilation systems and upholstery using high-temperature steam.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                  <Check className="text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg mb-2">Paint Correction</h4>
                  <p className="text-sm text-gray-400">Professional removal of swirls, light scratches, and oxidation to restore mirror-like clarity.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                  <Check className="text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg mb-2">Mobile On-Site Service</h4>
                  <p className="text-sm text-gray-400">Can't make it to us? We bring the premium Wax-On experience directly to your home or office.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                  <Check className="text-brand-gold" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg mb-2">Premium Finishes</h4>
                  <p className="text-sm text-gray-400">High-grade ceramic coatings and sealants that protect your paint for the long term.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Notice */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-light p-10 rounded-xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <Info className="w-12 h-12 text-brand-gold flex-shrink-0" />
              <div>
                <h4 className="font-heading font-bold text-brand-navy mb-1">Custom Requirements?</h4>
                <p className="text-sm text-brand-muted">We offer tailored packages for fleets, dealerships, and unique detailing projects.</p>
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
