import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight, HardHat, Cpu, CheckCircle } from 'lucide-react';

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  const backgroundImages = [
    "https://i.ibb.co/rfmqtwpF/1.webp",
    "https://i.ibb.co/8g85sPQy/3.webp",
    "https://i.ibb.co/GQwLhm0M/4.webp",
    "https://i.ibb.co/jk408DMz/6.webp",
    "https://i.ibb.co/S4NmHfm8/5.webp"
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % backgroundImages.length);
    }, 9000); // Increased to 9 seconds per slide for a longer, more premium display
    return () => clearInterval(timer);
  }, [backgroundImages.length]);

  const handleCtaClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector('#contato');
    if (targetElement) {
      const offset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const tickerItems = [
    "Planejamento Estratégico",
    "Controle de Obras",
    "Tecnologia BIM",
    "Execução de Alto Padrão",
    "Acompanhamento Técnico",
    "Transparência em Cada Etapa",
  ];

  return (
    <section 
      id="home" 
      className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 bg-black overflow-hidden border-b border-white/5"
    >
      {/* Background Decorative Tech Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.04]" aria-hidden="true">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Background Subtle Tech Shapes */}
      <div className="absolute -top-40 right-[-10%] w-[50vw] h-[50vw] rounded-full border border-white/[0.04] pointer-events-none z-0" />
      <div className="absolute bottom-10 left-[-5%] w-[30vw] h-[30vw] rounded-full border border-white/[0.03] pointer-events-none z-0" />

      {/* Premium Elegant Crossfade Background Carousel Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-black">
        {backgroundImages.map((src, index) => {
          const isActive = index === currentImageIndex;
          return (
            <div
              key={src}
              className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
                isActive ? 'opacity-[0.62]' : 'opacity-0'
              }`}
            >
              <img 
                src={src} 
                alt={`Modern building slide ${index + 1}`} 
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "low"}
                decoding="async"
                className={`w-full h-full object-cover transition-transform duration-[9000ms] ease-out ${
                  isActive ? 'scale-110' : 'scale-100'
                }`}
                referrerPolicy="no-referrer"
              />
            </div>
          );
        })}
        {/* Radial vignette fade to keep corners dark and center focused, balanced with text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/60 to-black" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
        <div className="max-w-4xl flex flex-col items-start">
          {/* Chapéu */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 mb-4 justify-start"
          >
            <span className="h-[2px] w-8 bg-orange-fluo"></span>
            <span className="text-xs sm:text-sm font-bold tracking-[0.2em] text-orange-fluo uppercase font-mono">
              ENGENHARIA, TECNOLOGIA E PRECISÃO
            </span>
          </motion.div>

          {/* Título H1 */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-montserrat font-bold text-3xl sm:text-5xl lg:text-[60px] text-white tracking-tight leading-tight lg:leading-[75px] mb-6 text-left w-full max-w-full lg:w-[893px] h-auto lg:h-[143px]"
            id="hero-title"
          >
            Sua obra merece mais do que execução. Merece gestão.
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-sans text-base sm:text-[17px] text-white/80 leading-relaxed max-w-3xl mb-10 text-left w-full max-w-full lg:w-[721px]"
            id="hero-subtitle"
          >
            Na Texmar Engenharia, unimos planejamento, tecnologia e acompanhamento técnico para reduzir imprevistos, otimizar recursos e entregar obras com alto padrão de qualidade.
          </motion.p>

          {/* Buttons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 w-full sm:w-auto"
          >
            <button
              onClick={handleCtaClick}
              className="bg-orange-fluo text-white px-8 py-4 text-base font-semibold tracking-wide hover:bg-white hover:text-chumbo hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-orange-fluo/15 flex items-center justify-center gap-2 group cursor-pointer rounded-lg w-full sm:w-auto"
              id="hero-cta-btn"
            >
              Solicitar Análise Técnica
              <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                const targetElement = document.querySelector('#portfolio');
                if (targetElement) {
                  window.scrollTo({
                    top: targetElement.getBoundingClientRect().top + window.pageYOffset - 80,
                    behavior: 'smooth'
                  });
                }
              }}
              className="border border-white/20 hover:border-white/60 text-white px-8 py-4 text-base font-semibold tracking-wide hover:bg-white/10 transition-all duration-200 flex items-center justify-center gap-2 rounded-lg w-full sm:w-auto"
            >
              Ver Portfólio
            </a>
          </motion.div>
        </div>

        {/* Technical Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-8 border-t border-white/10"
        >
          <div>
            <span className="font-display font-black text-xl sm:text-2xl text-orange-fluo block">+ Planejamento</span>
            <span 
              className="text-xs sm:text-sm font-sans text-white/65 block mt-2 leading-relaxed w-full max-w-full lg:w-[181px]"
            >
              Obras organizadas desde o primeiro dia.
            </span>
          </div>
          <div>
            <span className="font-display font-black text-xl sm:text-2xl text-white block">+ Controle</span>
            <span 
              className="text-xs sm:text-sm font-sans text-white/65 block mt-2 leading-relaxed w-full max-w-full lg:w-[228px]"
            >
              Gestão eficiente de custos, prazos e qualidade.
            </span>
          </div>
          <div>
            <span className="font-display font-black text-xl sm:text-2xl text-white block">+ Tecnologia</span>
            <span 
              className="text-xs sm:text-sm font-sans text-white/65 block mt-2 leading-relaxed w-full max-w-full lg:w-[202px]"
            >
              BIM aplicado para reduzir erros e otimizar a execução.
            </span>
          </div>
          <div>
            <span className="font-display font-black text-xl sm:text-2xl text-white block">+ Confiança</span>
            <span className="text-xs sm:text-sm font-sans text-white/65 block mt-2 leading-relaxed w-full max-w-full">
              Acompanhamento técnico com transparência em cada etapa.
            </span>
          </div>
        </motion.div>
      </div>

      {/* Continuos Marquee Banner (Loop Infinito) */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/5 text-white py-4 overflow-hidden select-none border-t border-b border-white/10">
        <div className="flex w-full">
          <div className="animate-marquee flex whitespace-nowrap gap-12 text-sm font-mono tracking-[0.25em] font-semibold text-white/90">
            {/* Double items for smooth loop wrap */}
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, index) => (
              <span key={index} className="flex items-center gap-3">
                <span>{item}</span>
                <span className="h-1.5 w-1.5 bg-orange-fluo rounded-full"></span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
