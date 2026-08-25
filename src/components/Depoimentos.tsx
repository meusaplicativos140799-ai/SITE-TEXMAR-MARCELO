import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ZoomIn, X, ChevronLeft, ChevronRight, Camera, Layers, Filter } from 'lucide-react';
import { LazyImage } from './LazyImage';

interface WallImage {
  id: string;
  src: string;
  title: string;
  category: 'execucao' | 'hospitalar' | 'comercial' | 'institucional';
  categoryLabel: string;
  project: string;
  credit?: string;
  aspectRatio?: string; // e.g., 'aspect-[4/5]', 'aspect-[16/10]', 'aspect-square'
}

export default function Depoimentos() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [activeLightbox, setActiveLightbox] = useState<{
    index: number;
  } | null>(null);

  const images: WallImage[] = [
    // 7 imagens do resultado final do HPlástica Hospital para Hospitalar & Clínicas
    {
      id: 'hplastica-res-1',
      src: 'https://i.ibb.co/wZ54V4G2/resultado-1.webp',
      title: 'Fachada & Acesso Principal - HPlástica',
      category: 'hospitalar',
      categoryLabel: 'Hospitalar',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'hplastica-res-2',
      src: 'https://i.ibb.co/4ZLY1pdm/resultado-2.webp',
      title: 'Consultórios & Áreas Técnicas',
      category: 'hospitalar',
      categoryLabel: 'Hospitalar',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-square'
    },
    {
      id: 'hplastica-res-3',
      src: 'https://i.ibb.co/Zz5G8fgc/resultado-3.webp',
      title: 'Corredores & Climatização Hospitalar',
      category: 'hospitalar',
      categoryLabel: 'Hospitalar',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[4/3]'
    },
    {
      id: 'hplastica-res-4',
      src: 'https://i.ibb.co/23S3QRS6/resultado-4.webp',
      title: 'Suíte Hospitalar & Acabamentos de Alto Padrão',
      category: 'hospitalar',
      categoryLabel: 'Hospitalar',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'hplastica-res-5',
      src: 'https://i.ibb.co/zVfD3bqh/resultado-5.webp',
      title: 'Instalações Especiais & Iluminação',
      category: 'hospitalar',
      categoryLabel: 'Hospitalar',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[4/5]'
    },
    {
      id: 'hplastica-res-6',
      src: 'https://i.ibb.co/YTcJ9Gkt/resultado-6.webp',
      title: 'Recepção Executiva & Atendimento',
      category: 'hospitalar',
      categoryLabel: 'Hospitalar',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[4/5]'
    },
    {
      id: 'hplastica-res-7',
      src: 'https://i.ibb.co/Kj009X9R/resultado-7.webp',
      title: 'Visão Geral das Instalações Hospitalares',
      category: 'hospitalar',
      categoryLabel: 'Hospitalar',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[16/10]'
    },
    // 6 imagens do projeto Restaurante Figata para Comercial & Gastronomia (mesmas da subgaleria Resultado)
    {
      id: 'figata-res-1',
      src: 'https://i.ibb.co/HLKrxQkL/1.webp',
      title: 'Salão Principal & Arquitetura Gastronômica',
      category: 'comercial',
      categoryLabel: 'Comercial',
      project: 'Restaurante Figata',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'figata-res-2',
      src: 'https://i.ibb.co/spxrjB5N/2.webp',
      title: 'Design de Interiores & Iluminação Cênica',
      category: 'comercial',
      categoryLabel: 'Comercial',
      project: 'Restaurante Figata',
      aspectRatio: 'aspect-[4/5]'
    },
    {
      id: 'figata-res-3',
      src: 'https://i.ibb.co/5gXp6gRg/3.webp',
      title: 'Ambientação & Movelaria Customizada',
      category: 'comercial',
      categoryLabel: 'Comercial',
      project: 'Restaurante Figata',
      aspectRatio: 'aspect-square'
    },
    {
      id: 'figata-res-4',
      src: 'https://i.ibb.co/Psn7Wh57/4.webp',
      title: 'Detalhamento Fino & Acabamentos Especiais',
      category: 'comercial',
      categoryLabel: 'Comercial',
      project: 'Restaurante Figata',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'figata-res-5',
      src: 'https://i.ibb.co/gF7dSpfG/5.webp',
      title: 'Área do Bar e Atendimento Gastronômico',
      category: 'comercial',
      categoryLabel: 'Comercial',
      project: 'Restaurante Figata',
      aspectRatio: 'aspect-[4/5]'
    },
    {
      id: 'figata-res-6',
      src: 'https://i.ibb.co/C34Z11Cx/6.webp',
      title: 'Visão Geral & Acabamento Concluído',
      category: 'comercial',
      categoryLabel: 'Comercial',
      project: 'Restaurante Figata',
      aspectRatio: 'aspect-[4/3]'
    },
    // 6 imagens do projeto ICM Praia do Canto para Edificação Institucional
    {
      id: 'icm-1',
      src: 'https://i.ibb.co/tPBRchsp/IMG-1852.webp',
      title: 'Acesso e Entrada Principal - ICM Praia do Canto',
      category: 'institucional',
      categoryLabel: 'Institucional',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-[4/3]'
    },
    {
      id: 'icm-2',
      src: 'https://i.ibb.co/kgDNxvFB/IMG-1853.webp',
      title: 'Nave Principal & Design Amadeirado',
      category: 'institucional',
      categoryLabel: 'Institucional',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'icm-3',
      src: 'https://i.ibb.co/4Zn6fkdX/IMG-1854.webp',
      title: 'Auditório Institucional & Acústica',
      category: 'institucional',
      categoryLabel: 'Institucional',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-[4/5]'
    },
    {
      id: 'icm-4',
      src: 'https://i.ibb.co/svkD1qvR/IMG-1855.webp',
      title: 'Acabamentos Internos & Iluminação Técnica',
      category: 'institucional',
      categoryLabel: 'Institucional',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-square'
    },
    {
      id: 'icm-5',
      src: 'https://i.ibb.co/vxYcGGbV/IMG-1857.webp',
      title: 'Estrutura e Visão Panorâmica do Salão',
      category: 'institucional',
      categoryLabel: 'Institucional',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'icm-6',
      src: 'https://i.ibb.co/22Rb2D6/IMG-1858.webp',
      title: 'Áreas de Apoio & Circulação Institucional',
      category: 'institucional',
      categoryLabel: 'Institucional',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-[4/3]'
    },
    // 6 imagens de Canteiro de Obras & Execuções
    {
      id: 'exec-1',
      src: 'https://i.ibb.co/zTRwG5Lm/IMG-0956.webp',
      title: 'Armação de Concreto Armado & Canteiro',
      category: 'execucao',
      categoryLabel: 'Execução',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-square'
    },
    {
      id: 'exec-2',
      src: 'https://i.ibb.co/nHBzwPp/IMG-0335.webp',
      title: 'Escavação & Fundação Profunda',
      category: 'execucao',
      categoryLabel: 'Execução',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-[4/3]'
    },
    {
      id: 'exec-3',
      src: 'https://i.ibb.co/008Tsrg/20200910-100027.webp',
      title: 'Concretagem Estrutural & Lajes',
      category: 'execucao',
      categoryLabel: 'Execução',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'exec-4',
      src: 'https://i.ibb.co/YF9NvsRN/IMG-0949.webp',
      title: 'Preparação do Terreno & Perfuratriz',
      category: 'execucao',
      categoryLabel: 'Execução',
      project: 'ICM Praia do Canto',
      aspectRatio: 'aspect-[4/5]'
    },
    {
      id: 'exec-5',
      src: 'https://i.ibb.co/39dFm12n/20200908-083855.webp',
      title: 'Montagem de Formas & Laje Estrutural',
      category: 'execucao',
      categoryLabel: 'Execução',
      project: 'HPlástica Hospital',
      aspectRatio: 'aspect-[16/10]'
    },
    {
      id: 'exec-6',
      src: 'https://i.ibb.co/FbKFfWNj/20191014-104104.webp',
      title: 'Início de Obras e Demolição Técnica',
      category: 'execucao',
      categoryLabel: 'Execução',
      project: 'Ótica Vizzi',
      aspectRatio: 'aspect-square'
    }
  ];

  const filteredImages = selectedCategory === 'todos' 
    ? images.filter(img => img.category !== 'execucao') 
    : images.filter(img => img.category === selectedCategory);

  const categories = [
    { id: 'todos', label: 'Todas as Imagens' },
    { id: 'execucao', label: 'Canteiro & Execução' },
    { id: 'hospitalar', label: 'Hospitalar & Clínicas' },
    { id: 'comercial', label: 'Comercial & Gastronomia' },
    { id: 'institucional', label: 'Edificação Institucional' },
  ];

  // Lightbox keyboard navigation
  useEffect(() => {
    if (activeLightbox === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        setActiveLightbox(prev => prev ? {
          index: (prev.index - 1 + filteredImages.length) % filteredImages.length
        } : null);
      } else if (e.key === 'ArrowRight') {
        setActiveLightbox(prev => prev ? {
          index: (prev.index + 1) % filteredImages.length
        } : null);
      } else if (e.key === 'Escape') {
        setActiveLightbox(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightbox, filteredImages.length]);

  return (
    <section id="depoimentos" className="py-20 lg:py-28 bg-transparent relative overflow-hidden">
      {/* Background Watermark */}
      <LazyImage 
        isBackground
        src="/images/header5.avif" 
        alt="" 
        className="opacity-[0.05] saturate-[1.1]"
      />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-orange-fluo uppercase block mb-3">
            MURAL TÉCNICO & REGISTROS
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-chumbo tracking-tight leading-tight mb-4">
            Imagens que falam por si
          </h2>
          <p className="font-sans text-sm sm:text-base text-chumbo/70 leading-relaxed max-w-2xl mx-auto">
            Explore de forma fluida a precisão técnica, a qualidade dos acabamentos e o rigor na execução dos nossos empreendimentos.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setActiveLightbox(null);
              }}
              className={`px-4 py-2 text-xs font-mono font-bold tracking-wide transition-all duration-200 rounded-lg cursor-pointer flex items-center gap-1.5 ${
                selectedCategory === cat.id
                  ? 'bg-chumbo text-white shadow-md'
                  : 'bg-white/80 text-chumbo/70 hover:bg-white hover:text-chumbo border border-chumbo/10'
              }`}
            >
              {selectedCategory === cat.id && <Camera className="h-3.5 w-3.5 text-orange-fluo" />}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Wall Grid - Masonry style */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.03 }}
                onClick={() => setActiveLightbox({ index })}
                className="break-inside-avoid mb-6 relative rounded-2xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 bg-transparent"
              >
                {/* Image Container */}
                <div className={`relative w-full overflow-hidden bg-transparent ${item.aspectRatio || 'aspect-[16/10]'}`}>
                  <LazyImage 
                    src={item.src} 
                    alt={item.title} 
                    loading={index < 4 ? "eager" : "lazy"}
                    fetchPriority={index < 4 ? "high" : "auto"}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category Badge top right - Always readable */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="text-[10px] font-mono font-bold bg-black/60 backdrop-blur-md text-white px-2.5 py-1 rounded-md border border-white/20 shadow-sm">
                      {item.categoryLabel}
                    </span>
                  </div>

                  {/* Gradient Overlay for hover state */}
                  <div className="absolute inset-0 bg-gradient-to-t from-chumbo/90 via-chumbo/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 z-10">
                    {/* Top action: Zoom icon */}
                    <div className="flex justify-end">
                      <span className="p-2.5 bg-orange-fluo text-chumbo rounded-full shadow-lg transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>

                    {/* Bottom info: Project & Title */}
                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-[10px] font-mono font-extrabold text-orange-fluo uppercase tracking-wider block mb-1">
                        {item.project}
                      </span>
                      <h4 className="font-display font-bold text-sm sm:text-base text-white drop-shadow-sm leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[11px] font-mono text-white/70 mt-2 flex items-center gap-1">
                        <span>Clique para ampliar</span>
                        <span className="text-orange-fluo font-bold">→</span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Interactive Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {activeLightbox !== null && filteredImages[activeLightbox.index] && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
              onClick={() => setActiveLightbox(null)}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white/80 hover:text-orange-fluo bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all duration-200 z-50 cursor-pointer"
                title="Fechar"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Prev Button */}
              {filteredImages.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveLightbox({
                      index: (activeLightbox.index - 1 + filteredImages.length) % filteredImages.length
                    });
                  }}
                  className="absolute left-3 sm:left-6 text-white/80 hover:text-orange-fluo bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 z-50 cursor-pointer"
                  title="Imagem anterior"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
              )}

              {/* Next Button */}
              {filteredImages.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveLightbox({
                      index: (activeLightbox.index + 1) % filteredImages.length
                    });
                  }}
                  className="absolute right-3 sm:right-6 text-white/80 hover:text-orange-fluo bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all duration-200 z-50 cursor-pointer"
                  title="Próxima imagem"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              )}

              {/* Main Lightbox Content */}
              <div 
                className="max-w-5xl max-h-[88vh] flex flex-col items-center justify-center relative"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.div
                  key={activeLightbox.index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="relative rounded-xl overflow-hidden border border-white/10 bg-black/50 shadow-2xl max-h-[75vh]"
                >
                  <img
                    src={filteredImages[activeLightbox.index].src}
                    alt={filteredImages[activeLightbox.index].title}
                    className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
                  />
                </motion.div>

                {/* Lightbox Caption */}
                <div className="mt-4 text-center text-white max-w-xl px-4">
                  <div className="flex items-center justify-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[10px] font-mono font-bold bg-orange-fluo text-chumbo px-2.5 py-0.5 rounded uppercase">
                      {filteredImages[activeLightbox.index].project}
                    </span>
                    <span className="text-[10px] font-mono text-white/60">
                      {activeLightbox.index + 1} / {filteredImages.length}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">
                    {filteredImages[activeLightbox.index].title}
                  </h3>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
