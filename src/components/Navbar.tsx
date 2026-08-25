import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Especialidades', href: '#especialidades' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'Obra 360°', href: '#acompanhamento-3d' },
    { name: 'Metodologia', href: '#processo' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Fale Conosco', href: '#contato' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80; // height of navbar
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-black/80 backdrop-blur-md shadow-lg border-b border-white/10 py-4' 
          : 'bg-chumbo/25 backdrop-blur-md border-b border-white/5 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center group focus:outline-none"
            id="nav-logo"
          >
            <Logo className="h-8 transition-transform duration-300 group-hover:scale-[1.02] text-white" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-sans text-sm font-medium transition-colors duration-200 py-2 relative group ${
                    scrolled 
                      ? 'text-white/80 hover:text-orange-fluo' 
                      : 'text-white/85 hover:text-orange-fluo'
                  }`}
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-orange-fluo transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
            
            {/* CTA Button */}
            <a
              href="#contato"
              onClick={(e) => handleLinkClick(e, '#contato')}
              className="inline-flex items-center gap-1.5 bg-orange-fluo text-white px-5 py-2.5 text-sm font-semibold tracking-wide hover:bg-chumbo hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm shadow-orange-fluo/20 rounded-lg"
              id="nav-cta"
            >
              Solicitar Análise Técnica
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 focus:outline-none transition-colors duration-200 text-white hover:text-orange-fluo"
              aria-label="Toggle menu"
              id="nav-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100 border-b border-paper py-4 bg-white/90 backdrop-blur-md shadow-lg' : 'max-h-0 opacity-0 overflow-hidden pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="block px-3 py-3 font-sans text-base font-medium text-chumbo/90 hover:bg-paper hover:text-orange-fluo transition-all"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 px-3">
            <a
              href="#contato"
              onClick={(e) => handleLinkClick(e, '#contato')}
              className="w-full flex items-center justify-center gap-2 bg-orange-fluo text-white py-3 px-4 font-semibold hover:bg-chumbo transition-colors duration-200 rounded-lg"
            >
              Solicitar Análise Técnica
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
