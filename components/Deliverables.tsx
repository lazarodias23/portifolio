import React from 'react';
import { Section } from './ui/Section';
import { Check, PackageCheck, MonitorCheck } from 'lucide-react';

export const Deliverables: React.FC = () => {
  return (
    <Section id="entregaveis" className="relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-full bg-gradient-to-l from-purple-900/10 to-transparent blur-3xl pointer-events-none" />

      <div className="text-center mb-16 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          O que você recebe
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto">
          Transparência total. Sem letras miúdas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Card 1 */}
        <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group hover:border-blue-500/50 transition-colors duration-500">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-600/10 transition-colors" />
          
          <div className="flex items-center gap-4 mb-8 relative">
            <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
              <MonitorCheck className="w-8 h-8 text-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Sites & Landing Pages</h3>
              <p className="text-slate-400 text-sm">Estrutura completa e profissional.</p>
            </div>
          </div>
          
          <ul className="space-y-4 relative">
            {[
              "Domínio configurado (.com.br)",
              "Hospedagem de alta performance",
              "Design responsivo (Mobile/Desktop)",
              "Layout exclusivo para sua marca",
              "Entrega 100% pronta para uso"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 group/item">
                <div className="mt-1 p-0.5 rounded-full bg-slate-800 text-slate-500 group-hover/item:text-blue-400 group-hover/item:bg-blue-500/20 transition-colors">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-slate-300 text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Card 2 */}
        <div className="bg-slate-950 border border-slate-800 p-8 rounded-3xl relative overflow-hidden group hover:border-purple-500/50 transition-colors duration-500">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-purple-600/10 transition-colors" />
          
          <div className="flex items-center gap-4 mb-8 relative">
            <div className="p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
              <PackageCheck className="w-8 h-8 text-purple-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">E-commerces</h3>
              <p className="text-slate-400 text-sm">Sua loja pronta para vender.</p>
            </div>
          </div>
          
          <ul className="space-y-4 relative">
            {[
              "Montagem da estrutura da loja",
              "Design personalizado e moderno",
              "Cadastro de categorias e menus",
              "Upload inicial de produtos e fotos",
              "Configuração de frete e pagamento"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 group/item">
                <div className="mt-1 p-0.5 rounded-full bg-slate-800 text-slate-500 group-hover/item:text-purple-400 group-hover/item:bg-purple-500/20 transition-colors">
                  <Check className="w-3 h-3" />
                </div>
                <span className="text-slate-300 text-sm font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs text-slate-600 text-center uppercase tracking-wider relative">
            * Consultar condições de gestão mensal
          </p>
        </div>
      </div>
    </Section>
  );
};