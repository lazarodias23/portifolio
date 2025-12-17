import React, { useState, useEffect } from 'react';
import { Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Vantagens', href: '#vantagens' },
  { label: 'Depoimentos', href: '#depoimentos' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Desktop Navigation - Floating Pill */}
      <motion.header 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-6 left-0 right-0 z-50 hidden md:flex justify-center px-4"
      >
        <div className={`
          flex items-center gap-8 px-4 pl-2 py-2 rounded-full border transition-all duration-300
          ${scrolled 
            ? 'bg-slate-950/80 backdrop-blur-xl border-slate-800/60 shadow-lg shadow-black/20' 
            : 'bg-transparent border-transparent'}
        `}>
          <a href="#" className="flex items-center group mr-2">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/20">
              <Code2 className="text-white w-6 h-6" />
            </div>
          </a>

          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a 
            href="#contato"
            className="ml-2 px-6 py-2.5 bg-white text-slate-950 font-bold rounded-full hover:bg-slate-200 transition-colors text-sm shadow-md shadow-white/5"
          >
            Orçamento
          </a>
        </div>
      </motion.header>

      {/* Mobile Header */}
      <header className={`md:hidden fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center transition-all ${scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800' : ''}`}>
        <a href="#" className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg">
            <Code2 className="text-white w-6 h-6" />
          </div>
        </a>
        <button 
          className="text-slate-300 hover:text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-20 z-40 bg-slate-950/95 backdrop-blur-xl md:hidden flex flex-col p-6 border-t border-slate-800"
          >
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-medium text-slate-400 hover:text-white py-3 border-b border-slate-800/50"
                >
                  {item.label}
                </a>
              ))}
              <a 
                href="#contato"
                onClick={() => setIsOpen(false)}
                className="mt-6 w-full text-center px-5 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold rounded-xl text-lg shadow-lg"
              >
                Solicitar Orçamento
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};