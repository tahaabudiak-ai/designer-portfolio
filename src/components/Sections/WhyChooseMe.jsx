import React from 'react';
import { useTranslation } from 'react-i18next';
import { Brain, Diamond, Zap } from 'lucide-react';
import SectionWrapper from '../Layout/SectionWrapper';

const WhyChooseMe = () => {
  const { t } = useTranslation();

  const reasons = [
    {
      icon: <Brain size={40} className="text-accent-cyan" />,
      title: t('why.strategic'),
      desc: t('why.strategic_desc')
    },
    {
      icon: <Diamond size={40} className="text-accent-purple" />,
      title: t('why.premium'),
      desc: t('why.premium_desc')
    },
    {
      icon: <Zap size={40} className="text-accent-blue" />,
      title: t('why.agile'),
      desc: t('why.agile_desc')
    }
  ];

  return (
    <SectionWrapper id="why" className="relative pb-32">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent-blue/10 rounded-full mix-blend-screen filter blur-[120px] -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent-purple/10 rounded-full mix-blend-screen filter blur-[150px] translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-accent-cyan mb-2 font-semibold">
              {t('why.title')}
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              {t('why.subtitle')}
            </h3>
            
            <div className="space-y-8">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-surface-dark border border-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors shadow-lg shadow-black/20">
                    {reason.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-white">{reason.title}</h4>
                    <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
                      {reason.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="glass-card p-8 aspect-square flex flex-col justify-center relative overflow-hidden bg-gradient-to-br from-surface-dark to-primary-dark">
              {/* Abstract decorative graphic */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-accent-cyan to-accent-blue rounded-full filter blur-[60px] opacity-20"></div>
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-tr from-accent-purple to-accent-blue rounded-full filter blur-[60px] opacity-20"></div>
              
              <div className="relative z-10 space-y-6">
                <div className="h-4 w-1/3 bg-white/10 rounded-full"></div>
                <div className="h-4 w-3/4 bg-white/10 rounded-full"></div>
                <div className="h-4 w-full bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"></div>
                <div className="h-4 w-5/6 bg-white/10 rounded-full"></div>
                <div className="h-4 w-2/3 bg-white/10 rounded-full"></div>
                <div className="flex justify-between items-center mt-12 !mt-12">
                   <div className="w-16 h-16 rounded-full bg-white/5"></div>
                   <div className="w-16 h-16 rounded-full bg-white/5"></div>
                   <div className="w-16 h-16 rounded-full bg-white/5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default WhyChooseMe;
