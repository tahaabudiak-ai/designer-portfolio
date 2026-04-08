import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import SectionWrapper from '../Layout/SectionWrapper';

const Portfolio = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = [
    { id: 'all', label: t('portfolio.all') },
    { id: 'branding', label: t('services.branding') },
    { id: 'social', label: t('services.social') },
    { id: 'campaigns', label: t('services.campaigns') }
  ];

  const projects = [
    {
      id: 1,
      title: 'Visual Identity',
      category: 'branding',
      categoryLabel: t('services.branding'),
      image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=1000&auto=format&fit=crop',
      video: '/videos/visual-identity.mp4',
      desc: 'A premium visual identity presentation featuring branding elements, layout applications, and polished motion showcase.'
    },
    {
      id: 2,
      title: 'Aura Skincare Social',
      category: 'social',
      categoryLabel: t('services.social'),
      image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1000&auto=format&fit=crop',
      desc: 'A cohesive set of social media templates and motion graphics that boosted audience engagement by 200%.'
    },
    {
      id: 3,
      title: 'Velocity Ad Campaign',
      category: 'campaigns',
      categoryLabel: t('services.campaigns'),
      image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&auto=format&fit=crop',
      desc: 'High-conversion digital ad visuals for a tech startup, combining bold neon accents with minimalist layouts.'
    },
    {
      id: 4,
      title: 'Lumina Tech Logo',
      category: 'branding',
      categoryLabel: t('services.branding'),
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=1000&auto=format&fit=crop',
      desc: 'A futuristic brand mark and design system tailored for a leading AI product firm.'
    },
    {
      id: 5,
      title: 'Zenith Fitness Promo',
      category: 'social',
      categoryLabel: t('services.social'),
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop',
      desc: 'Dynamic social media promo graphics prioritizing deep contrast and vibrant calls to action.'
    },
    {
      id: 6,
      title: 'Eclipse Launch Ads',
      category: 'campaigns',
      categoryLabel: t('services.campaigns'),
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000&auto=format&fit=crop',
      desc: 'Striking multi-platform advertising campaign focusing on emotional visual storytelling.'
    }
  ];

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <SectionWrapper id="portfolio">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-sm uppercase tracking-widest text-accent-cyan mb-2 font-semibold">
              {t('portfolio.title')}
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold">
              {t('portfolio.subtitle')}
            </h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${filter === cat.id
                    ? 'bg-accent-blue text-white'
                    : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group cursor-pointer rounded-2xl overflow-hidden glass-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-primary-dark/40 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-primary-dark/90 to-transparent z-20 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="text-accent-cyan text-xs font-bold uppercase tracking-wider mb-1 block">
                          {project.categoryLabel}
                        </span>
                        <h4 className="text-xl font-bold text-white">{project.title}</h4>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-accent-blue flex items-center justify-center text-white">
                        <ExternalLink size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-dark/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-surface-dark border border-white/10 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-10 w-10 h-10 bg-primary-dark/50 hover:bg-accent-purple text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
                >
                  <X size={20} />
                </button>

                {selectedProject.video ? (
                  <video
                    controls
                    playsInline
                    className="w-full aspect-video object-cover bg-black"
                  >
                    <source src={selectedProject.video} type="video/mp4" />
                    متصفحك لا يدعم تشغيل الفيديو.
                  </video>
                ) : (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full aspect-video object-cover"
                  />
                )}
              </div>

              <div className="p-8 md:p-12">
                <span className="text-accent-cyan text-sm font-bold uppercase tracking-wider mb-2 block">
                  {selectedProject.categoryLabel}
                </span>
                <h3 className="text-3xl md:text-4xl font-bold mb-6">
                  {selectedProject.title}
                </h3>
                <p className="text-slate-300 leading-relaxed text-lg mb-8">
                  {selectedProject.desc}
                </p>
                <button
                  className="btn-primary"
                  onClick={() => setSelectedProject(null)}
                >
                  {t('portfolio.view_project')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
};

export default Portfolio;