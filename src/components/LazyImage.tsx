import React, { useState, useEffect, useRef } from 'react';

// Global cache to track images that have already been loaded in this session
const loadedImagesCache = new Set<string>();

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  isBackground?: boolean;
  useObserver?: boolean;
  threshold?: number;
  rootMargin?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  onLoad?: () => void;
  style?: React.CSSProperties;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'sync' | 'auto';
}

function normalizeSrc(url: string): string {
  if (!url) return '';
  if (url.includes(' ') && !url.includes('%20')) {
    return encodeURI(url);
  }
  return url;
}

export function LazyImage({
  src,
  alt,
  className = '',
  isBackground = false,
  useObserver = false,
  threshold = 0.01,
  rootMargin = '400px',
  referrerPolicy = 'no-referrer',
  onLoad,
  style,
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
}: LazyImageProps) {
  const safeSrc = normalizeSrc(src);
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Reset error/loaded state if src changes
  useEffect(() => {
    setHasError(false);
    if (safeSrc && loadedImagesCache.has(safeSrc)) {
      setLoaded(true);
    }
  }, [safeSrc]);

  // Check if image is already completed upon mount (e.g. from browser cache)
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      if (safeSrc) loadedImagesCache.add(safeSrc);
      setLoaded(true);
    }
  }, [safeSrc]);

  const handleImageLoad = () => {
    if (safeSrc) loadedImagesCache.add(safeSrc);
    setLoaded(true);
    if (onLoad) onLoad();
  };

  const handleImageError = () => {
    // If loading from /images/capas projetos/... failed, try /images/capas-projetos/...
    if (safeSrc.includes('capas%20projetos') || safeSrc.includes('capas projetos')) {
      const fallback = safeSrc.replace(/capas(%20| )projetos/g, 'capas-projetos');
      if (imgRef.current && imgRef.current.src !== fallback) {
        imgRef.current.src = fallback;
        return;
      }
    }
    setHasError(true);
    setLoaded(true);
  };

  if (hasError) {
    if (isBackground) {
      return (
        <div className={`absolute inset-0 z-0 pointer-events-none bg-gradient-to-br from-chumbo/20 via-neutral-900 to-chumbo/40 ${className}`} />
      );
    }
    return (
      <div className={`relative flex items-center justify-center bg-neutral-900/80 border border-white/10 rounded-xl overflow-hidden p-4 text-center ${className}`}>
        <span className="text-xs font-mono text-white/50 font-semibold tracking-wider uppercase">
          {alt || "TEXMAR ENGENHARIA"}
        </span>
      </div>
    );
  }

  if (isBackground) {
    return (
      <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden bg-neutral-950 ${className}`}>
        <img
          ref={imgRef}
          src={safeSrc}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={decoding}
          onLoad={handleImageLoad}
          onError={handleImageError}
          referrerPolicy={referrerPolicy}
          style={style}
          className="w-full h-full object-cover transition-opacity duration-300 ease-in-out"
        />
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={safeSrc}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding={decoding}
      onLoad={handleImageLoad}
      onError={handleImageError}
      referrerPolicy={referrerPolicy}
      style={style}
      className={className}
    />
  );
}

interface LazySectionProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  placeholder?: React.ReactNode;
}

export function LazySection({
  children,
  className = '',
  threshold = 0.01,
  rootMargin = '250px',
  placeholder,
}: LazySectionProps) {
  const [hasBeenVisible, setHasBeenVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasBeenVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return (
    <div ref={sectionRef} className={className}>
      {hasBeenVisible ? (
        <div className="transition-opacity duration-[600ms] ease-in-out opacity-100">
          {children}
        </div>
      ) : (
        placeholder || <div className="min-h-[150px] flex items-center justify-center bg-transparent" />
      )}
    </div>
  );
}
