import React, { useRef, useState, useMemo } from 'react';
import { LazyImage } from './LazyImage';
import { projects, Project } from '../data/projects';

interface CarouselItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

/**
 * Dynamically builds the carousel item list from the "execucaoImages" (Canteiro e Execução)
 * of ALL projects currently registered in the portfolio.
 * 
 * Round-robin interleaving ensures a fair, balanced, and varied distribution across all projects,
 * avoiding concentrating on just one or two projects.
 */
function useDynamicExecutionCarousel(): CarouselItem[] {
  return useMemo(() => {
    const projectImages = projects
      .filter((p) => p.execucaoImages && p.execucaoImages.length > 0)
      .map((p) => ({
        title: p.title,
        images: p.execucaoImages!
      }));

    if (projectImages.length === 0) return [];

    const maxImages = Math.max(...projectImages.map((p) => p.images.length));
    const items: CarouselItem[] = [];
    let idCounter = 1;

    for (let i = 0; i < maxImages; i++) {
      for (const proj of projectImages) {
        if (i < proj.images.length) {
          items.push({
            id: `exec-${idCounter++}`,
            title: proj.title,
            category: 'Canteiro e Execução',
            imageUrl: proj.images[i]
          });
        }
      }
    }

    return items;
  }, []);
}

interface ImageCardProps {
  item: CarouselItem;
  key?: string;
}

function ImageCard({ item }: ImageCardProps) {
  return (
    <div className="relative group/card aspect-[4/5] w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] shrink-0 rounded-2xl overflow-hidden bg-transparent shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer select-none">
      {/* Image element */}
      <LazyImage
        src={item.imageUrl}
        alt={item.title}
        className="w-full h-full object-cover pointer-events-none transform scale-[1.01] group-hover/card:scale-105 transition-transform duration-700"
      />

      {/* Subtle Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Discrete Bottom-Left Legend */}
      <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 z-10 opacity-0 group-hover/card:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/card:translate-y-0 pointer-events-none">
        <div className="bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 text-white shadow-xl flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-orange-fluo animate-pulse shrink-0" />
          <span className="text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase text-white whitespace-nowrap">
            {item.title}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function EngenhariaEmMovimento() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const carouselList = useDynamicExecutionCarousel();

  // Duplicate items array for smooth seamless infinite loop
  const duplicatedList = useMemo(() => [...carouselList, ...carouselList], [carouselList]);

  // Calculate dynamic animation duration so speed remains smooth and calm regardless of image count
  const animationDuration = useMemo(() => {
    return `${Math.max(60, Math.round(carouselList.length * 4))}s`;
  }, [carouselList.length]);

  return (
    <section
      id="engenharia-em-movimento"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-28 relative overflow-hidden bg-transparent"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-chumbo/5 border border-chumbo/10 mb-4">
            <span className="w-2 h-2 rounded-full bg-orange-fluo animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-chumbo uppercase">
              VITRINE VIVA DAS OBRAS
            </span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-chumbo tracking-tight leading-tight mb-4">
            A Engenharia em Movimento
          </h2>

          <p className="font-sans text-sm sm:text-base md:text-lg text-chumbo/70 leading-relaxed max-w-2xl mx-auto">
            Obras reais. Evolução constante. Qualidade em cada etapa.
          </p>
        </div>
      </div>

      {/* Infinite Horizontal Image Carousel Container */}
      <div 
        className="relative w-full overflow-hidden py-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {/* Scrollable / Animated Track */}
        <div 
          className={`flex gap-5 sm:gap-6 w-max transition-all duration-300 ${
            isPaused ? '[animation-play-state:paused]' : '[animation-play-state:running]'
          }`}
          style={{
            animation: `continuousCarousel ${animationDuration} linear infinite`,
            willChange: 'transform'
          }}
        >
          {duplicatedList.map((item, index) => (
            <ImageCard
              key={`${item.id}-${index}`}
              item={item}
            />
          ))}
        </div>
      </div>

      {/* CSS Keyframes injected cleanly for smooth 60fps GPU loop */}
      <style>{`
        @keyframes continuousCarousel {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>
    </section>
  );
}
