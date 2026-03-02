
import React from 'react';
import { Shield, Users, Clock, Leaf, Award, Target, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-32 bg-brand-navy relative text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-white"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full border border-white"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-heading font-bold mb-8">Our Story & <span className="text-brand-gold">Passion</span></h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Founded on the love for cars and the pursuit of perfection. We aren't just washing vehicles; we are preserving investments.
          </p>
        </div>
      </section>

      {/* Main Content - No Images */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-xs font-bold tracking-[0.3em] text-brand-gold uppercase mb-6">Established 2022</h2>
                <h3 className="text-4xl font-heading font-bold text-brand-navy mb-10">Beyond the Ordinary</h3>
                <div className="space-y-8 text-brand-muted text-lg leading-relaxed">
                  <p>
                    Started in 2022, Wax-on started out of the passion and love for cars, with the purpose of creating a car wash brand that goes beyond the ordinary. Our commitment lies in delivering a one-of-a-kind car wash experience while delivering exceptional customer service.
                  </p>
                  <p>
                    Fueled by our passion for the industry, we have experienced significant growth across various sectors. Our ultimate mission is to become the top car wash services company in Worcester and surrounding areas, always mindful of our impact on the environment and job opportunities.
                  </p>
                  <p className="bg-brand-light p-8 rounded-2xl border-l-4 border-brand-gold text-brand-navy italic">
                    "We take pride in being the sole car wash company in Worcester to offer a range of services, including water, steam, and deep clean options. At Wax-on, we truly believe that our services go above and beyond a traditional car wash experience!"
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-gray-100">
                <div className="flex gap-6">
                  <div className="bg-brand-light p-4 rounded-xl h-fit">
                    <Target className="w-8 h-8 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-brand-navy mb-3">Our Mission</h4>
                    <p className="text-brand-muted leading-relaxed">To lead the industry in Worcester by providing unmatched quality while creating sustainable job opportunities and respecting our local environment.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-brand-light p-4 rounded-xl h-fit">
                    <Heart className="w-8 h-8 text-brand-gold" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-brand-navy mb-3">Our Passion</h4>
                    <p className="text-brand-muted leading-relaxed">Every vehicle that enters our studio is treated with the same meticulous care as if it were our own. Passion drives our precision.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl font-heading font-bold text-brand-navy">What Drives Us</h2>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <ValueCard 
              icon={<Shield className="w-8 h-8 text-brand-gold" />}
              title="Integrity"
              text="Honest advice and transparent pricing for every client."
            />
            <ValueCard 
              icon={<Users className="w-8 h-8 text-brand-gold" />}
              title="Customer First"
              text="Ensuring every interaction is professional and friendly."
            />
            <ValueCard 
              icon={<Clock className="w-8 h-8 text-brand-gold" />}
              title="Reliability"
              text="Punctual, efficient, and consistent results every time."
            />
            <ValueCard 
              icon={<Leaf className="w-8 h-8 text-brand-gold" />}
              title="Impact"
              text="Creating jobs and minimizing environmental footprint."
            />
          </div>
        </div>
      </section>

      {/* Leadership Note */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-20 h-20 bg-brand-navy rounded-full mx-auto mb-8 flex items-center justify-center border-2 border-brand-gold">
             <span className="text-brand-gold font-heading font-bold text-2xl">W</span>
          </div>
          <h3 className="text-2xl font-heading font-bold text-brand-navy mb-6 uppercase tracking-wider">A Message From Leadership</h3>
          <p className="text-brand-muted text-xl italic leading-relaxed font-light mb-10 max-w-2xl mx-auto">
            "Wax-On was founded on a simple belief: that every car deserves the highest level of care, regardless of its make or model. We aren't just washing cars; we are preserving investments."
          </p>
          <div className="inline-block h-px w-20 bg-brand-gold mb-6"></div>
          <p className="text-brand-navy font-bold tracking-[0.3em] uppercase text-xs">The Wax-On Management Team</p>
        </div>
      </section>
    </div>
  );
};

const ValueCard: React.FC<{ icon: React.ReactNode; title: string; text: string }> = ({ icon, title, text }) => (
  <div className="bg-white p-8 rounded-xl border border-gray-100 text-center hover:shadow-lg transition-all">
    <div className="flex justify-center mb-6">
      {icon}
    </div>
    <h4 className="font-heading font-bold text-brand-navy mb-4 tracking-wide uppercase text-sm">{title}</h4>
    <p className="text-brand-muted text-sm leading-relaxed">{text}</p>
  </div>
);

export default About;
