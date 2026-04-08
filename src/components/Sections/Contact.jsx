import React from 'react';
import { useTranslation } from 'react-i18next';
import { Mail, MessageCircle, Camera, Briefcase, PenTool } from 'lucide-react';
import SectionWrapper from '../Layout/SectionWrapper';

const Contact = () => {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="contact" className="relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto glass-card p-8 md:p-16 relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/20 rounded-full filter blur-[80px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-purple/20 rounded-full filter blur-[80px]"></div>

          <div className="relative z-10 text-center mb-12">
            <h2 className="text-sm uppercase tracking-widest text-accent-cyan mb-2 font-semibold">
              {t('contact.title')}
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold">
              {t('contact.subtitle')}
            </h3>
          </div>

          <div className="grid md:grid-cols-5 gap-12 relative z-10">
            {/* Form */}
            <div className="md:col-span-3">
              <form className="space-y-6">
                <div>
                  <input 
                    type="text" 
                    placeholder={t('contact.name')}
                    className="w-full bg-surface-dark/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-accent-cyan transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    placeholder={t('contact.email')}
                    className="w-full bg-surface-dark/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-accent-cyan transition-colors"
                  />
                </div>
                <div>
                  <textarea 
                    rows="4"
                    placeholder={t('contact.message')}
                    className="w-full bg-surface-dark/50 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-accent-cyan transition-colors resize-none"
                  ></textarea>
                </div>
                <button type="button" className="btn-primary w-full">
                  {t('contact.send')}
                </button>
              </form>
            </div>

            {/* Links & Socials */}
            <div className="md:col-span-2 flex flex-col justify-between space-y-8">
              <div>
                <a href="#" className="flex items-center gap-4 p-4 rounded-xl bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 transition-colors group mb-4 text-green-400">
                  <MessageCircle size={24} className="group-hover:scale-110 transition-transform"/>
                  <span className="font-semibold">{t('contact.whatsapp')}</span>
                </a>
                <a href="#" className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group text-slate-300 hover:text-white">
                  <Mail size={24} className="group-hover:scale-110 transition-transform text-accent-blue"/>
                  <span className="font-semibold">hello@designer.com</span>
                </a>
              </div>

              <div>
                <h4 className="text-sm uppercase tracking-widest text-slate-500 mb-4 font-semibold">
                  {t('contact.social')}
                </h4>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-purple hover:text-white transition-colors text-slate-400">
                    <Camera size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-blue hover:text-white transition-colors text-slate-400">
                    <Briefcase size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent-cyan hover:text-white transition-colors text-slate-400">
                    <PenTool size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;
