import React, { useState } from 'react';
import { Section } from './ui/Section';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem, ProjectCategory } from '../types';

const projects: ProjectItem[] = [
  {
    id: 7,
    title: 'Clínica Estética',
    category: 'Landing Pages',
    imageUrl: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800',
    link: 'https://lazarodias23.github.io/estetica/',
  },
  {
    id: 1,
    title: 'Aux Calçados',
    category: 'E-commerces',
    imageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=800',
    link: 'https://auxcalcados.com.br',
  },
  {
    id: 2,
    title: 'Dama da Noite',
    category: 'Links de Bio',
    imageUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800',
    link: 'https://danoite.vercel.app',
  },
  {
    id: 3,
    title: 'Morena Bruta',
    category: 'Links de Bio',
    imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    link: 'https://morenabrutacanais.vercel.app',
  },
  {
    id: 4,
    title: 'Sítio do Beto',
    category: 'Institucionais',
    imageUrl: 'https://images.unsplash.com/photo-1583329068092-23b564344558?auto=format&fit=crop&q=80&w=800', 
    link: 'https://lazarodias23.github.io/123/',
  },
  {
    id: 5,
    title: 'GB Serviços',
    category: 'Landing Pages',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800', 
    link: 'https://github.com/lazarodias23/gb',
  },
  {
    id: 6,
    title: 'Advocacia Moderna',
    category: 'Landing Pages',
    imageUrl: 'https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&q=80&w=800',
    link: '#',
  }
];

const categories: ProjectCategory[] = ['Todos', 'Landing Pages', 'Institucionais', 'E-commerces', 'Links de Bio'];

export const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('Todos');

  const filteredProjects = activeCategory === 'Todos' 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <Section id="portfolio" className="overflow-hidden">
      <div className="flex flex-col items-center mb-8 md:mb-12">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
          Portfólio
        </h2>
        
        {/* Modern Segmented Control - Desktop */}
        <div className="hidden md:flex flex-wrap justify-center gap-1 p-1 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-full max-w-full overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                activeCategory === category
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Categories Carousel - Mobile */}
        <div className="md:hidden flex w-full overflow-x-auto gap-2 pb-4 -mx-6 px-6 hide-scrollbar">
          {categories.map((category) => (
             <button
             key={category}
             onClick={() => setActiveCategory(category)}
             className={`px-4 py-2 rounded-full text-xs font-bold border transition-all duration-300 whitespace-nowrap ${
               activeCategory === category
                 ? 'bg-white text-slate-950 border-white'
                 : 'bg-transparent text-slate-400 border-slate-800'
             }`}
           >
             {category}
           </button>
          ))}
        </div>
      </div>

      {/* Mobile: Horizontal Scroll with Animation */}
      <div className="md:hidden flex overflow-x-auto -mx-6 px-6 pb-8 gap-4 snap-x snap-mandatory hide-scrollbar">
         {filteredProjects.map((project) => (
             <motion.div 
               key={project.id} 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 0.4 }}
               className="min-w-[85vw] sm:min-w-[320px] snap-center h-full"
             >
                <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                   <span className="text-purple-400 text-[10px] font-bold tracking-wider uppercase mb-1 block">
                    {project.category}
                  </span>
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-white leading-tight">
                        {project.title}
                    </h3>
                    <div className="p-2 bg-white/10 rounded-full backdrop-blur-md">
                        <ArrowUpRight size={16} className="text-white" />
                    </div>
                  </div>
                </div>
              </a>
             </motion.div>
         ))}
      </div>

      {/* Desktop Grid with Hover Effects */}
      <motion.div 
        layout
        className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode='popLayout'>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ duration: 0.3 }}
              whileHover={{ 
                y: -10,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
              className="h-full"
            >
              <a 
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block h-full group relative rounded-2xl overflow-hidden cursor-pointer bg-slate-900 border border-slate-800 hover:border-slate-600 transition-colors shadow-lg hover:shadow-2xl hover:shadow-purple-500/10"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-purple-400 text-xs font-bold tracking-wider uppercase mb-1 block">
                        {project.category}
                      </span>
                      <h3 className="text-lg font-bold text-white leading-tight">
                        {project.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-slate-900 shadow-lg">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};