import { motion } from 'motion/react';
import { Check, ShieldCheck, Database, Award } from 'lucide-react';
import { LazyImage } from './LazyImage';
import engenheiroBimImg from '../assets/images/engenheiro_bim_capacidade_1787678428193.jpg';

export default function CapacidadeTecnica() {
  const checklist = [
    {
      title: "Controle de Custos e Prazos",
      desc: "Monitoramos continuamente o orçamento e o cronograma da obra para garantir previsibilidade, evitar desvios e assegurar uma execução dentro do planejado."
    },
    {
      title: "Fiscalização Técnica Contínua",
      desc: "Realizamos visitas periódicas e acompanhamento em campo para verificar a qualidade dos serviços executados, garantindo conformidade com os projetos e normas técnicas."
    },
    {
      title: "Comunicação Transparente",
      desc: "Mantemos o cliente informado em cada etapa da obra, com alinhamentos frequentes e informações claras sobre o andamento, decisões e próximos passos."
    },
    {
      title: "Compatibilização Inteligente em BIM",
      desc: "Utilizamos a metodologia BIM para identificar interferências entre projetos antes da execução, reduzindo retrabalhos, desperdícios e atrasos no canteiro."
    }
  ];

  return (
    <section id="capacidade" className="py-20 lg:py-28 bg-transparent border-b border-white/10 relative overflow-hidden">
      {/* Background Section Watermark */}
      <LazyImage 
        isBackground
        src="/images/obra_ensolarada_1783440377471.webp" 
        alt="" 
        className="opacity-[0.07] saturate-[1.1]"
      />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-paper via-transparent to-paper" />
      </div>

      {/* Decorative backdrop */}
      <div className="absolute top-[20%] left-0 w-[400px] h-[400px] bg-paper rounded-full blur-[120px] opacity-40 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header da Seção - Centralizado na Tela */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.2em] text-orange-fluo uppercase block mb-3">
            ENGENHARIA DE ALTO PADRÃO
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[53px] text-chumbo tracking-tight leading-tight mb-6">
            Precisão que transforma projetos em grandes obras.
          </h2>
          <p className="font-sans text-sm sm:text-base text-chumbo/70 leading-relaxed lg:leading-[28.25px]">
            Mais do que executar construções, entregamos previsibilidade, controle e segurança em todas as etapas da obra. Com planejamento detalhado, acompanhamento técnico e tecnologia aplicada, reduzimos imprevistos e garantimos resultados alinhados às expectativas de cada cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Coluna da Esquerda: Imagem */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
            id="capacidade-image-wrapper"
          >
            {/* Architectural Frame Offset block */}
            <div className="absolute -inset-4 bg-paper border border-chumbo/10 translate-x-4 translate-y-4 -z-10 rounded-xl" />
            
            <div className="relative border border-chumbo/15 shadow-2xl rounded-xl overflow-hidden bg-neutral-900">
              <LazyImage 
                src={engenheiroBimImg || "/images/engenheiro_bim_capacidade_1787678428193.jpg"} 
                alt="Engenheiro analisando modelo BIM no tablet em canteiro de obras" 
                className="w-full object-cover aspect-[4/3]"
              />
            </div>
          </motion.div>

          {/* Coluna da Direita: Checklist */}
          <div className="lg:col-span-7">
            {/* Checklist */}
            <div className="space-y-6" id="capacidade-checklist">
              {checklist.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                  <div className="bg-orange-fluo/10 text-orange-fluo p-1.5 mt-1 rounded-md shrink-0">
                    <Check className="h-4 w-4 stroke-[3px]" />
                  </div>
                  <div className="text-left">
                    <h4 className="font-display font-bold text-base text-chumbo mb-1">
                      {item.title}
                    </h4>
                    <p className="font-sans text-sm text-chumbo/60 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Extra Technical Stamp */}
            <div className="mt-10 flex flex-wrap gap-6 items-center pt-8 border-t border-paper">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-10 w-10 text-chumbo/40 animate-pulse-slow" />
                <div className="text-left">
                  <p className="text-xs font-mono font-bold tracking-wider text-chumbo/50 uppercase">Garantia Técnica</p>
                  <p className="text-sm font-sans font-semibold text-chumbo">Acompanhamento e ART Inclusos</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Database className="h-10 w-10 text-chumbo/40" />
                <div className="text-left">
                  <p className="text-xs font-mono font-bold tracking-wider text-chumbo/50 uppercase">Rastreabilidade</p>
                  <p className="text-sm font-sans font-semibold text-chumbo">Histórico Digital As-Built</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
