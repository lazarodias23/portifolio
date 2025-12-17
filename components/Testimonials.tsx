import React from 'react';
import { Section } from './ui/Section';
import { Star } from 'lucide-react';
import { TestimonialItem } from '../types';
import { motion } from 'framer-motion';

const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: 'Carlos Mendes',
    role: 'CEO, TechSolutions',
    content: 'O site novo não só é lindo, mas carrega instantaneamente. Nossos leads aumentaram 40% no primeiro mês.',
    rating: 5,
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
  },
  {
    id: 2,
    name: 'Ana Silva',
    role: 'Nutricionista',
    content: 'Eu precisava de um Link de Bio que fosse profissional. O resultado superou expectativas. Meus pacientes elogiam muito.',
    rating: 5,
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
  },
  {
    id: 3,
    name: 'Eduardo Rocha',
    role: 'Fundador, Wear Shop',
    content: 'A experiência de compra no mobile é fluida e o design passa muita credibilidade. Recomendo demais!',
    rating: 5,
    avatarUrl: 'https://i.pravatar.cc/150?u=a04258114e29026302d',
  },
  {
    id: 4,
    name: 'Mariana Costa',
    role: 'Advogada',
    content: 'Profissionalismo do início ao fim. O site institucional trouxe a seriedade que meu escritório precisava.',
    rating: 5,
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026021d',
  },
];

// Triplicar para garantir o loop sem buracos em telas largas
const marqueeTestimonials = [...testimonials, ...testimonials, ...testimonials];

export const Testimonials: React.FC = () => {
  return (
    <div id="depoimentos" className="py-20 bg-slate-950/50 border-y border-slate-900 overflow-hidden relative">
       {/* Gradient masks for marquee fading */}
       <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
       <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

      <div className="text-center mb-16 relative z-10 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Quem confia, recomenda.
        </h2>
        <p className="text-slate-400">Junte-se a dezenas de negócios transformados.</p>
      </div>

      <div className="flex select-none">
        <motion.div 
          className="flex gap-6 pl-6"
          animate={{ x: "-50%" }}
          transition={{ 
            ease: "linear", 
            duration: 40, // Mais lento para melhor leitura
            repeat: Infinity,
            repeatType: "loop" 
          }}
          style={{ width: "max-content" }}
        >
          {marqueeTestimonials.map((item, index) => (
            <div 
              key={`${item.id}-${index}`} 
              className="w-[300px] md:w-[400px] bg-slate-900 backdrop-blur-sm p-8 rounded-2xl border border-slate-800 relative shrink-0 hover:border-slate-700 transition-colors"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-slate-300 mb-8 text-base leading-relaxed italic">
                "{item.content}"
              </p>

              <div className="flex items-center gap-3 border-t border-slate-800 pt-6">
                <img 
                  src={item.avatarUrl} 
                  alt={item.name} 
                  className="w-10 h-10 rounded-full border border-slate-700 bg-slate-800"
                />
                <div>
                  <h4 className="text-white font-bold text-sm">{item.name}</h4>
                  <p className="text-slate-500 text-xs">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};