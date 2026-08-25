import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const scrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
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

  return (
    <footer className="bg-chumbo text-white pt-16 pb-8 border-t border-chumbo/10 relative overflow-hidden" id="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Logo Column */}
          <div className="lg:col-span-5 space-y-6">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, '#home')}
              className="inline-flex items-center group"
            >
              <Logo className="h-10 text-white transition-transform duration-300 group-hover:scale-102" />
            </a>
            
            <p className="font-sans text-sm text-white/70 leading-relaxed max-w-sm">
              Desde 2019, a TEXMAR Engenharia planeja, gerencia e executa obras com foco em organização, transparência e excelência. Aliamos experiência prática à tecnologia BIM para oferecer mais controle, previsibilidade e qualidade em cada etapa da execução.
            </p>

            {/* Social media links */}
            <div className="flex gap-4">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-9 w-9 bg-white/5 hover:bg-orange-fluo hover:text-white text-white/80 flex items-center justify-center transition-colors duration-200 rounded-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a 
                href="https://www.instagram.com/texmarengenharia/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-9 w-9 bg-white/5 hover:bg-orange-fluo hover:text-white text-white/80 flex items-center justify-center transition-colors duration-200 rounded-lg"
                aria-label="Instagram"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-widest text-orange-fluo uppercase">
              Navegação
            </h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleLinkClick(e, '#home')}
                  className="font-sans text-sm text-white/75 hover:text-orange-fluo transition-colors duration-150 inline-flex items-center gap-1 group"
                >
                  Home
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              </li>
              <li>
                <a 
                  href="#especialidades" 
                  onClick={(e) => handleLinkClick(e, '#especialidades')}
                  className="font-sans text-sm text-white/75 hover:text-orange-fluo transition-colors duration-150 inline-flex items-center gap-1 group"
                >
                  Especialidades
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              </li>
              <li>
                <a 
                  href="#portfolio" 
                  onClick={(e) => handleLinkClick(e, '#portfolio')}
                  className="font-sans text-sm text-white/75 hover:text-orange-fluo transition-colors duration-150 inline-flex items-center gap-1 group"
                >
                  Portfólio
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              </li>
              <li>
                <a 
                  href="#acompanhamento-3d" 
                  onClick={(e) => handleLinkClick(e, '#acompanhamento-3d')}
                  className="font-sans text-sm text-white/75 hover:text-orange-fluo transition-colors duration-150 inline-flex items-center gap-1 group"
                >
                  Obra 360°
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              </li>
              <li>
                <a 
                  href="#processo" 
                  onClick={(e) => handleLinkClick(e, '#processo')}
                  className="font-sans text-sm text-white/75 hover:text-orange-fluo transition-colors duration-150 inline-flex items-center gap-1 group"
                >
                  Metodologia
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              </li>
              <li>
                <a 
                  href="#faq" 
                  onClick={(e) => handleLinkClick(e, '#faq')}
                  className="font-sans text-sm text-white/75 hover:text-orange-fluo transition-colors duration-150 inline-flex items-center gap-1 group"
                >
                  FAQ
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              </li>
              <li>
                <a 
                  href="#contato" 
                  onClick={(e) => handleLinkClick(e, '#contato')}
                  className="font-sans text-sm text-white/75 hover:text-orange-fluo transition-colors duration-150 inline-flex items-center gap-1 group"
                >
                  Fale Conosco
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-sm tracking-widest text-orange-fluo uppercase">
              Escritório Técnico
            </h4>
            <div className="space-y-3.5 text-sm">
              <div className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-orange-fluo flex-shrink-0 mt-0.5" />
                <p className="font-sans text-white/75 leading-relaxed">
                  Rod. do Sol, 1490<br />
                  Praia de Itaparica, Vila Velha - ES<br />
                  CEP 29102-020
                </p>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="h-5 w-5 text-orange-fluo flex-shrink-0" />
                <a href="tel:+5527992364656" className="font-mono text-white/75 hover:text-orange-fluo transition-colors">
                  +55 (27) 99236-4656
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="h-5 w-5 text-orange-fluo flex-shrink-0" />
                <a href="mailto:contato@texmarengenharia.com.br" className="font-mono text-white/75 hover:text-orange-fluo transition-colors">
                  contato@texmarengenharia.com.br
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-white/40">
          <p>
            © 2026 Texmar Engenharia. Todos os direitos reservados. CNPJ: 34.762.511/0001-62.
          </p>
          
          <button 
            onClick={scrollUp}
            className="flex items-center gap-1 bg-white/5 hover:bg-orange-fluo text-white/60 hover:text-white py-2 px-3 tracking-wider transition-colors duration-200 rounded-lg"
            id="back-to-top"
          >
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
