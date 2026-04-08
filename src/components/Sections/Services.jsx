import React from 'react';
import { useTranslation } from 'react-i18next';
import { Palette, Share2, Target, MonitorPlay } from 'lucide-react';
import SectionWrapper from '../Layout/SectionWrapper';

const Services = () => {
  const { t } = useTranslation();

  const services = [
    {
      icon: <Palette size={32} className="text-accent-blue" />,
      title: t('services.branding'),
      desc: t('services.branding_desc'),
      bg: 'group-hover:bg-accent-blue/10'
    },
    {
      icon: <Share2 size={32} className="text-accent-purple" />,
      title: t('services.social'),
      desc: t('services.social_desc'),
      bg: 'group-hover:bg-accent-purple/10'
    },
    {
      icon: <Target size={32} className="text-accent-cyan" />,
      title: t('services.campaigns'),
      desc: t('services.campaigns_desc'),
      bg: 'group-hover:bg-accent-cyan/10'
    },
    {
      icon: <MonitorPlay size={32} className="text-white" />,
      title: t('services.motion'),
      desc: t('services.motion_desc'),
      bg: 'group-hover:bg-white/10'
    }
  ];

  return (
    <SectionWrapper id="services" className="bg-surface-dark/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm uppercase tracking-widest text-accent-cyan mb-2 font-semibold">
            {t('services.title')}
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold">
            {t('services.subtitle')}
          </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index} 
              className={`glass-card p-8 group transition-all duration-300 hover:-translate-y-2 cursor-pointer relative overflow-hidden`}
            >
              <div className={`absolute inset-0 transition-colors duration-300 ${service.bg} opacity-0 group-hover:opacity-100`}></div>
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
                  {service.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Services;
