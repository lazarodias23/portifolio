import React from 'react';
import { Mail, Instagram, Linkedin, Code2 } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-slate-950 border-t border-slate-900">
      <div className="py-10 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-slate-800 rounded-full">
              <Code2 className="text-purple-400 w-6 h-6" />
            </div>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-white transition-colors">
              <Instagram className="w-6 h-6" />
            </a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:contact@lazaro.dev" className="text-slate-500 hover:text-white transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>

          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};