import React from 'react';
import { useTranslation } from 'react-i18next';
import SectionWrapper from '../Layout/SectionWrapper';

const About = () => {
  const { t } = useTranslation();

  const stats = [
    { value: '5+', label: t('about.stats_years') },
    { value: '120+', label: t('about.stats_projects') },
    { value: '80+', label: t('about.stats_clients') },
  ];

  return (
    <SectionWrapper id="about">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image / Visual Area */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-accent-blue to-accent-purple rounded-3xl blur-lg opacity-30 mix-blend-screen"></div>
            <div className="relative glass-card aspect-square rounded-3xl overflow-hidden p-2 flex items-center justify-center bg-primary-dark/50">
              {/* Replace with realistic placeholder image */}
              <img 
                src="https://images.unsplash.com/photo-1626544827763-d516dce335e2?q=80&w=1000&auto=format&fit=crop" 
                alt="Graphic Designer working" 
                className="w-full h-full object-cover rounded-2xl opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          </div>

          {/* Text Content */}
          <div>
            <h2 className="text-sm uppercase tracking-widest text-accent-cyan mb-2 font-semibold">
              {t('about.title')}
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6">
              {t('about.subtitle')}
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              {t('about.description')}
            </p>

            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="glass-card p-6 text-center">
                  <div className="text-3xl md:text-4xl font-extrabold text-white mb-2">{stat.value}</div>
                  <div className="text-sm text-accent-cyan font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
