import React from 'react';
import { useTranslation } from 'react-i18next';
import { Quote } from 'lucide-react';
import SectionWrapper from '../Layout/SectionWrapper';

const Testimonials = () => {
  const { t } = useTranslation();

  const reviews = [
    {
      name: "Sarah Jenkins",
      role: "CEO, TechFlow",
      text: "The brand identity created for us exceeded our expectations. The attention to detail and ability to capture our core values was truly remarkable. A premium experience from start to finish.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "Ahmed Al-Farsi",
      role: "Marketing Director",
      text: "Exceptional creativity and a clear understanding of market trends. The campaign visuals significantly boosted our engagement rates. Highly recommended for any serious business.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
    },
    {
      name: "Elena Rodriguez",
      role: "Founder, Bloom Studio",
      text: "Working together was a seamless process. The final deliverables were polished, modern, and perfectly aligned with our target demographic. An absolute professional.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
    }
  ];

  return (
    <SectionWrapper id="testimonials" className="bg-surface-dark/40 py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-accent-cyan mb-2 font-semibold">
            {t('testimonials.title')}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold">
            {t('testimonials.subtitle')}
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="glass-card p-10 relative group hover:-translate-y-2 transition-transform duration-300">
              <Quote size={48} className="absolute top-6 right-6 text-white/5 group-hover:text-accent-blue/10 transition-colors duration-300 rtl:left-6 rtl:right-auto" />
              
              <div className="flex items-center gap-4 mb-8">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-accent-cyan/20"
                />
                <div>
                  <h4 className="font-bold text-white">{review.name}</h4>
                  <span className="text-sm text-accent-cyan">{review.role}</span>
                </div>
              </div>
              
              <p className="text-slate-300 leading-relaxed italic z-10 relative">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Testimonials;
