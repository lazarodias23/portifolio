import React from 'react';
import { Section } from './ui/Section';

export const About: React.FC = () => {
  return (
    <Section id="sobre" className="bg-slate-950">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        {/* Image / Visual Column */}
        <div className="relative group order-2 md:order-1">
          <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] md:aspect-square bg-slate-800 border border-slate-700">
            {/* Placeholder image from picsum as requested */}
            <img 
              src="https://picsum.photos/800/800?grayscale" 
              alt="Lázaro - Web Developer" 
              className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
            />
          </div>
        </div>

        {/* Content Column */}
        <div className="space-y-6 order-1 md:order-2">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Olá, sou <span className="text-purple-400">Lázaro</span>.
          </h2>
          <h3 className="text-xl text-slate-300 font-medium">
            Especialista em criação de sites e soluções digitais.
          </h3>
          
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>
              Desenvolvo projetos pensados para performance, estética e conversão, entregando sites <strong>prontos, profissionais e totalmente funcionais</strong> para quem quer se posicionar melhor no digital.
            </p>
            <p>
              Meu foco é tirar a complexidade técnica do seu caminho e entregar uma ferramenta pronta para você vender e crescer.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {[
              "Foco em resultados",
              "Atendimento direto",
              "Projetos personalizados",
              "Clareza e transparência"
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50" />
                <span className="text-sm font-medium text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};