import { motion } from 'motion/react';
import { Cpu, ShieldCheck, ClipboardCheck, Eye, CalendarRange, Box } from 'lucide-react';
import { LazyImage } from './LazyImage';

export default function Diferenciais() {
  const list = [
    {
      icon: <CalendarRange className="h-6 w-6 text-orange-fluo" />,
      title: "Planejamento Estratégico",
      description: "Cada obra começa com um planejamento detalhado que organiza etapas, recursos e cronogramas, reduzindo imprevistos e garantindo uma execução mais eficiente."
    },
    {
      icon: <Box className="h-6 w-6 text-orange-fluo" />,
      title: "Execução de Alto Padrão",
      description: "Executamos obras residenciais, comerciais e industriais com foco em qualidade, organização e cumprimento dos padrões técnicos em cada etapa."
    },
    {
      icon: <ClipboardCheck className="h-6 w-6 text-orange-fluo" />,
      title: "Gestão Inteligente da Obra",
      description: "Monitoramos prazos, custos e produtividade de forma contínua, proporcionando controle total e decisões mais assertivas durante toda a execução."
    },
    {
      icon: <Cpu className="h-6 w-6 text-orange-fluo" />,
      title: "Tecnologia Aplicada",
      description: "Utilizamos a metodologia BIM para planejar, compatibilizar e acompanhar a obra com maior precisão, minimizando erros e reduzindo retrabalhos."
    },
    {
      icon: <Eye className="h-6 w-6 text-orange-fluo" />,
      title: "Acompanhamento Técnico",
      description: "Engenheiros acompanham a obra por meio de visitas periódicas, fiscalização e alinhamento constante com a equipe executora, assegurando que cada etapa seja realizada conforme o planejado."
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-orange-fluo" />,
      title: "Transparência e Confiança",
      description: "Mantemos uma comunicação clara com o cliente durante toda a obra, oferecendo informações precisas, organização e responsabilidade em cada decisão."
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="diferenciais" className="py-20 lg:py-28 bg-transparent border-b border-white/10 relative overflow-hidden">
      {/* Background Section Watermark */}
      <LazyImage 
        isBackground
        src="/images/header2.avif" 
        alt="" 
        className="opacity-[0.07] saturate-[1.1]"
      />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-orange-fluo uppercase block mb-3">
            NOSSOS DIFERENCIAIS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-chumbo tracking-tight leading-tight">
            Por que a Texmar é a escolha certa para projetos exigentes
          </h2>
        </div>

        {/* 3x2 Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="diferenciais-grid"
        >
          {list.map((item, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 border-l-2 border-paper hover:border-orange-fluo transition-all duration-300 group hover:bg-paper/10 rounded-lg"
            >
              <div className="mb-4 inline-block text-orange-fluo transition-transform duration-300 group-hover:scale-110">
                {item.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-chumbo mb-2 group-hover:text-orange-fluo transition-colors duration-200">
                {item.title}
              </h3>
              <p className={`font-sans text-sm text-chumbo/70 leading-relaxed ${
                index === 2 ? 'w-full max-w-full lg:w-[319px]' : index === 4 ? 'w-full max-w-full lg:w-[304px]' : ''
              }`}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
