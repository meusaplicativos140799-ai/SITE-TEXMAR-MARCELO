import { motion } from 'motion/react';
import { LazyImage } from './LazyImage';

export default function Processo() {
  const steps = [
    {
      number: "01",
      title: "Entendimento e Viabilidade",
      description: "Analisamos as necessidades do cliente e a viabilidade técnica para definir a melhor estratégia para a obra."
    },
    {
      number: "02",
      title: "Concepção e Modelagem BIM",
      description: "Modelamos o projeto em BIM para facilitar estudos, compatibilização e decisões mais assertivas durante toda a execução."
    },
    {
      number: "03",
      title: "Planejamento Estratégico + Cronograma Real",
      description: "Estruturamos um planejamento detalhado com cronograma realista, recursos e etapas bem definidas."
    },
    {
      number: "04",
      title: "Execução e Assessoria",
      description: "Executamos a obra com acompanhamento técnico contínuo, garantindo qualidade e conformidade em cada etapa."
    },
    {
      number: "05",
      title: "Coordenação do Canteiro",
      description: "Coordenamos equipes, fornecedores e processos para assegurar produtividade, organização e eficiência."
    },
    {
      number: "06",
      title: "Validação e Entrega",
      description: "Realizamos a conferência final dos serviços para garantir qualidade e uma entrega segura ao cliente."
    }
  ];

  return (
    <section id="processo" className="py-20 lg:py-28 bg-transparent relative overflow-hidden">
      {/* Background Section Watermark */}
      <LazyImage 
        isBackground
        src="/images/header3.avif" 
        alt="" 
        className="opacity-[0.07] saturate-[1.1]"
      />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
      </div>

      {/* Background decoration */}
      <div className="absolute right-0 bottom-0 opacity-[0.02] font-display font-black text-[20vw] select-none pointer-events-none text-chumbo leading-none z-0">
        BIM
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-24">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-orange-fluo uppercase block mb-3">
            NOSSO PROCESSO
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-chumbo tracking-tight leading-tight mb-4">
            Uma jornada clara do planejamento à entrega física
          </h2>
          <p className="font-sans text-base sm:text-lg text-chumbo/70 leading-relaxed">
            Eliminamos surpresas por meio de um fluxo de engenharia estruturado e integrado. Veja como conduzimos seu projeto com rigor científico.
          </p>
        </div>

        {/* Desktop Layout (Horizontal Timeline) */}
        <div className="hidden lg:block relative" id="processo-desktop-timeline">
          {/* Connecting Line */}
          <div className="absolute top-[40px] left-0 right-0 h-[2px] bg-chumbo/10 z-0" />
          
          <div className="grid grid-cols-6 gap-6 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-start group"
              >
                {/* Number Circle Node */}
                <div className="mb-6 h-[80px] w-full flex items-center justify-start relative">
                  <div className="h-14 w-14 bg-white border-2 border-chumbo/20 group-hover:border-orange-fluo rounded-full flex items-center justify-center font-display font-bold text-lg text-chumbo group-hover:text-white group-hover:bg-orange-fluo transition-all duration-300 shadow-sm">
                    {step.number}
                  </div>
                  {/* Subtle connection point on line */}
                  <div className="absolute top-[40px] left-[56px] w-[calc(100%-56px)] h-[1px] border-t border-dashed border-chumbo/20 group-hover:border-orange-fluo/40" />
                </div>

                {/* Text content */}
                <h3 className="font-display font-bold text-base text-chumbo mb-3 group-hover:text-orange-fluo transition-colors duration-200">
                  {step.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-chumbo/60 leading-relaxed pr-2">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Layout (Vertical Timeline) */}
        <div className="block lg:hidden relative" id="processo-mobile-timeline">
          {/* Vertical Connecting Line */}
          <div className="absolute top-0 bottom-0 left-6 w-[2px] bg-chumbo/10" />

          <div className="space-y-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex gap-6 relative"
              >
                {/* Number Circle Node */}
                <div className="z-10 flex-shrink-0">
                  <div className="h-12 w-12 bg-white border-2 border-orange-fluo rounded-full flex items-center justify-center font-display font-bold text-base text-orange-fluo">
                    {step.number}
                  </div>
                </div>

                {/* Card Content */}
                <div className="bg-white p-6 border border-chumbo/5 shadow-sm flex-1 rounded-xl">
                  <h3 className="font-display font-bold text-lg text-chumbo mb-2">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-chumbo/70 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
