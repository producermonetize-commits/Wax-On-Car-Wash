
import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, Award, Heart, Sparkles, Target, Droplets } from 'lucide-react';
import { SERVICES, REVIEWS, CONTACT_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden bg-brand-navy">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1614026480421-a8e245a4a2f7?q=80&w=1920&auto=format&fit=crop')` }}
        ></div>
        <div className="absolute inset-0 z-0 bg-brand-navy/60"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 mb-6 bg-brand-gold/10 border border-brand-gold/20 rounded-full">
              <span className="text-brand-gold text-xs font-semibold tracking-widest uppercase">Premium Detailing Excellence</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-6">
              Redefining the <span className="text-brand-gold">Standard</span> of Vehicle Care.
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light">
              Experience Worcester's premier car wash service where quality, reliability, and meticulous professionalism come as standard.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:y-0 sm:space-x-6">
              <a 
                href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} 
                className="inline-block bg-brand-gold text-brand-navy px-8 py-4 rounded-md font-semibold tracking-wider text-center hover:bg-white transition-all shadow-lg"
              >
                CALL TO BOOK
              </a>
              <Link 
                to="/services" 
                className="inline-block bg-transparent border border-white text-white px-8 py-4 rounded-md font-semibold tracking-wider text-center hover:bg-white hover:text-brand-navy transition-all"
              >
                OUR SERVICES
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals & Rating */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0">
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex items-center mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-brand-gold fill-brand-gold" />
                ))}
                <span className="ml-3 text-2xl font-bold font-heading">5.0</span>
              </div>
              <p className="text-brand-muted text-sm font-medium">Based on 26 Verified Customer Reviews</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full md:w-auto">
              <div className="flex items-center space-x-3 justify-center md:justify-start">
                <ShieldCheck className="w-8 h-8 text-brand-gold opacity-80" />
                <span className="text-sm font-semibold tracking-wide text-brand-charcoal uppercase">Insured & Certified</span>
              </div>
              <div className="flex items-center space-x-3 justify-center md:justify-start">
                <Award className="w-8 h-8 text-brand-gold opacity-80" />
                <span className="text-sm font-semibold tracking-wide text-brand-charcoal uppercase">Premium Finishes</span>
              </div>
              <div className="flex items-center space-x-3 justify-center md:justify-start col-span-2 md:col-span-1">
                <Heart className="w-8 h-8 text-brand-gold opacity-80" />
                <span className="text-sm font-semibold tracking-wide text-brand-charcoal uppercase">Local Pride</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold tracking-[0.3em] text-brand-gold uppercase mb-4">What We Do</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-brand-navy mb-6">Outcome-Focused Detailing</h3>
            <p className="text-brand-muted leading-relaxed">
              We go beyond the traditional car wash. Our team utilizes advanced tools and methods to preserve your vehicle's value and aesthetic appeal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-10 rounded-xl shadow-sm border border-gray-100 transition-all hover:-translate-y-2 hover:shadow-md">
                <div className="mb-8 p-4 bg-brand-light inline-block rounded-lg">
                  {service.icon}
                </div>
                <h4 className="text-xl font-heading font-bold text-brand-navy mb-4">{service.title}</h4>
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.highlights.map((h, i) => (
                    <li key={i} className="flex items-center text-xs font-medium text-brand-charcoal">
                      <div className="w-1.5 h-1.5 bg-brand-gold rounded-full mr-2"></div>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="inline-block text-brand-navy font-bold tracking-widest text-xs border-b-2 border-brand-gold pb-1 hover:text-brand-gold transition-colors"
            >
              VIEW ALL PACKAGES
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophy Callout - No Images */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-navy p-12 md:p-20 rounded-3xl relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/5 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-gold/5 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-xs font-bold tracking-[0.3em] text-brand-gold uppercase mb-6">The Wax-On Philosophy</h2>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">Not Your Traditional Car Wash</h3>
                <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                  Our goal is to create the ultimate experience. We take pride in going beyond a simple wash and ensuring that every aspect of your vehicle receives the care it deserves.
                </p>
                <p className="text-gray-400 leading-relaxed mb-10">
                  We use appropriate tools and methods for each job, focusing on preserving your vehicle’s paint by avoiding unnecessary swirls and scratches.
                </p>
                <Link 
                  to="/about" 
                  className="bg-brand-gold text-brand-navy px-10 py-4 rounded-md font-bold tracking-wider hover:bg-white transition-colors inline-block"
                >
                  LEARN OUR STORY
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                  <Droplets className="w-10 h-10 text-brand-gold mb-4" />
                  <h4 className="text-white font-heading font-bold mb-2">Water Wise</h4>
                  <p className="text-gray-400 text-sm">Mindful consumption and environmental stewardship.</p>
                </div>
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                  <Target className="w-10 h-10 text-brand-gold mb-4" />
                  <h4 className="text-white font-heading font-bold mb-2">Precision</h4>
                  <p className="text-gray-400 text-sm">Meticulous attention to every surface and detail.</p>
                </div>
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                  <Sparkles className="w-10 h-10 text-brand-gold mb-4" />
                  <h4 className="text-white font-heading font-bold mb-2">Preservation</h4>
                  <p className="text-gray-400 text-sm">Avoiding swirls and scratches with correct methods.</p>
                </div>
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                  <Heart className="w-10 h-10 text-brand-gold mb-4" />
                  <h4 className="text-white font-heading font-bold mb-2">Passion</h4>
                  <p className="text-gray-400 text-sm">Built out of a genuine love for automotive beauty.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Testimonials */}
      <section className="py-24 bg-brand-navy text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold tracking-[0.3em] text-brand-gold uppercase mb-4">Testimonials</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold mb-6">Trusted By Worcester</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review) => (
              <div key={review.id} className="bg-white/5 backdrop-blur-sm p-10 rounded-xl border border-white/10 italic font-light">
                <div className="flex mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-brand-gold fill-brand-gold mr-1" />
                  ))}
                </div>
                <p className="text-lg text-gray-200 leading-relaxed mb-8">"{review.comment}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-1 bg-brand-gold mr-4"></div>
                  <span className="text-sm font-semibold tracking-widest text-brand-gold not-italic">{review.author.toUpperCase()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-brand-navy mb-8">Ready to transform your ride?</h2>
          <a 
            href={`tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`} 
            className="bg-brand-navy text-white px-12 py-5 rounded-md text-lg font-bold tracking-[0.2em] hover:bg-white hover:text-brand-navy transition-all shadow-xl inline-block"
          >
            CALL US NOW
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
