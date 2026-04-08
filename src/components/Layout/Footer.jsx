import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-t border-white/5 bg-primary-dark pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <a href="#" className="text-2xl font-bold tracking-tighter">
            DES<span className="text-accent-cyan">IGN</span>
          </a>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#about" className="text-slate-400 hover:text-white transition-colors">{t('nav.about')}</a>
            <a href="#services" className="text-slate-400 hover:text-white transition-colors">{t('nav.services')}</a>
            <a href="#portfolio" className="text-slate-400 hover:text-white transition-colors">{t('nav.portfolio')}</a>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} - {t('footer.rights')}</p>
          <p>{t('footer.design_by')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
