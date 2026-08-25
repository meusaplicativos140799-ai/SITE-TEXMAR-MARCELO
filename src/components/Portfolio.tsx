import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LazyImage } from './LazyImage';
import { 
  ArrowUpRight, 
  MapPin, 
  X, 
  ArrowLeft, 
  CheckCircle2, 
  ChevronLeft,
  ChevronRight,
  Camera,
  Video,
  Play,
  ZoomIn
} from 'lucide-react';

import { Project, projects } from '../data/projects';

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'resultado' | 'execucao'>('resultado');
  const [activeGallery, setActiveGallery] = useState<{
    images: string[];
    currentIndex: number;
    title: string;
    credit?: string;
    videoUrl?: string;
  } | null>(null);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const { scrollLeft, scrollWidth, clientWidth } = container;
      
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    // Reset scroll position to 0 so the first project is always displayed initially
    container.scrollLeft = 0;

    const timer = setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft = 0;
        updateScrollButtons();
      }
    }, 50);

    updateScrollButtons();

    const handleScroll = () => {
      updateScrollButtons();
    };

    container.addEventListener('scroll', handleScroll, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      updateScrollButtons();
    });
    resizeObserver.observe(container);

    return () => {
      clearTimeout(timer);
      container.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
    };
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const { scrollLeft, clientWidth } = container;
      
      const firstCard = container.firstElementChild as HTMLElement;
      const gap = window.innerWidth >= 640 ? 24 : 20;
      const cardWidth = firstCard ? firstCard.offsetWidth + gap : clientWidth * 0.75;
      
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      container.scrollTo({
        left: scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Keyboard navigation for the active lightbox carousel
  useEffect(() => {
    if (!activeGallery || activeGallery.images.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveGallery(prev => {
          if (!prev) return null;
          return {
            ...prev,
            currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
          };
        });
      } else if (e.key === 'ArrowRight') {
        setActiveGallery(prev => {
          if (!prev) return null;
          return {
            ...prev,
            currentIndex: (prev.currentIndex + 1) % prev.images.length
          };
        });
      } else if (e.key === 'Escape') {
        setActiveGallery(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeGallery]);

  // Preload project cover images on initial mount for instant card display
  useEffect(() => {
    projects.forEach((proj) => {
      if (proj.image) {
        const img = new Image();
        img.src = proj.image;
      }
    });
  }, []);

  // Preload gallery and execution images for the currently selected project modal only
  useEffect(() => {
    if (selectedProject) {
      const imagesToPreload = [
        ...(selectedProject.galleryImages || []),
        ...(selectedProject.execucaoImages || [])
      ];
      imagesToPreload.forEach((imgUrl) => {
        if (imgUrl && !imgUrl.includes('video') && !imgUrl.includes('player.cloudinary')) {
          const img = new Image();
          img.src = imgUrl;
        }
      });
    }
  }, [selectedProject]);

  // Preload neighboring images in lightbox gallery
  useEffect(() => {
    if (activeGallery && activeGallery.images.length > 1) {
      const { images, currentIndex } = activeGallery;
      const nextIdx = (currentIndex + 1) % images.length;
      const prevIdx = (currentIndex - 1 + images.length) % images.length;

      [nextIdx, prevIdx].forEach((idx) => {
        const url = images[idx];
        if (url && !url.includes('video') && !url.includes('player.cloudinary')) {
          const img = new Image();
          img.src = url;
        }
      });
    }
  }, [activeGallery]);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#0d0e11] border-b border-white/10 relative overflow-hidden">
      {/* Background Section Image with Blur, Dark Overlay and High Contrast Control */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <LazyImage 
          src="/images/obra_ensolarada_1783440377471.webp" 
          alt="Texmar Engenharia Portfólio Fundo" 
          className="w-full h-full object-cover scale-110 blur-[20px] opacity-30 saturate-[1.3] brightness-75 contrast-125"
        />
        {/* Contrast Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0e11]/90 via-[#121418]/75 to-[#0d0e11]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-fluo/10 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0d0e11]/40 to-[#0d0e11]/85" />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16 max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-orange-fluo animate-pulse" />
            <span className="text-orange-fluo font-mono text-xs font-bold uppercase tracking-widest">
              Portfólio de Obras Concluídas
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-4">
            Obras Concluídas
          </h2>
          <p className="font-sans text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
            Navegue pelos resultados finais dos nossos principais projetos executados com rigor técnico, padrão elevado de engenharia e tecnologia BIM.
          </p>
        </div>

        {/* Horizontal Scroll Carousel */}
        <div className="relative group/carousel">
          
          {/* Left Navigation Arrow */}
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            className={`absolute left-2 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 text-white flex items-center justify-center transition-all duration-300 ease-out focus:outline-none ${
              !canScrollLeft
                ? "opacity-0 pointer-events-none scale-75"
                : "opacity-80 hover:opacity-100 hover:scale-108 hover:-translate-x-1 cursor-pointer active:scale-95 md:opacity-0 md:group-hover/carousel:opacity-80 md:group-hover/carousel:hover:opacity-100"
            }`}
            aria-label="Projetos anteriores"
          >
            <ChevronLeft className="h-10 w-10 sm:h-12 sm:w-12 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" strokeWidth={2.5} />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-5 sm:gap-6 pb-8 px-4 -mx-4 sm:px-6 sm:-mx-6 lg:px-8 lg:-mx-8 scrollbar-none snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative aspect-[3/4] w-[320px] sm:w-[380px] md:w-[430px] lg:w-[460px] shrink-0 bg-neutral-900 group rounded-lg overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/10 hover:border-orange-fluo/30 snap-start"
                onClick={() => {
                  setSelectedProject(project);
                  setActiveTab('resultado');
                }}
              >
                {/* Background Image */}
                <LazyImage
                  src={project.image}
                  alt={project.title}
                  loading={index < 2 ? "eager" : "lazy"}
                  fetchPriority={index < 2 ? "high" : "auto"}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                />
                
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-350" />

                {/* Hover highlight overlay */}
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Top-right interactivity indicator */}
                <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-1 group-hover:translate-y-0">
                  <ArrowUpRight className="h-4.5 w-4.5 text-white" />
                </div>

                {/* Year indicator */}
                <div className="absolute top-4 left-4 bg-black/40 backdrop-blur-md text-white/95 text-[10px] font-mono py-1 px-2.5 font-bold tracking-wider rounded-md select-none border border-white/10">
                  {project.year}
                </div>

                {/* Content Card Overlay */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end text-left">
                  <div className="flex gap-0.5 text-orange-fluo text-xs mb-2 tracking-widest select-none">
                    ★★★★★
                  </div>
                  
                  <h3 className="font-display font-bold text-xl sm:text-2xl lg:text-3xl text-white tracking-tight leading-tight mb-4 group-hover:text-orange-fluo transition-colors duration-250">
                    {project.title}
                  </h3>
                  
                  {/* Principal Services (Pills) */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                    {project.services.map((service, sIdx) => (
                      <span 
                        key={sIdx} 
                        className="text-[9px] sm:text-[10px] font-mono font-bold bg-white/10 hover:bg-white/15 text-white/90 border border-white/10 px-2.5 py-0.5 rounded-md tracking-wide uppercase select-none transition-all duration-200"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Navigation Arrow */}
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            className={`absolute right-2 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 text-white flex items-center justify-center transition-all duration-300 ease-out focus:outline-none ${
              !canScrollRight
                ? "opacity-0 pointer-events-none scale-75"
                : "opacity-80 hover:opacity-100 hover:scale-108 hover:translate-x-1 cursor-pointer active:scale-95 md:opacity-0 md:group-hover/carousel:opacity-80 md:group-hover/carousel:hover:opacity-100"
            }`}
            aria-label="Próximos projetos"
          >
            <ChevronRight className="h-10 w-10 sm:h-12 sm:w-12 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]" strokeWidth={2.5} />
          </button>
        </div>

      </div>

      {/* Project Single Gallery Overlay Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-chumbo/95 backdrop-blur-xl flex flex-col justify-start"
            id="portfolio-detail-page"
          >
            {/* Sticky Navigation Bar */}
            <header className="sticky top-0 bg-chumbo/90 backdrop-blur-md border-b border-white/10 px-6 py-4 flex items-center justify-between z-20">
              <button
                onClick={() => setSelectedProject(null)}
                className="flex items-center gap-2 text-sm font-mono font-bold text-white/80 hover:text-orange-fluo transition-colors duration-200 group cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                <span>Voltar</span>
              </button>
              
              <div className="text-center hidden sm:block">
                <span className="text-[11px] font-mono text-orange-fluo tracking-widest font-bold block uppercase">
                  Obra Concluída
                </span>
                <span className="text-white text-xs font-display font-medium opacity-80">
                  {selectedProject.title}
                </span>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="h-10 w-10 rounded-full border border-white/10 hover:border-orange-fluo text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
                aria-label="Fechar galeria"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            {/* Main content frame - Minimalist & Gallery Focused */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
              
              {/* Return to Portfolio button */}
              <div className="mb-6 flex items-center justify-start">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-orange-fluo text-white hover:text-chumbo font-mono text-xs font-bold uppercase tracking-wider border border-white/10 transition-all duration-200 cursor-pointer group active:scale-95"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                  <span>Voltar para o Portfólio</span>
                </button>
              </div>

              {/* Minimalist Project Header */}
              <div className="text-white mb-10 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3 mb-3 text-xs font-mono text-white/60">
                  {selectedProject.obraInfo?.tipoEmpreendimento && (
                    <span className="text-orange-fluo font-bold uppercase tracking-wider">
                      {selectedProject.obraInfo.tipoEmpreendimento}
                    </span>
                  )}
                  {selectedProject.location && (
                    <span className="flex items-center gap-1">
                      • <MapPin className="h-3.5 w-3.5 text-orange-fluo inline" />
                      {selectedProject.location}
                    </span>
                  )}
                  {selectedProject.year && (
                    <span>• {selectedProject.year}</span>
                  )}
                </div>

                <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
                  {selectedProject.title}
                </h1>
              </div>

              {/* Gallery Filter Tabs */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <button
                    onClick={() => setActiveTab('resultado')}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center gap-2 border ${
                      activeTab === 'resultado'
                        ? 'bg-orange-fluo text-chumbo border-orange-fluo shadow-lg shadow-orange-fluo/20'
                        : 'bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border-white/10'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Obra Concluída</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                      activeTab === 'resultado' ? 'bg-chumbo/20 text-chumbo font-black' : 'bg-white/10 text-white/70'
                    }`}>
                      {selectedProject.galleryImages?.length || 0}
                    </span>
                  </button>

                  {selectedProject.execucaoImages && selectedProject.execucaoImages.length > 0 && (
                    <button
                      onClick={() => setActiveTab('execucao')}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer flex items-center gap-2 border ${
                        activeTab === 'execucao'
                          ? 'bg-orange-fluo text-chumbo border-orange-fluo shadow-lg shadow-orange-fluo/20'
                          : 'bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border-white/10'
                      }`}
                    >
                      <Camera className="h-4 w-4" />
                      <span>Canteiro e Execução</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                        activeTab === 'execucao' ? 'bg-chumbo/20 text-chumbo font-black' : 'bg-white/10 text-white/70'
                      }`}>
                        {selectedProject.execucaoImages.length}
                      </span>
                    </button>
                  )}
                </div>

                <span className="text-xs font-mono text-white/50">
                  {activeTab === 'resultado'
                    ? 'Fotos exclusivas da obra concluída'
                    : 'Documentação do processo executivo e canteiro'}
                </span>
              </div>

              {/* Gallery Grid */}
              <div>
                {(activeTab === 'resultado' && selectedProject.videoUrl) ? (
                  <div className="max-w-4xl mx-auto rounded-xl overflow-hidden border border-white/10 bg-black shadow-2xl">
                    <div 
                      className="relative aspect-video bg-neutral-900 cursor-pointer group"
                      onClick={() => setActiveGallery({
                        images: selectedProject.galleryImages,
                        currentIndex: 0,
                        title: `${selectedProject.title} - Obra Concluída`,
                        credit: selectedProject.credit,
                        videoUrl: selectedProject.videoUrl
                      })}
                    >
                      <LazyImage
                        src={selectedProject.galleryImages[0]}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 opacity-90"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <div className="bg-orange-fluo text-chumbo p-5 rounded-full shadow-2xl group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                          <Play className="h-8 w-8 fill-chumbo" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded text-white text-xs font-mono font-bold">
                        Acessar Vídeo do Resultado Final
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {(activeTab === 'resultado' ? selectedProject.galleryImages : (selectedProject.execucaoImages || [])).map((imgUrl, imgIdx) => {
                      const displayImages = activeTab === 'resultado' ? selectedProject.galleryImages : (selectedProject.execucaoImages || []);
                      return (
                        <motion.div
                          key={imgIdx}
                          initial={{ opacity: 0, y: 15 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: imgIdx * 0.04 }}
                          className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-neutral-900 border border-white/10 hover:border-orange-fluo/60 cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
                          onClick={() => setActiveGallery({
                            images: displayImages,
                            currentIndex: imgIdx,
                            title: `${selectedProject.title} - ${activeTab === 'resultado' ? 'Obra Concluída' : 'Canteiro e Execução'}`,
                            credit: selectedProject.credit
                          })}
                        >
                          <LazyImage
                            src={imgUrl}
                            alt={`${selectedProject.title} - ${activeTab === 'resultado' ? 'Obra Concluída' : 'Execução'} - Foto ${imgIdx + 1}`}
                            loading={imgIdx < 3 ? "eager" : "lazy"}
                            fetchPriority={imgIdx < 3 ? "high" : "auto"}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />

                          {/* Hover Overlay */}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-white text-xs font-mono font-bold flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                              <ZoomIn className="h-4 w-4 text-orange-fluo" />
                              <span>AMPLIAR ({imgIdx + 1}/{displayImages.length})</span>
                            </div>
                          </div>

                          {/* Photo Number Pill */}
                          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono text-white/90 border border-white/10">
                            {imgIdx + 1} / {displayImages.length}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {/* Credit Notice if applicable */}
                {selectedProject.credit && (
                  <p className="mt-8 text-xs font-mono text-white/40 text-center">
                    {selectedProject.credit}
                  </p>
                )}
              </div>

              {/* Bottom Return to Portfolio Button */}
              <div className="mt-12 pt-8 border-t border-white/10 flex justify-center">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-orange-fluo text-white hover:text-chumbo font-mono text-xs font-bold uppercase tracking-wider border border-white/10 transition-all duration-200 cursor-pointer group active:scale-95 shadow-md"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                  <span>Voltar para o Portfólio</span>
                </button>
              </div>

            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* High-Resolution Fullscreen Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveGallery(null)}
          >
            {/* Top Bar with Title and Close */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-50 pointer-events-none">
              <div className="pointer-events-auto">
                <span className="text-orange-fluo text-xs font-mono font-bold tracking-widest uppercase block mb-0.5">
                  OBRA CONCLUÍDA
                </span>
                <h4 className="font-display font-bold text-sm sm:text-base text-white/90">
                  {activeGallery.title}
                </h4>
              </div>

              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveGallery(null);
                }}
                className="pointer-events-auto text-white/80 hover:text-white px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 hover:border-white/20 flex items-center gap-1.5 transition-all cursor-pointer font-sans text-xs font-semibold tracking-wider"
                aria-label="Voltar para a obra"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Voltar</span>
              </button>
            </div>

            {/* Left/Right Navigation Arrows */}
            {activeGallery.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveGallery({
                      ...activeGallery,
                      currentIndex: (activeGallery.currentIndex - 1 + activeGallery.images.length) % activeGallery.images.length
                    });
                  }}
                  className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white hover:text-orange-fluo h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 hover:border-orange-fluo/50 flex items-center justify-center transition-all cursor-pointer z-50"
                  aria-label="Imagem anterior"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveGallery({
                      ...activeGallery,
                      currentIndex: (activeGallery.currentIndex + 1) % activeGallery.images.length
                    });
                  }}
                  className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white hover:text-orange-fluo h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 hover:border-orange-fluo/50 flex items-center justify-center transition-all cursor-pointer z-50"
                  aria-label="Próxima imagem"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            {/* Main Lightbox Viewport */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-5xl w-full max-h-[70vh] sm:max-h-[75vh] rounded-lg overflow-hidden flex flex-col items-center justify-center my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                {activeGallery.videoUrl ? (
                  <motion.div
                    key="video-player"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="w-full max-w-4xl aspect-video rounded-lg overflow-hidden border border-white/10 shadow-2xl bg-black"
                  >
                    <iframe
                      src={activeGallery.videoUrl}
                      className="w-full h-full border-0"
                      allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                      allowFullScreen
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                ) : (
                  <motion.img 
                    key={activeGallery.currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                    src={activeGallery.images[activeGallery.currentIndex]} 
                    alt={`${activeGallery.title} - Foto ${activeGallery.currentIndex + 1}`} 
                    className="max-w-full max-h-[70vh] sm:max-h-[75vh] object-contain border border-white/10 rounded-lg shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                )}
              </AnimatePresence>

              {/* Credit Seal if available */}
              {activeGallery.credit && (
                <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm text-white text-[10px] sm:text-xs font-sans px-3 py-1.5 rounded-md select-none pointer-events-none z-10 border border-white/10 shadow-lg">
                  {activeGallery.credit}
                </div>
              )}
            </motion.div>

            {/* Bottom Controls */}
            <div className="absolute bottom-6 left-0 right-0 flex flex-col items-center gap-3 select-none">
              {activeGallery.images.length > 1 && !activeGallery.videoUrl && (
                <div className="flex gap-2">
                  {activeGallery.images.map((_, dotIdx) => (
                    <button
                      key={dotIdx}
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveGallery({
                          ...activeGallery,
                          currentIndex: dotIdx
                        });
                      }}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        dotIdx === activeGallery.currentIndex ? 'w-6 bg-orange-fluo' : 'w-2 bg-white/30 hover:bg-white/50'
                      }`}
                      aria-label={`Ir para imagem ${dotIdx + 1}`}
                    />
                  ))}
                </div>
              )}
              
              <div className="bg-black/50 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-white/70 text-xs font-mono tracking-wider">
                {activeGallery.videoUrl ? (
                  <>Vídeo de Apresentação</>
                ) : activeGallery.images.length > 1 ? (
                  <>Foto {activeGallery.currentIndex + 1} de {activeGallery.images.length}</>
                ) : (
                  <>Visualização Única</>
                )}
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveGallery(null);
                }}
                className="mt-1 text-white/80 hover:text-white px-5 py-2 rounded-full border border-white/10 hover:border-white/20 bg-white/10 hover:bg-white/20 font-sans text-xs font-semibold tracking-wider flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Voltar
              </button>

              {!activeGallery.videoUrl && (
                <p className="text-white/40 text-[10px] font-mono tracking-wider text-center hidden sm:block">
                  Use as setas do teclado ou clique nas setas laterais para navegar
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
