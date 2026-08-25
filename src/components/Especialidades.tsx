import { motion } from 'motion/react';
import { Home, Hammer, Building2, Layers } from 'lucide-react';
import { LazyImage } from './LazyImage';

export default function Especialidades() {
  const specialties = [
    {
      icon: <Home className="h-8 w-8 text-orange-fluo" />,
      title: "Construções Residenciais",
      description: "Execução de residências com qualidade, planejamento e acompanhamento técnico do início ao fim."
    },
    {
      icon: <Building2 className="h-8 w-8 text-orange-fluo" />,
      title: "Edificações Comerciais",
      description: "Execução de obras comerciais com foco em eficiência, qualidade e cumprimento de prazos."
    },
    {
      icon: <Hammer className="h-8 w-8 text-orange-fluo" />,
      title: "Reformas",
      description: "Reformas executadas com organização, agilidade e o mínimo de impacto na rotina do cliente."
    },
    {
      icon: <Layers className="h-8 w-8 text-orange-fluo" />,
      title: "Modelagem e Compatibilização BIM",
      description: "Modelagem BIM para reduzir imprevistos, otimizar a execução e garantir maior precisão na obra."
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section 
      id="especialidades" 
      className="py-20 lg:py-28 bg-transparent relative overflow-hidden"
    >
      {/* Background Section Watermark */}
      <LazyImage 
        isBackground
        src="/images/header4.avif" 
        alt="" 
        className="opacity-[0.07] saturate-[1.1]"
      />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header da Seção */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-orange-fluo uppercase block mb-3">
            ÁREAS DE ATUAÇÃO
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-chumbo tracking-tight leading-tight mb-4">
            Soluções de engenharia para diferentes perfis de projetos
          </h2>
          <p className="font-sans text-base sm:text-lg text-chumbo/70 leading-relaxed">
            Cada obra é conduzida com organização, acompanhamento técnico e atenção aos detalhes, garantindo uma execução segura e alinhada às expectativas do cliente.
          </p>
        </div>

        {/* Grid de Especialidades */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          id="specialties-grid"
        >
          {specialties.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="bg-white p-8 border border-chumbo/10 hover:border-orange-fluo transition-all duration-300 group flex flex-col justify-between hover:shadow-xl hover:shadow-chumbo/[0.03] rounded-xl"
            >
              <div>
                <div className="mb-6 p-3 bg-paper inline-flex items-center justify-center transition-colors duration-300 group-hover:bg-orange-fluo/5 rounded-lg">
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-chumbo mb-3 group-hover:text-orange-fluo transition-colors duration-200">
                  {item.title}
                </h3>
                <p 
                  className="font-sans text-sm text-chumbo/70 leading-relaxed max-w-full"
                >
                  {item.description}
                </p>
              </div>
              
              {/* Geometric Accent Line */}
              <div className="mt-8 pt-4 border-t border-paper flex items-center justify-between text-xs font-mono tracking-wider font-semibold uppercase text-chumbo/50 group-hover:text-orange-fluo transition-colors duration-200">
                <span>TEXMAR • 0{index + 1}</span>
                <span className="h-1.5 w-1.5 bg-chumbo/30 group-hover:bg-orange-fluo rounded-full"></span>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
