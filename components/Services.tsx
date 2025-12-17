import React from 'react';
import { Section } from './ui/Section';
import { Layout, Smartphone, ShoppingCart, Link as LinkIcon } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 1,
    title: 'Landing Pages',
    description: 'Páginas focadas em uma única ação: converter visitante em cliente.',
    features: ['Copy persuasiva', 'Carregamento rápido', 'Design único'],
    icon: Layout,
  },
  {
    id: 2,
    title: 'Sites Institucionais',
    description: 'Apresente sua empresa com a seriedade e modernidade que ela exige.',
    features: ['SEO Otimizado', 'Painel administrativo', 'Responsivo'],
    icon: Smartphone,
  },
  {
    id: 3,
    title: 'E-commerces',
    description: 'Venda produtos físicos ou digitais com segurança e automação.',
    features: ['Gateway de pagamento', 'Controle de estoque', 'Cupons'],
    icon: ShoppingCart,
  },
  {
    id: 4,
    title: 'Links de Bio',
    description: 'Substitua o Linktree por uma página personalizada e profissional.',
    features: ['Identidade visual', 'Botões animados', 'QR Code'],
    icon: LinkIcon,
  },
];

export const Services: React.FC = () => {
  return (
    <Section id="servicos" className="overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-4">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Soluções Digitais
          </h2>
          <p className="text-slate-400 text-lg">
            Tudo o que você precisa para se destacar na internet.
          </p>
        </div>
        <div className="h-px bg-slate-800 flex-grow mb-2 hidden md:block opacity-50" />
      </div>

      {/* Mobile: Horizontal Carousel | Desktop: Grid */}
      <div className="flex overflow-x-auto pb-8 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:pb-0 gap-4 md:gap-6 snap-x snap-mandatory hide-scrollbar">
        {services.map((service) => (
          <div 
            key={service.id}
            className="min-w-[280px] snap-center group relative bg-slate-900/40 backdrop-blur-sm border border-slate-800 hover:border-purple-500/30 p-6 rounded-2xl transition-all duration-300 md:hover:-translate-y-2"
          >
            {/* Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            
            <div className="relative z-10">
              <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 group-hover:scale-110 transition-all duration-300 border border-slate-700 group-hover:border-purple-500/50">
                <service.icon className="w-6 h-6 text-slate-300 group-hover:text-purple-400 transition-colors" />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {service.title}
              </h3>
              
              <p className="text-slate-400 text-sm leading-relaxed mb-6 min-h-[40px]">
                {service.description}
              </p>

              <div className="space-y-2 border-t border-white/5 pt-4">
                {service.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                    <div className="w-1 h-1 rounded-full bg-purple-500" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};