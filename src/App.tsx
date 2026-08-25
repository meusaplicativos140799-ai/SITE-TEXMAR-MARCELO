import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Especialidades from './components/Especialidades';
import Diferenciais from './components/Diferenciais';
import Portfolio from './components/Portfolio';
import Acompanhamento3D from './components/Acompanhamento3D';
import Processo from './components/Processo';
import CapacidadeTecnica from './components/CapacidadeTecnica';
import Depoimentos from './components/Depoimentos';
import EngenhariaEmMovimento from './components/EngenhariaEmMovimento';
import ContatoFAQ from './components/ContatoFAQ';
import Footer from './components/Footer';
import { LazyImage } from './components/LazyImage';

export default function App() {
  return (
    <div className="min-h-screen bg-white relative">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Sections flow */}
      <main>
        {/* 1. Hero / Marquee Section */}
        <Hero />

        {/* Unified Continuous Background Container for all sections below the Hero */}
        <div className="relative overflow-hidden bg-paper">
          {/* Continuous Unified Background Image Layer for the entire rest of the site */}
          <LazyImage 
            isBackground
            src="/images/header6.avif" 
            alt="" 
            className="opacity-[0.12] saturate-[1.1] blur-[30px]"
          />
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-paper/40 to-paper" />
          </div>

          <div className="relative z-10">
            {/* 2. Specialties Section */}
            <Especialidades />

            {/* 3. Differentiators Section */}
            <Diferenciais />

            {/* 4. Portfolio Section */}
            <Portfolio />

            {/* 4.5. Real-time 3D Integrated Site Tracking & Simulation Section */}
            <Acompanhamento3D />

            {/* 5. Process Section */}
            <Processo />

            {/* 6. Technical Capacity Section */}
            <CapacidadeTecnica />

            {/* 7. Testimonials Section / Image Wall */}
            <Depoimentos />

            {/* 7.5. Continuous Video Carousel Section - A Engenharia em Movimento */}
            <EngenhariaEmMovimento />

            {/* 8. Contact & FAQ Section */}
            <ContatoFAQ />
          </div>
        </div>
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
