import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Layout/Navbar';
import Footer from './components/Layout/Footer';
import Hero from './components/Sections/Hero';
import About from './components/Sections/About';
import Services from './components/Sections/Services';
import Portfolio from './components/Sections/Portfolio';
import WhyChooseMe from './components/Sections/WhyChooseMe';
import Testimonials from './components/Sections/Testimonials';
import Contact from './components/Sections/Contact';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Force initial direction based on language
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
    document.body.className = i18n.language === 'ar' ? 'font-ar' : 'font-en';
  }, [i18n.language]);

  return (
    <div className={`min-h-screen bg-primary-dark text-slate-200 selection:bg-accent-cyan selection:text-primary-dark ${i18n.language === 'ar' ? 'font-ar' : 'font-en'}`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseMe />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
