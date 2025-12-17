import React from 'react';
import { Section } from './ui/Section';
import { Zap, ShieldCheck, Rocket, CheckCircle2 } from 'lucide-react';

const benefits = [
  { 
    id: 1, 
    icon: Zap,
    title: "Velocidade Extrema",
    text: "Sites otimizados para carregar instantaneamente. O Google prioriza sites rápidos, e seu cliente também." 
  },
  { 
    id: 2, 
    icon: Rocket,
    title: "Foco em Vendas",
    text: "Design não é só estética. Cada elemento é posicionado estrategicamente para guiar o visitante até a compra." 
  },
  { 
    id: 3, 
    icon: ShieldCheck,
    title: "Entrega Completa",
    text: "Hospedagem, domínio, SSL e configuração. Você não precisa se preocupar com a parte técnica." 
  },
];

export const WhyMe: React.FC = () => {
  return (
    <Section id="vantagens">
      <div className="relative rounded-[2.5rem] overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl shadow-black/50">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/20 via-slate-950 to-slate-950"></div>
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 p-8 md:p-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-xs font-bold text-purple-400 uppercase tracking-wider mb-6">
                <CheckCircle2 size={14} /> Diferenciais
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Por que escolher um <span className="text-purple-400">especialista</span>?
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Fugimos do "mais do mesmo". Enquanto agências tradicionais demoram meses e entregam projetos genéricos, eu ofereço agilidade, contato direto e uma estrutura moderna focada no crescimento do seu negócio.
              </p>
              
              <div className="hidden lg:block">
                <a 
                  href="#contato"
                  className="inline-flex justify-center items-center px-8 py-4 bg-white text-slate-950 font-bold rounded-xl hover:scale-105 transition-transform shadow-lg shadow-white/10"
                >
                  Saber mais
                </a>
              </div>
            </div>

            {/* Right Cards */}
            <div className="flex flex-col gap-4">
              {benefits.map((benefit) => (
                <div 
                  key={benefit.id} 
                  className="bg-slate-950/50 backdrop-blur-md p-6 rounded-2xl border border-slate-800 hover:border-purple-500/30 hover:bg-slate-900/80 transition-all group"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 min-w-[3rem] bg-slate-900 rounded-xl flex items-center justify-center border border-slate-800 group-hover:border-purple-500/50 transition-colors shadow-lg">
                      <benefit.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg mb-1">{benefit.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{benefit.text}</p>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="lg:hidden mt-4 text-center">
                 <a 
                  href="#contato"
                  className="inline-flex w-full justify-center items-center px-8 py-4 bg-white text-slate-950 font-bold rounded-xl hover:scale-105 transition-transform shadow-lg shadow-white/10"
                >
                  Saber mais
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </Section>
  );
};