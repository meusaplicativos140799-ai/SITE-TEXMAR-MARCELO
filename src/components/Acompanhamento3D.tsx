import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LazyImage } from './LazyImage';
import porcelanatoImg from '../assets/images/piso_obra_real_1787677797031.webp';
import drywallImg from '../assets/images/drywall_obra_real_1787677810362.webp';
import almoxarifadoImg from '../assets/images/materiais_almoxarifado_1787677823625.webp';
import { 
  Clock, 
  Play, 
  Pause, 
  RotateCcw, 
  Camera, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  TrendingDown, 
  TrendingUp,
  Sliders,
  Database,
  Layers,
  MapPin,
  Sun,
  Moon
} from 'lucide-react';

interface FrenteTrab {
  id: string;
  name: string;
  progresso: number;
  targetProg: number;
  initialProg: number;
  rendimento: number;
  initialRend: number;
  status: string;
  notaInterna?: string;
}

export default function Acompanhamento3D() {
  const [time, setTime] = useState('13:32:04');
  const [isPaused, setIsPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [simulationTick, setSimulationTick] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initial state values for the 6 monitored frentes
  const initialFrentes: FrenteTrab[] = [
    { id: '1.1', name: 'Concretagem da Laje', progresso: 0, initialProg: 0, targetProg: 100, rendimento: 0, initialRend: 0, status: 'PRÓXIMA ETAPA' },
    { id: '1.2', name: 'Alvenaria do Pavimento Térreo', progresso: 0, initialProg: 0, targetProg: 100, rendimento: 0, initialRend: 0, status: 'PRÓXIMA ETAPA' },
    { id: '1.3', name: 'Infraestrutura Hidráulica', progresso: 0, initialProg: 0, targetProg: 100, rendimento: 0, initialRend: 0, status: 'PRÓXIMA ETAPA', notaInterna: '⚠️ Aguardando materiais hidráulicos complementares' },
    { id: '2.1', name: 'Instalações Elétricas', progresso: 0, initialProg: 0, targetProg: 100, rendimento: 0, initialRend: 0, status: 'PRÓXIMA ETAPA' },
    { id: '2.2', name: 'Revestimento Cerâmico', progresso: 0, initialProg: 0, targetProg: 100, rendimento: 0, initialRend: 0, status: 'PRÓXIMA ETAPA' },
    { id: '2.3', name: 'Pintura e Acabamento', progresso: 0, initialProg: 0, targetProg: 100, rendimento: 0, initialRend: 0, status: 'PRÓXIMA ETAPA' },
  ];

  // Original events list starting at 13:32:04
  const initialEvents = [
    { time: '13:32:04', text: '🚀 Inicializando painel de acompanhamento online...', type: 'info' },
    { time: '13:32:04', text: '⚠️ Status: Infraestrutura hidráulica aguardando chegada de materiais complementares.', type: 'alerta' }
  ];

  const [frentes, setFrentes] = useState<FrenteTrab[]>(initialFrentes);
  const [events, setEvents] = useState(initialEvents);
  const [extraLineProg, setExtraLineProg] = useState(0);
  const [extraLineRend, setExtraLineRend] = useState(0);
  const [fotosCount, setFotosCount] = useState(3);
  const [alertasCount, setAlertasCount] = useState(1);
  const [feedbackMsg, setFeedbackMsg] = useState('Painel ativo. Exibindo o progresso e o status atual da sua obra...');
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; info?: string } | null>(null);

  // Clock & Simulation Tick Controller
  useEffect(() => {
    if (isPaused) {
      setFeedbackMsg('Simulação operacional pausada.');
      return;
    }

    const intervalTime = 1000 / speed;
    const interval = setInterval(() => {
      // 1. Tick Clock
      setTime(prev => {
        const [h, m, s] = prev.split(':').map(Number);
        let ns = s + 1;
        let nm = m;
        let nh = h;
        if (ns >= 60) {
          ns = 0;
          nm += 1;
        }
        if (nm >= 60) {
          nm = 0;
          nh += 1;
        }
        if (nh >= 24) {
          nh = 0;
        }
        return [nh, nm, ns].map(x => String(x).padStart(2, '0')).join(':');
      });

      // 2. Increment Tick Counter
      setSimulationTick(prev => prev + 1);
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isPaused, speed]);

  // Main Simulation State Updater based on simulationTick
  useEffect(() => {
    if (simulationTick === 0) return;

    setFrentes(prevFrentes => {
      return prevFrentes.map(f => {
        let nextProg = 0;
        let plannedProg = 0;

        // Calculate actual progress and planned progress dynamically based on current simulationTick
        if (f.id === '2.2') {
          nextProg = Math.min(100, Math.floor((simulationTick / 9) * 100));
          plannedProg = Math.min(100, Math.floor((simulationTick / 8) * 100));
        } else if (f.id === '2.1') {
          nextProg = Math.min(100, Math.floor((simulationTick / 12) * 100));
          plannedProg = Math.min(100, Math.floor((simulationTick / 10) * 100));
        } else if (f.id === '1.3') {
          nextProg = simulationTick < 3 ? 0 : Math.min(100, Math.floor(((simulationTick - 2) / 13) * 100));
          plannedProg = Math.min(100, Math.floor((simulationTick / 10) * 100));
        } else if (f.id === '1.2') {
          nextProg = Math.min(100, Math.floor((simulationTick / 18) * 100));
          plannedProg = Math.min(100, Math.floor((simulationTick / 15) * 100));
        } else if (f.id === '1.1') {
          nextProg = Math.min(100, Math.floor((simulationTick / 20) * 100));
          plannedProg = Math.min(100, Math.floor((simulationTick / 18) * 100));
        } else if (f.id === '2.3') {
          nextProg = simulationTick <= 2 ? 0 : Math.min(100, Math.floor(((simulationTick - 2) / 18) * 100));
          plannedProg = simulationTick <= 2 ? 0 : Math.min(100, Math.floor(((simulationTick - 2) / 15) * 100));
        }

        const nextRend = nextProg - plannedProg;

        let nextStatus = 'PRÓXIMA ETAPA';
        if (nextProg === 100) {
          nextStatus = 'CONCLUÍDO';
        } else if (simulationTick === 0 || (f.id === '2.3' && simulationTick <= 2)) {
          nextStatus = 'PRÓXIMA ETAPA';
        } else {
          nextStatus = 'EM ANDAMENTO';
        }

        // Remove note for 1.3 dynamically on tick 3 when connections arrive
        const updatedNote = (f.id === '1.3' && simulationTick >= 3) ? undefined : f.notaInterna;

        return {
          ...f,
          progresso: nextProg,
          rendimento: nextRend,
          status: nextStatus,
          notaInterna: updatedNote
        };
      });
    });

    // Progress the precision extra row dynamically with slight random fluctuations
    setExtraLineProg(() => {
      const target = Math.min(100, Math.floor((simulationTick / 20) * 100));
      const fluctuation = (Math.random() - 0.5) * 2;
      const val = Math.max(0, Math.min(100, target + fluctuation));
      setExtraLineRend(Number((val - target).toFixed(1)));
      return Number(val.toFixed(1));
    });

    // Append beautiful, timeline events dynamically at specific milestones
    if (simulationTick === 3) {
      setEvents(prev => [
        { time: '13:32:07', text: 'ℹ️ Tubulações hidráulicas complementares entregues no canteiro.', type: 'info' },
        ...prev
      ]);
    }

    if (simulationTick === 6) {
      setEvents(prev => [
        { time: '13:32:10', text: '📷 Nova foto adicionada: Montagem das tubulações hidráulicas iniciada.', type: 'foto' },
        ...prev
      ]);
      setFotosCount(prev => prev + 1);
    }

    if (simulationTick === 9) {
      setEvents(prev => [
        { time: '13:32:13', text: '✅ Etapa 2.2 Revestimento Cerâmico concluída com sucesso.', type: 'check' },
        ...prev
      ]);
    }

    if (simulationTick === 12) {
      setEvents(prev => [
        { time: '13:32:16', text: '✅ Etapa 2.1 Instalações Elétricas concluída.', type: 'check' },
        ...prev
      ]);
    }

    if (simulationTick === 15) {
      setEvents(prev => [
        { time: '13:32:19', text: '✅ Etapa 1.3 Infraestrutura Hidráulica concluída e testada.', type: 'check' },
        ...prev
      ]);
      setAlertasCount(0); // Clear alert!
    }

    if (simulationTick === 18) {
      setEvents(prev => [
        { time: '13:32:22', text: '✅ Etapa 1.2 Alvenaria do Pavimento Térreo finalizada.', type: 'check' },
        ...prev
      ]);
    }

    if (simulationTick === 20) {
      setEvents(prev => [
        { time: '13:32:24', text: '✅ Etapa 1.1 Concretagem da Laje concluída.', type: 'check' },
        { time: '13:32:24', text: '✅ Etapa 2.3 Pintura e Acabamento finalizados.', type: 'check' },
        ...prev
      ]);
    }

  }, [simulationTick]);

  // Check for simulation completion to trigger automatic cycle reset
  useEffect(() => {
    const allCompleted = frentes.every(f => f.progresso >= f.targetProg);
    if (allCompleted && frentes.length > 0) {
      setFeedbackMsg('Todas as etapas concluídas! Reiniciando acompanhamento da obra em 1s...');
      const timeout = setTimeout(() => {
        handleReset();
      }, 1500);
      return () => clearTimeout(timeout);
    } else {
      if (isPaused) {
        setFeedbackMsg('Acompanhamento pausado.');
      } else {
        setFeedbackMsg('Painel ativo. Exibindo o progresso e o status atual da sua obra...');
      }
    }
  }, [frentes, isPaused]);

  // Reset function - Reverts all states to initial values immediately
  const handleReset = () => {
    setTime('13:32:04');
    setSimulationTick(0);
    setFrentes(initialFrentes);
    setEvents(initialEvents);
    setExtraLineProg(0);
    setExtraLineRend(0);
    setFotosCount(3);
    setAlertasCount(1);
    setFeedbackMsg('Painel reiniciado para o início das etapas.');
  };

  // Dynamic KPI calculations based on current frentes state
  const currentProgressSum = frentes.reduce((acc, f) => acc + f.progresso, 0);
  const avancoGeral = Math.min(100, Math.floor(currentProgressSum / 6));
  const frentesConcluidas = frentes.filter(f => f.status === 'CONCLUÍDO').length;
  const frentesEmAtraso = frentes.filter(f => f.status === 'ATRASADO').length;

  return (
    <section 
      id="acompanhamento-3d" 
      className={`py-20 lg:py-28 transition-colors duration-500 relative overflow-hidden border-b ${
        isDarkMode 
          ? 'bg-[#0a0f1d] text-white border-white/10' 
          : 'bg-transparent text-chumbo border-white/10'
      }`}
    >
      
      {/* Background decoration grid */}
      <div 
        className={`absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
          isDarkMode ? 'opacity-[0.03]' : 'opacity-[0.06]'
        }`} 
        id="decor-grid"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-pattern-new" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke={isDarkMode ? 'white' : '#64748b'} strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-pattern-new)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. CABEÇALHO PRINCIPAL DO DASHBOARD */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold tracking-[0.3em] text-orange-500 uppercase block mb-3">
            OBRA 360°
          </span>
          <h2 
            className={`font-display font-black text-2xl sm:text-4xl lg:text-[45px] tracking-tight leading-tight lg:leading-[62px] mb-3 bg-gradient-to-r bg-clip-text text-transparent mx-auto w-full max-w-full lg:w-[831px] h-auto lg:h-[55px] ${
              isDarkMode 
                ? 'from-white via-slate-100 to-slate-400' 
                : 'from-slate-950 via-slate-800 to-slate-700'
            }`}
          >
            TRANSPARÊNCIA EM CADA ETAPA
          </h2>
          <p className={`font-mono text-xs sm:text-sm font-extrabold tracking-wider uppercase max-w-3xl mx-auto leading-normal mb-2 ${
            isDarkMode ? 'text-blue-400' : 'text-blue-600'
          }`}>
            Acompanhe sua obra de onde estiver.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            <div className={`inline-flex items-center gap-2 px-3 py-1 border text-blue-400 font-bold rounded-full text-xs font-mono ${
              isDarkMode ? 'bg-blue-500/10 border-blue-500/30' : 'bg-blue-50 border-blue-200 text-blue-600'
            }`}>
              <span className={`h-2 w-2 rounded-full ${isDarkMode ? 'bg-blue-400 animate-pulse' : 'bg-blue-600 animate-pulse'}`}></span>
              Painel Obra 360 — Residencial Bella Vista
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold border transition-all cursor-pointer active:scale-95 ${
                isDarkMode 
                  ? 'bg-slate-800/80 border-slate-700 text-amber-400 hover:bg-slate-700' 
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 shadow-sm'
              }`}
              title="Alternar tema desta seção"
            >
              {isDarkMode ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>MODO CLARO</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-600" />
                  <span>MODO ESCURO</span>
                </>
              )}
            </button>
          </div>

          <p 
            className={`font-sans text-sm sm:text-base leading-relaxed max-w-3xl mx-auto w-full max-w-full lg:w-[768px] ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            Visualize o progresso da execução, acompanhe cada etapa da obra e acesse informações atualizadas em uma única plataforma. Mais controle, mais transparência e mais confiança do início à entrega.
          </p>

          {/* Interactive Control Panel */}
          <div className={`mt-8 p-6 border rounded-2xl max-w-2xl mx-auto shadow-2xl relative overflow-hidden group transition-all ${
            isDarkMode 
              ? 'bg-[#111827] border-slate-800' 
              : 'bg-white border-slate-200'
          }`}>
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-blue-500 to-emerald-500"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Timer/Status Display */}
              <div className={`flex items-center gap-2 border px-4 py-2.5 rounded-xl transition-colors ${
                isDarkMode ? 'bg-black/40 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <span className={`text-base font-mono font-bold tracking-wider flex items-center gap-1.5 ${
                  isDarkMode ? 'text-white' : 'text-slate-800'
                }`}>
                  🕒 {time}
                </span>
                <span className="text-xs font-mono text-slate-500">|</span>
                <span className={`text-xs font-mono font-black flex items-center gap-1 ${
                  isPaused 
                    ? (isDarkMode ? 'text-orange-500' : 'text-orange-600') 
                    : (isDarkMode ? 'text-emerald-400' : 'text-emerald-700')
                }`}>
                  <span className={`h-2 w-2 rounded-full ${
                    isPaused 
                      ? 'bg-orange-500' 
                      : (isDarkMode ? 'bg-emerald-400' : 'bg-emerald-600') + ' animate-pulse'
                  }`}></span>
                  {isPaused ? 'PAUSADO' : 'AO VIVO'}
                </span>
              </div>

              {/* Action Buttons & Speed Selector */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                {/* Speed Controls */}
                <div className={`flex items-center gap-1 p-1 rounded-xl transition-colors ${
                  isDarkMode ? 'bg-black/35 border border-slate-800' : 'bg-slate-50 border border-slate-200'
                }`}>
                  {[1, 2, 5, 10].map(s => (
                    <button
                      key={s}
                      onClick={() => setSpeed(s)}
                      className={`px-2.5 py-1.5 rounded-lg text-[10px] font-mono font-black transition-all cursor-pointer ${
                        speed === s 
                          ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                          : isDarkMode 
                            ? 'bg-slate-900/40 hover:bg-slate-800 text-slate-400 hover:text-white'
                            : 'bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 shadow-sm border border-slate-200/50'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setIsPaused(!isPaused)}
                    className={`border px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                      isDarkMode 
                        ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white' 
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 shadow-sm'
                    }`}
                  >
                    {isPaused ? '▶ RETOMAR' : '⏸ PAUSAR'}
                  </button>
                  <button
                    onClick={handleReset}
                    className={`border px-4 py-2.5 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 ${
                      isDarkMode 
                        ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white' 
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700 shadow-sm'
                    }`}
                  >
                    🔄 RESETAR
                  </button>
                </div>
              </div>
            </div>

            {/* Feedback Message */}
            <div className={`mt-4 pt-3 border-t text-left ${isDarkMode ? 'border-slate-800/60' : 'border-slate-100'}`}>
               <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">STATUS DO PAINEL:</span>
              <p className={`text-xs font-mono font-bold mt-1 ${
                isPaused 
                  ? (isDarkMode ? 'text-orange-400' : 'text-orange-600') 
                  : (isDarkMode ? 'text-emerald-400' : 'text-emerald-700') + ' animate-pulse'
              }`}>
                {feedbackMsg}
              </p>
            </div>
          </div>
        </div>

        {/* 2. PAINEL DE INDICADORES GERAIS (MÉTRICAS DE CARGA / KPIs) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
          {/* Card 1 */}
          <div className={`border p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#12192c] border-slate-800 hover:border-slate-700 shadow-lg' 
              : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
          }`}>
            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>EXECUÇÃO GERAL</span>
            <div className="my-3">
              <span className={`text-3xl font-display font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{avancoGeral}%</span>
            </div>
            <span className={`text-xs font-mono font-bold flex items-center gap-1 ${
              avancoGeral >= 100 
                ? (isDarkMode ? 'text-emerald-400' : 'text-emerald-700') 
                : (isDarkMode ? 'text-blue-500' : 'text-blue-600')
            }`}>
              {avancoGeral >= 100 ? '✅ Totalmente Concluído' : '● Em andamento no prazo'}
            </span>
          </div>

          {/* Card 2 */}
          <div className={`border p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#12192c] border-slate-800 hover:border-slate-700 shadow-lg' 
              : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
          }`}>
            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>ETAPA ATUAL DA OBRA</span>
            <div className="my-3">
              <span className={`text-lg sm:text-xl font-display font-black block leading-tight truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {avancoGeral < 30 ? 'Instalações & Estrutura' : avancoGeral < 70 ? 'Revestimentos & Pisos' : 'Pintura & Acabamento'}
              </span>
            </div>
            <span className={`text-xs font-sans ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Fase ativa do projeto
            </span>
          </div>

          {/* Card 3 */}
          <div className={`border p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#12192c] border-slate-800 hover:border-slate-700 shadow-lg' 
              : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
          }`}>
            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>ÚLTIMA ATUALIZAÇÃO</span>
            <div className="my-3">
              <span className={`text-2xl font-display font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Hoje, {time.slice(0, 5)}</span>
            </div>
            <span className={`text-xs font-mono font-bold flex items-center gap-1 ${
              isPaused 
                ? (isDarkMode ? 'text-orange-500' : 'text-orange-600') 
                : (isDarkMode ? 'text-emerald-400' : 'text-emerald-700')
            }`}>
              {isPaused ? '⏸ Sincronização pausada' : '● Sincronizado ao vivo'}
            </span>
          </div>

          {/* Card 4 */}
          <div className={`border p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#12192c] border-slate-800 hover:border-slate-700 shadow-lg' 
              : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
          }`}>
            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>FOTOS RECENTES</span>
            <div className="my-3">
              <span className={`text-3xl font-display font-black ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{fotosCount} fotos</span>
            </div>
            <span className={`text-xs font-sans ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              galeria de evidências
            </span>
          </div>

          {/* Card 5 */}
          <div className={`border p-5 rounded-2xl flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
            isDarkMode 
              ? 'bg-[#12192c] border-slate-800 hover:border-slate-700 shadow-lg' 
              : 'bg-white border-slate-200 shadow-md hover:shadow-lg'
          }`}>
            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase block ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>PRÓXIMA ETAPA PREVISTA</span>
            <div className="my-3">
              <span className={`text-lg sm:text-xl font-display font-black block leading-tight truncate ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {avancoGeral < 30 ? 'Revestimentos' : avancoGeral < 70 ? 'Pintura & Acabamento' : 'Limpeza & Entrega'}
              </span>
            </div>
            <span className={`text-xs font-mono font-bold text-emerald-500 flex items-center gap-1`}>
              ✓ Conforme cronograma
            </span>
          </div>
        </div>

        {/* AREA CENTRAL: Frentes de Trabalho & Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-8">
          
          {/* 3. FRENTES DE TRABALHO OPERACIONAIS (LISTA CENTRAL ESQUERDA) */}
          <div className={`lg:col-span-7 border rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between transition-all duration-300 ${
            isDarkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div>
              <div className={`flex items-center justify-between pb-4 border-b mb-6 ${
                isDarkMode ? 'border-slate-800' : 'border-slate-200'
              }`}>
                <h3 className={`font-mono text-xs sm:text-sm font-extrabold tracking-wider uppercase ${
                  isDarkMode ? 'text-slate-300' : 'text-slate-700'
                }`}>
                  CRONOGRAMA SIMPLIFICADO DE ETAPAS DA OBRA
                </h3>
                <span className="text-[10px] font-mono bg-orange-500/10 text-orange-400 border border-orange-500/20 px-2 py-0.5 rounded-md font-bold uppercase">
                  LIVE STATUS
                </span>
              </div>

              {/* Progress Rows List */}
              <div className="space-y-4">
                
                {frentes.map((f) => {
                  const isDone = f.progresso >= f.targetProg;
                  const isEmCurso = f.status === 'EM ANDAMENTO';
                  const isPendente = f.status === 'PRÓXIMA ETAPA';
                  const pctOfTarget = (f.progresso / f.targetProg) * 100;
                  
                  // Dynamic color styling mappings
                  const leftLineColor = isDone ? 'bg-emerald-500' : isEmCurso ? 'bg-blue-500' : 'bg-slate-600';
                  const borderClass = isDone ? 'border-emerald-500/20' : isEmCurso ? 'border-blue-500/20' : (isDarkMode ? 'border-slate-800' : 'border-slate-200');
                  const badgeClass = 
                    isDone ? (isDarkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-100 text-emerald-800') : 
                    isEmCurso ? (isDarkMode ? 'bg-blue-500/15 text-blue-400' : 'bg-blue-100 text-blue-800') : 
                    (isDarkMode ? 'bg-slate-500/15 text-slate-400' : 'bg-slate-100 text-slate-700');
                  const barGradient = 
                    isDone ? (isDarkMode ? 'from-emerald-600 to-emerald-400' : 'from-emerald-700 to-emerald-600') : 
                    isEmCurso ? 'from-blue-600 to-blue-400' : 
                    'from-slate-700 to-slate-500';
                  const rendimentoClass = 
                    isDone ? (isDarkMode ? 'text-emerald-400' : 'text-emerald-700') : 
                    isEmCurso ? (isDarkMode ? 'text-blue-400' : 'text-blue-700') : 
                    (isDarkMode ? 'text-slate-500' : 'text-slate-600');

                  return (
                    <div 
                      key={f.id} 
                      className={`p-4 border ${borderClass} rounded-xl relative overflow-hidden transition-all duration-300 ${
                        isDarkMode ? 'bg-[#182035]' : 'bg-slate-50/80 hover:bg-slate-100/50'
                      }`}
                    >
                      <div className={`absolute top-0 left-0 w-1 h-full ${leftLineColor}`}></div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5 pl-2">
                        <div>
                          <span className={`text-[10px] font-mono font-extrabold mr-2 ${
                            isDone 
                              ? (isDarkMode ? 'text-emerald-400' : 'text-emerald-700') 
                              : isEmCurso 
                                ? (isDarkMode ? 'text-blue-400' : 'text-blue-600') 
                                : 'text-slate-400'
                          }`}>
                            ETAPA {f.id}
                          </span>
                          <h4 className={`font-sans font-bold text-sm inline-block ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{f.name}</h4>
                        </div>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${badgeClass} uppercase tracking-wider self-start sm:self-center`}>
                          {f.status}
                        </span>
                      </div>
                      <div className="pl-2 space-y-2">
                        <div className="flex justify-between items-center text-xs">
                          <span className={`font-mono ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Progresso: <strong className={isDarkMode ? 'text-white' : 'text-slate-800'}>{f.progresso}%</strong>
                          </span>
                          <span className={`font-mono font-bold ${rendimentoClass}`}>
                            Status: {f.status === 'CONCLUÍDO' ? 'Concluído' : f.status === 'EM ANDAMENTO' ? 'Em andamento' : 'Próxima etapa'}
                          </span>
                        </div>
                        <div className={`w-full h-2.5 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-900' : 'bg-slate-200'}`}>
                          <div 
                            className={`bg-gradient-to-r ${barGradient} h-full rounded-full transition-all duration-300`} 
                            style={{ width: `${pctOfTarget}%` }}
                          ></div>
                        </div>
                        {f.notaInterna && (
                          <div className={`mt-2 text-xs font-mono px-3 py-1.5 rounded border flex items-center gap-1.5 font-bold ${
                            isDarkMode 
                              ? 'bg-black/40 text-orange-400 border-orange-500/10' 
                              : 'bg-orange-50 text-orange-600 border-orange-200/50'
                          }`}>
                            {f.notaInterna}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Special highlighted extra measurement row */}
                <div className={`p-4 border rounded-xl relative overflow-hidden shadow-inner transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-emerald-950/20 border-emerald-500/30' 
                    : 'bg-emerald-50/50 border-emerald-200'
                }`}>
                  <div className={`absolute top-0 left-0 w-1 h-full animate-pulse ${isDarkMode ? 'bg-emerald-500' : 'bg-emerald-600'}`}></div>
                  <div className="flex justify-between items-center mb-1 pl-2">
                    <span className={`text-[10px] font-mono font-extrabold uppercase tracking-wider ${
                      isDarkMode ? 'text-emerald-400' : 'text-emerald-700'
                    }`}>VISTORIA FINAL DE QUALIDADE</span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                      isDarkMode ? 'bg-emerald-500/15 text-emerald-400' : 'bg-emerald-100 text-emerald-800'
                    }`}>PADRÃO TEXMAR</span>
                  </div>
                  <div className="pl-2 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                    <span className={`font-sans ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Checklist completo de conformidade técnica e acabamentos de alto padrão</span>
                    <div className={`flex gap-4 font-mono font-bold self-end sm:self-auto px-3 py-1 rounded border ${
                      isDarkMode 
                        ? 'bg-black/40 border-emerald-500/10' 
                        : 'bg-white border-emerald-200 shadow-sm'
                    }`}>
                      <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>Conclusão: <strong className={isDarkMode ? 'text-white' : 'text-slate-800'}>{extraLineProg}% / 100%</strong></span>
                      <span className={isDarkMode ? 'text-emerald-400' : 'text-emerald-700'}>Aprovação: {extraLineRend >= 0 ? `98.${Math.floor(extraLineRend * 10)}%` : `98.0%`}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: DONUT CHART & LIVE FEED */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* 4. WIDGET DO GRÁFICO DE ROSQUINHA (LADO DIREITO SUPERIOR) */}
            <div className={`border rounded-2xl p-6 shadow-xl flex flex-col justify-between transition-all duration-300 ${
              isDarkMode ? 'bg-[#18181b] border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <div>
                <h4 className={`font-mono text-xs sm:text-sm font-extrabold tracking-wider uppercase mb-6 pb-2 border-b ${
                  isDarkMode ? 'text-slate-300 border-slate-800' : 'text-slate-700 border-slate-200'
                }`}>
                  RESUMO DAS ETAPAS DA OBRA
                </h4>

                {/* Donut Layout */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-4">
                  
                  {/* Real-time Dynamic Segmented Ring Donut Chart */}
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      {/* Dark background base track */}
                      <circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="transparent"
                        stroke={isDarkMode ? '#27272a' : '#e4e4e7'}
                        strokeWidth="10"
                      />
                      
                      {/* Dynamic segments rendered for each frente (6 segments, 39.79 length each) */}
                      {frentes.map((f, i) => {
                        const strokeColor = 
                          f.status === 'CONCLUÍDO' ? '#10b981' :
                          f.status === 'EM ANDAMENTO' ? '#3b82f6' :
                          isDarkMode ? '#4b5563' : '#94a3b8'; // PRÓXIMA ETAPA
                        return (
                          <circle
                            key={f.id}
                            cx="50"
                            cy="50"
                            r="38"
                            fill="transparent"
                            stroke={strokeColor}
                            strokeWidth="10"
                            strokeDasharray="36.79 3" // 36.79 ring sector, 3px spacer gap
                            strokeDashoffset={i * -39.79}
                            className="transition-all duration-500 ease-in-out"
                          />
                        );
                      })}
                    </svg>

                    {/* Centered text verbatim: avancoGeral% CONCLUÍDO */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className={`text-lg font-display font-black leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{avancoGeral}%</span>
                      <span className={`text-[9px] font-mono font-extrabold uppercase tracking-widest mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>CONCLUÍDO</span>
                    </div>
                  </div>

                  {/* Chart Legend */}
                  <div className={`space-y-2 text-xs font-mono font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${isDarkMode ? 'bg-emerald-500' : 'bg-emerald-600'}`}></span>
                      <span>{frentes.filter(f => f.status === 'CONCLUÍDO').length} Concluído</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-blue-500"></span>
                      <span>{frentes.filter(f => f.status === 'EM ANDAMENTO').length} Em andamento</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${isDarkMode ? 'bg-gray-600' : 'bg-slate-400'}`}></span>
                      <span>{frentes.filter(f => f.status === 'PRÓXIMA ETAPA').length} Próxima etapa</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* 5. WIDGET DE LIVE FEED / LINHA DO TEMPO (LADO DIREITO INFERIOR) */}
            <div className={`border rounded-2xl p-6 shadow-xl flex-1 flex flex-col transition-all duration-300 ${
              isDarkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'
            }`}>
              <h4 className={`font-mono text-xs sm:text-sm font-extrabold tracking-wider uppercase mb-4 pb-2 border-b ${
                isDarkMode ? 'text-slate-300 border-slate-800' : 'text-slate-700 border-slate-200'
              }`}>
                DIÁRIO DE BORDO DO CANTEIRO
              </h4>

              {/* Scrolling ticker log list with entrance transitions */}
              <div className="space-y-3 flex-1 min-h-[350px] max-h-[450px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {events.map((evt, idx) => {
                    const badgeColor = 
                      evt.type === 'alerta' 
                        ? (isDarkMode ? 'text-orange-400 bg-orange-500/10' : 'text-orange-700 bg-orange-100') :
                      evt.type === 'foto' 
                        ? (isDarkMode ? 'text-emerald-400 bg-emerald-500/10' : 'text-emerald-700 bg-emerald-100') :
                      evt.type === 'check' 
                        ? (isDarkMode ? 'text-emerald-400 bg-emerald-500/10' : 'text-emerald-700 bg-emerald-100') :
                        (isDarkMode ? 'text-blue-400 bg-blue-500/10' : 'text-blue-700 bg-blue-100');
                    return (
                      <motion.div
                        key={idx + '-' + evt.text}
                        initial={{ opacity: 0, y: -10, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                        transition={{ duration: 0.3 }}
                        className={`flex items-start gap-2 text-xs p-3 rounded-xl border overflow-hidden ${
                          isDarkMode 
                            ? 'bg-black/45 border-slate-800/80' 
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <span className={`font-mono font-black px-1.5 py-0.5 rounded self-start shrink-0 ${badgeColor}`}>
                          {evt.time}
                        </span>
                        <span className={`font-sans ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                          {evt.text}
                        </span>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>

          </div>

        </div>

        {/* 6. BLOCO DE MENSAGEM DE ALERTA CRÍTICO (DESTAQUE INFERIOR) */}
        <AnimatePresence mode="wait">
          {alertasCount > 0 ? (
            <motion.div
              key="alert-active"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className={`mb-12 border-2 p-6 rounded-2xl relative overflow-hidden transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-orange-950/40 via-red-950/20 to-orange-950/40 border-orange-500/60 shadow-[0_0_25px_rgba(249,115,22,0.15)]' 
                  : 'bg-gradient-to-r from-orange-50 via-red-50/10 to-orange-50 border-orange-400 shadow-md'
              }`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl"></div>
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-orange-500/15 text-orange-400 rounded-xl border border-orange-500/30 shrink-0 mt-0.5">
                  <AlertTriangle className="h-6 w-6 animate-bounce" />
                </div>
                <div>
                  <h4 className="font-mono text-sm sm:text-base font-extrabold text-orange-400 tracking-wider uppercase mb-2">
                    ⚠️ AVISO: AGUARDANDO MATERIAIS COMPLEMENTARES (INFRAESTRUTURA HIDRÁULICA)
                  </h4>
                  <p className={`font-sans text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    A etapa de infraestrutura hidráulica está aguardando a chegada de materiais hidráulicos complementares no canteiro de obras. Nossa equipe de engenharia já realizou o pedido complementar, garantindo que o andamento das demais etapas da obra continue normalmente e sem qualquer impacto no prazo de entrega do seu imóvel.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="alert-resolved"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className={`mb-12 border-2 p-6 rounded-2xl relative overflow-hidden transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-emerald-950/40 via-teal-950/20 to-emerald-950/40 border-emerald-500/60 shadow-[0_0_25px_rgba(16,185,129,0.15)]' 
                  : 'bg-gradient-to-r from-emerald-50 via-emerald-100/10 to-emerald-50 border-emerald-500/50 shadow-md'
              }`}
            >
              <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl ${isDarkMode ? 'bg-emerald-500/5' : 'bg-emerald-500/10'}`}></div>
              <div className="flex items-start gap-4">
                <div className={`p-2.5 rounded-xl border shrink-0 mt-0.5 ${
                  isDarkMode 
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30' 
                    : 'bg-emerald-100 text-emerald-700 border-emerald-200'
                }`}>
                  <CheckCircle className={`h-6 w-6 animate-pulse ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </div>
                <div>
                  <h4 className={`font-mono text-sm sm:text-base font-extrabold tracking-wider uppercase mb-2 ${
                    isDarkMode ? 'text-emerald-400' : 'text-emerald-800'
                  }`}>
                    ✅ STATUS NORMALIZADO — INFRAESTRUTURA HIDRÁULICA CONCLUÍDA
                  </h4>
                  <p className={`font-sans text-xs sm:text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Materiais recebidos com sucesso no canteiro de obras e instalados na totalidade pela equipe técnica. A etapa hidráulica foi concluída, testada e aprovada, restabelecendo o fluxo normal do cronograma com total segurança e qualidade Texmar Engenharia.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 7. GALERIA DE FOTOS / EVIDÊNCIAS FINAIS (RODAPÉ DA SEÇÃO) */}
        <div className={`border rounded-2xl p-6 sm:p-8 shadow-xl transition-all duration-300 ${
          isDarkMode ? 'bg-[#111827] border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h3 className={`font-mono text-xs sm:text-sm font-extrabold tracking-wider uppercase flex items-center gap-2 ${
              isDarkMode ? 'text-slate-300' : 'text-slate-700'
            }`}>
              <Camera className="h-4.5 w-4.5 text-orange-400" /> 📷 GALERIA DE EVIDÊNCIAS FOTOGRÁFICAS DO CANTEIRO
            </h3>
            
            {/* Selo: Imagens meramente ilustrativas */}
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono font-bold tracking-wide uppercase border self-start sm:self-auto shadow-xs ${
              isDarkMode 
                ? 'bg-amber-500/10 text-amber-300/90 border-amber-500/30' 
                : 'bg-amber-50 text-amber-800 border-amber-200'
            }`}>
              <Info className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span>Imagens meramente ilustrativas</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className={`border rounded-xl overflow-hidden group hover:border-slate-700 transition-all flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              {/* Image Viewfinder with Real Asset */}
              <div 
                className="aspect-[16/10] relative overflow-hidden border-b border-slate-200 dark:border-slate-800 cursor-zoom-in bg-neutral-900"
                onClick={() => setSelectedImage({
                  src: porcelanatoImg || "/images/piso_obra_real_1787677797031.webp",
                  alt: "📷 Instalação do piso social",
                  info: "Assentamento do porcelanato da sala e circulação em andamento, conforme projeto aprovado."
                })}
              >
                <img 
                  src={porcelanatoImg || "/images/piso_obra_real_1787677797031.webp"} 
                  alt="Instalação do piso social" 
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (!e.currentTarget.src.includes('/images/piso_obra_real')) {
                      e.currentTarget.src = "/images/piso_obra_real_1787677797031.webp";
                    }
                  }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-4 border border-dashed border-white/20 flex items-center justify-center pointer-events-none">
                  <div className="w-8 h-8 rounded-full border border-white/20 bg-black/40 backdrop-blur-xs flex items-center justify-center">
                    <Camera className="h-4 w-4 text-white/80" />
                  </div>
                </div>
                {/* Selo na miniatura */}
                <span className="absolute top-2 left-2 text-[8px] font-mono text-white/90 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-xs font-semibold pointer-events-none">
                  Ilustrativo
                </span>
                {/* Visual Camera Overlay text */}
                <span className="absolute bottom-2 right-2 text-[8px] font-mono text-emerald-400 bg-black/40 px-1.5 py-0.5 rounded backdrop-blur-xs font-black pointer-events-none">RECORDING</span>
              </div>
              <div className="p-4">
                <h4 className={`font-sans font-bold text-xs mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>📷 Instalação do piso social</h4>
                <p className={`font-sans text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Assentamento do porcelanato da sala e circulação em andamento, conforme projeto aprovado.</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className={`border rounded-xl overflow-hidden group hover:border-slate-700 transition-all flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              {/* Image Viewfinder with Real Asset */}
              <div 
                className="aspect-[16/10] relative overflow-hidden border-b border-slate-200 dark:border-slate-800 cursor-zoom-in bg-neutral-900"
                onClick={() => setSelectedImage({
                  src: drywallImg || "/images/drywall_obra_real_1787677810362.webp",
                  alt: "📷 Acabamentos internos",
                  info: "Execução do forro de gesso e preparação das paredes para as próximas etapas."
                })}
              >
                <img 
                  src={drywallImg || "/images/drywall_obra_real_1787677810362.webp"} 
                  alt="Acabamentos internos" 
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (!e.currentTarget.src.includes('/images/drywall_obra_real')) {
                      e.currentTarget.src = "/images/drywall_obra_real_1787677810362.webp";
                    }
                  }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-4 border border-dashed border-white/20 flex items-center justify-center pointer-events-none">
                  <div className="w-8 h-8 rounded-full border border-white/20 bg-black/40 backdrop-blur-xs flex items-center justify-center">
                    <Camera className="h-4 w-4 text-white/80" />
                  </div>
                </div>
                {/* Selo na miniatura */}
                <span className="absolute top-2 left-2 text-[8px] font-mono text-white/90 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-xs font-semibold pointer-events-none">
                  Ilustrativo
                </span>
                <span className="absolute bottom-2 right-2 text-[8px] font-mono text-emerald-400 bg-black/40 px-1.5 py-0.5 rounded backdrop-blur-xs font-black pointer-events-none">RECORDING</span>
              </div>
              <div className="p-4">
                <h4 className={`font-sans font-bold text-xs mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>📷 Acabamentos internos</h4>
                <p className={`font-sans text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>Execução do forro de gesso e preparação das paredes para as próximas etapas.</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className={`border rounded-xl overflow-hidden group hover:border-slate-700 transition-all flex flex-col justify-between ${
              isDarkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-slate-50 border-slate-200'
            }`}>
              {/* Image Viewfinder with Real Asset */}
              <div 
                className="aspect-[16/10] relative overflow-hidden border-b border-slate-200 dark:border-slate-800 cursor-zoom-in bg-neutral-900"
                onClick={() => setSelectedImage({
                  src: almoxarifadoImg || "/images/materiais_almoxarifado_1787677823625.webp",
                  alt: "📷 Materiais conferidos",
                  info: alertasCount > 0 ? "⚠️ Materiais hidráulicos incompletos • Aguardando conferência final" : "Materiais organizados, conferidos e disponíveis para continuidade da execução."
                })}
              >
                <img 
                  src={almoxarifadoImg || "/images/materiais_almoxarifado_1787677823625.webp"} 
                  alt="Materiais conferidos" 
                  loading="eager"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (!e.currentTarget.src.includes('/images/materiais_almoxarifado')) {
                      e.currentTarget.src = "/images/materiais_almoxarifado_1787677823625.webp";
                    }
                  }}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-4 border border-dashed border-white/20 flex items-center justify-center pointer-events-none">
                  <div className="w-8 h-8 rounded-full border border-white/20 bg-black/40 backdrop-blur-xs flex items-center justify-center">
                    <Camera className="h-4 w-4 text-white/80" />
                  </div>
                </div>
                {/* Selo na miniatura */}
                <span className="absolute top-2 left-2 text-[8px] font-mono text-white/90 bg-black/60 px-1.5 py-0.5 rounded backdrop-blur-xs font-semibold pointer-events-none">
                  Ilustrativo
                </span>
                <span className={`absolute bottom-2 right-2 text-[8px] font-mono px-1.5 py-0.5 rounded font-black backdrop-blur-xs transition-all pointer-events-none ${
                  alertasCount > 0 
                    ? 'text-orange-400 bg-black/45 border border-orange-500/30' 
                    : 'text-emerald-400 bg-black/45 border border-emerald-500/30'
                }`}>
                  {alertasCount > 0 ? 'ATTENTION' : 'SECURE'}
                </span>
              </div>
              <div className="p-4">
                <h4 className={`font-sans font-bold text-xs mb-1 transition-all ${
                  alertasCount > 0 
                    ? (isDarkMode ? 'text-orange-400' : 'text-orange-600') 
                    : (isDarkMode ? 'text-emerald-400' : 'text-emerald-700')
                }`}>
                  📷 Materiais conferidos
                </h4>
                <p className={`font-sans text-[11px] ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {alertasCount > 0 ? '⚠️ Materiais organizados, porém aguardando regularização hidráulica.' : 'Materiais organizados, conferidos e disponíveis para continuidade da execução.'}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative max-w-4xl w-full flex flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-12 right-0 text-white hover:text-slate-300 transition-colors bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full font-sans text-xs uppercase tracking-wider flex items-center gap-1.5 focus:outline-none"
                >
                  <span className="text-sm">×</span> Fechar
                </button>
                <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl w-full">
                  <div className="relative aspect-[16/10] md:aspect-[16/9] bg-black">
                    <img
                      src={selectedImage.src}
                      alt={selectedImage.alt}
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-3 right-3 text-[10px] font-mono text-white/80 bg-black/60 px-2.5 py-1 rounded backdrop-blur-xs border border-white/10">
                      *Imagens meramente ilustrativas
                    </span>
                  </div>
                  <div className="p-6 bg-slate-950 border-t border-slate-800 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="font-sans font-bold text-sm text-white mb-1 flex items-center gap-2">
                        <Camera className="h-4 w-4 text-orange-400" /> {selectedImage.alt}
                      </h4>
                      {selectedImage.info && (
                        <p className="font-sans text-xs text-slate-400">{selectedImage.info}</p>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-amber-400/90 border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 rounded-full shrink-0 self-start sm:self-auto">
                      Imagem meramente ilustrativa
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
