import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Deliverables } from './components/Deliverables';
import { Portfolio } from './components/Portfolio';
import { WhyMe } from './components/WhyMe';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-sans selection:bg-purple-500/30 selection:text-purple-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Deliverables />
        <Portfolio />
        <Testimonials />
        <WhyMe />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;