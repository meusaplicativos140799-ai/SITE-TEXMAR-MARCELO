import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import { LazyImage } from './LazyImage';

export default function ContatoFAQ() {
  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: "Como a TEXMAR acompanha o andamento da obra?",
      answer: "Nossa equipe realiza acompanhamento técnico contínuo por meio de visitas em campo, fiscalização da execução e gestão de todas as etapas da obra. Além disso, disponibilizamos informações atualizadas para que o cliente acompanhe o progresso com mais transparência e segurança."
    },
    {
      question: "Quais tipos de obras a TEXMAR executa?",
      answer: "Atuamos na execução de obras residenciais de alto padrão, edificações comerciais, industriais e empreendimentos particulares, sempre com foco em planejamento, qualidade e controle da execução."
    },
    {
      question: "Como a metodologia BIM beneficia minha obra?",
      answer: "Utilizamos a metodologia BIM para planejar e gerenciar a obra com maior precisão. Isso permite identificar interferências antes da execução, reduzir retrabalhos, otimizar recursos e proporcionar mais previsibilidade durante todo o processo."
    },
    {
      question: "Como a TEXMAR garante o cumprimento de prazos e qualidade?",
      answer: "Cada obra é conduzida com planejamento estratégico, cronograma estruturado, acompanhamento técnico e controle contínuo da execução. Esse processo reduz imprevistos e assegura que cada etapa seja realizada conforme os padrões de qualidade estabelecidos."
    },
    {
      question: "Como funciona o processo de contratação?",
      answer: "Tudo começa com uma conversa para entender as necessidades do seu projeto. Em seguida, realizamos uma análise técnica, elaboramos a proposta e planejamos a execução da obra. Após a aprovação, nossa equipe assume o gerenciamento e o acompanhamento de todas as etapas até a entrega."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-transparent relative overflow-hidden">
      {/* Background Section Watermark */}
      <LazyImage 
        isBackground
        src="/images/header1.avif" 
        alt="" 
        className="opacity-[0.07] saturate-[1.1]"
      />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-orange-fluo uppercase block mb-3">
            CONTATO E SUPORTE TÉCNICO
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-chumbo tracking-tight leading-tight mb-4">
            Vamos discutir o seu próximo projeto?
          </h2>
          <p className="font-sans text-base sm:text-lg text-chumbo/70 leading-relaxed">
            Seu projeto merece uma execução organizada, transparente e eficiente. A TEXMAR Engenharia está pronta para conduzir cada etapa com segurança e excelência.
          </p>
        </div>

        {/* Layout 2 colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Call To Action WhatsApp à Esquerda */}
          <div className="lg:col-span-6 bg-white p-8 sm:p-10 border border-chumbo/10 relative rounded-xl overflow-hidden flex flex-col justify-between shadow-sm" id="contato">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#25D366]" />
            
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#25D366]/10 text-[#25D366] rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-4">
                <MessageCircle className="h-4 w-4" />
                Atendimento Direto & Rápido
              </div>
              
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-chumbo mb-3 leading-tight">
                Fale com nossos Engenheiros pelo WhatsApp
              </h3>
              
              <p className="font-sans text-sm sm:text-base text-chumbo/70 mb-8 leading-relaxed">
                Tire suas dúvidas, apresente os detalhes do seu empreendimento ou agende uma reunião técnica direta com a nossa equipe, sem burocracias.
              </p>

              {/* Destaques do Atendimento */}
              <div className="space-y-3.5 mb-8 bg-paper p-5 rounded-xl border border-chumbo/10">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] flex-shrink-0" />
                  <span className="font-sans text-xs sm:text-sm text-chumbo/80 font-medium">Resposta rápida e atendimento especializado</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] flex-shrink-0" />
                  <span className="font-sans text-xs sm:text-sm text-chumbo/80 font-medium">Envio direto de arquivos e projetos técnicos</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#25D366] flex-shrink-0" />
                  <span className="font-sans text-xs sm:text-sm text-chumbo/80 font-medium">Avaliação e orientação inicial sem compromisso</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a 
                href="https://wa.me/5527992364656?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20equipe%20da%20TEXMAR%20Engenharia%20sobre%20meu%20projeto." 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-sans font-bold tracking-wide text-base transition-all duration-300 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <svg 
                  className="h-6 w-6 fill-current" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Iniciar Conversa no WhatsApp
              </a>
              <p className="text-center font-mono text-xs text-chumbo/50 mt-3">
                +55 (27) 99236-4656 • Atendimento Segunda a Sexta
              </p>
            </div>
          </div>

          {/* FAQ Accordion à Direita */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h3 className="font-display font-bold text-2xl text-chumbo mb-2">
                Dúvidas Frequentes (FAQ)
              </h3>
              <p className="font-sans text-sm text-chumbo/60 mb-6">
                Tudo o que você precisa saber sobre nossa forma de planejar, executar e acompanhar obras com excelência.
              </p>
            </div>

            <div className="space-y-4" id="faq-accordion-group">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={index}
                    className="border border-chumbo/10 bg-paper transition-all rounded-lg overflow-hidden"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between text-left p-5 focus:outline-none"
                    >
                      <span className="font-display font-bold text-base text-chumbo pr-4 leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-chumbo/60 transition-transform duration-300 flex-shrink-0 ${
                          isOpen ? 'rotate-180 text-orange-fluo' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="p-5 pt-0 border-t border-chumbo/5 font-sans text-sm text-chumbo/70 leading-relaxed bg-white">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Offline/Direct contact details */}
            <div className="p-6 bg-paper/60 border border-chumbo/5 flex flex-col justify-between items-start gap-4 mt-8 rounded-xl">
              <div>
                <p className="text-xs font-mono font-bold tracking-wider text-chumbo/50 uppercase">Contato Direto</p>
                <p className="font-display font-bold text-lg text-chumbo mt-1 mb-3">Fale Conosco Hoje</p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  <a href="tel:+5527992364656" className="flex items-center gap-2 text-xs font-mono text-chumbo/80 hover:text-orange-fluo transition-colors duration-200">
                    <Phone className="h-3.5 w-3.5 text-orange-fluo" />
                    +55 (27) 99236-4656
                  </a>
                  <a href="mailto:contato@texmarengenharia.com.br" className="flex items-center gap-2 text-xs font-mono text-chumbo/80 hover:text-orange-fluo transition-colors duration-200">
                    <Mail className="h-3.5 w-3.5 text-orange-fluo" />
                    contato@texmarengenharia.com.br
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

