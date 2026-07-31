import React, { useState, useRef } from 'react';
import { RoomData, HighAppliance, CustomProtectionSpecs } from '../types';
import {
  FileText,
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Check,
  Zap,
  Layers,
  Info,
  Printer,
  Loader2,
  Sliders,
  Edit3,
  CheckCircle2,
  RefreshCw,
  X,
  Shield,
  ShieldAlert,
  AlertTriangle,
  ArrowRight,
  Settings,
} from 'lucide-react';
import { downloadPdfFromElement } from '../utils/pdfGenerator';

interface SingleLineDiagramTabProps {
  rooms: RoomData[];
  highAppliances: HighAppliance[];
  feederLength: number;
  setFeederLength?: (len: number) => void;
  isThreePhase: boolean;
  feederWireSection: number;
  setFeederWireSection?: (sec: number) => void;
  customProtectionSpecs?: CustomProtectionSpecs;
  onUpdateProtectionSpecs?: (updated: CustomProtectionSpecs) => void;
  onSyncToBudget?: (updatedSpecs?: CustomProtectionSpecs) => void;
}

export const SingleLineDiagramTab: React.FC<SingleLineDiagramTabProps> = ({
  rooms,
  highAppliances,
  feederLength,
  setFeederLength,
  isThreePhase,
  feederWireSection,
  setFeederWireSection,
  customProtectionSpecs,
  onUpdateProtectionSpecs = (_updated: CustomProtectionSpecs) => {},
  onSyncToBudget = (_updatedSpecs?: CustomProtectionSpecs) => {},
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [pdfColorChoice, setPdfColorChoice] = useState<'color' | 'bw'>('color');
  const [notificationMsg, setNotificationMsg] = useState<string | null>(null);
  const diagramDocRef = useRef<HTMLDivElement>(null);

  // Active editing modal state
  const [editingComponent, setEditingComponent] = useState<{
    type: 'iga' | 'dps' | 'rcd' | 'cb' | 'feeder';
    rcdGroup?: number;
    code?: string;
    currentName?: string;
  } | null>(null);

  // Local copy of protection specs for live edits
  const specs: CustomProtectionSpecs = customProtectionSpecs || {
    iga: { amps: 25, curve: 'Curva C', breakingCapacity: '6kA', poles: isThreePhase ? '3x' : '1x' },
    dps: { voltage: isThreePhase ? '400V' : '275V', dischargeCurrent: '20kA' },
    rcds: {
      1: { amps: 25, sensitivity: '30mA', classType: 'Clase AC' },
      2: { amps: 40, sensitivity: '30mA', classType: 'Clase AC' },
      3: { amps: 40, sensitivity: '30mA', classType: 'Clase AC' },
    },
    circuitBreakers: {},
  };

  // Total Load calculation
  const totalLights = rooms.reduce((sum, r) => sum + r.lightPoints, 0);
  const totalSockets = rooms.reduce((sum, r) => sum + r.socketPoints, 0);
  const roomDevWatts = rooms.reduce((sum, r) => sum + r.devices.reduce((d, x) => d + x.powerWatts * x.quantity, 0), 0);
  const totalPowerW = totalLights * 100 + totalSockets * 150 + roomDevWatts + highAppliances.reduce((sum, h) => sum + h.powerWatts, 0);
  const totalPowerKW = totalPowerW / 1000;

  // Nominal voltage & default IGA calculation
  const vNominal = isThreePhase ? 380 : 220;
  const currentIn = totalPowerW / (vNominal * 0.93 * (isThreePhase ? 1.732 : 1));
  let calculatedIgaRating = 25;
  if (currentIn > 40) calculatedIgaRating = 50;
  else if (currentIn > 32) calculatedIgaRating = 40;
  else if (currentIn > 25) calculatedIgaRating = 32;
  else if (currentIn > 16) calculatedIgaRating = 25;
  else calculatedIgaRating = 16;

  // Active IGA specs
  const igaAmps = specs.iga?.amps || calculatedIgaRating;
  const igaCurve = specs.iga?.curve || 'Curva C';
  const igaBreaking = specs.iga?.breakingCapacity || '6kA';
  const igaPoles = specs.iga?.poles || (isThreePhase ? '3x' : '1x');

  // Active DPS specs
  const dpsVoltage = specs.dps?.voltage || (isThreePhase ? '400V' : '275V');
  const dpsDischarge = specs.dps?.dischargeCurrent || '20kA';

  // Build Raw Circuits List
  const rawCircuits: {
    code: string;
    name: string;
    defaultBreaker: string;
    defaultWire: string;
    defaultPipe: string;
    loadW: number;
    rcdGroup: number;
    defaultAmps: number;
  }[] = [];

  let lightCount = Math.ceil(totalLights / 12) || (totalLights > 0 ? 1 : 0);
  let socketCount = Math.ceil(totalSockets / 10) || (totalSockets > 0 ? 1 : 0);

  let cIdx = 1;
  for (let i = 0; i < lightCount; i++) {
    rawCircuits.push({
      code: `C${cIdx}`,
      name: `Alumbrado General ${i + 1}`,
      defaultBreaker: '1x10A 6kA Curva C',
      defaultWire: '3 x 1.5 mm² EVA',
      defaultPipe: 'PVC 20mm',
      loadW: Math.round((totalLights * 100) / (lightCount || 1)),
      rcdGroup: Math.ceil(cIdx / 3),
      defaultAmps: 10,
    });
    cIdx++;
  }

  for (let i = 0; i < socketCount; i++) {
    rawCircuits.push({
      code: `C${cIdx}`,
      name: `Enchufes Generales 10A ${i + 1}`,
      defaultBreaker: '1x16A 6kA Curva C',
      defaultWire: '3 x 2.5 mm² EVA',
      defaultPipe: 'PVC 25mm',
      loadW: Math.round((totalSockets * 150 + roomDevWatts) / (socketCount || 1)),
      rcdGroup: Math.ceil(cIdx / 3),
      defaultAmps: 16,
    });
    cIdx++;
  }

  highAppliances.forEach((app) => {
    let b = '1x16A 6kA Curva C';
    let w = '3 x 2.5 mm² EVA';
    let p = 'PVC 25mm';
    let a = 16;
    if (app.powerWatts > 5000) {
      b = '1x32A 6kA Curva C';
      w = '3 x 6.0 mm² EVA';
      p = 'EMT 3/4"';
      a = 32;
    } else if (app.powerWatts > 3000) {
      b = '1x20A 6kA Curva C';
      w = '3 x 4.0 mm² EVA';
      p = 'PVC 25mm';
      a = 20;
    }

    rawCircuits.push({
      code: `C${cIdx}`,
      name: `Carga Dedicada - ${app.name}`,
      defaultBreaker: b,
      defaultWire: w,
      defaultPipe: p,
      loadW: app.powerWatts,
      rcdGroup: Math.ceil(cIdx / 3),
      defaultAmps: a,
    });
    cIdx++;
  });

  if (rawCircuits.length === 0) {
    rawCircuits.push({
      code: 'C1',
      name: 'Circuito General',
      defaultBreaker: '1x16A 6kA Curva C',
      defaultWire: '3 x 2.5 mm² EVA',
      defaultPipe: 'PVC 25mm',
      loadW: 2000,
      rcdGroup: 1,
      defaultAmps: 16,
    });
  }

  // Map active circuits with user overrides
  const circuits = rawCircuits.map((cto) => {
    const custom = specs.circuitBreakers?.[cto.code];
    if (custom) {
      return {
        ...cto,
        name: custom.customName || cto.name,
        breaker: `1x${custom.amps}A ${custom.breakingCapacity} ${custom.curve}`,
        wire: custom.wireSection,
        pipe: custom.pipeType,
        amps: custom.amps,
        curve: custom.curve,
        breakingCapacity: custom.breakingCapacity,
      };
    }
    return {
      ...cto,
      breaker: cto.defaultBreaker,
      wire: cto.defaultWire,
      pipe: cto.defaultPipe,
      amps: cto.defaultAmps,
      curve: 'Curva C',
      breakingCapacity: '6kA',
    };
  });

  const rcdCount = Math.max(1, Math.ceil(circuits.length / 3));

  const handleDownloadPdf = async (choice: 'color' | 'bw' = 'color') => {
    setIsGeneratingPdf(true);
    setIsPdfModalOpen(false);
    try {
      const isBw = choice === 'bw';
      await downloadPdfFromElement(diagramDocRef.current, {
        filename: isBw ? 'Diagrama_Unifilar_Plano_SEC_BN.pdf' : 'Diagrama_Unifilar_Plano_SEC.pdf',
        margin: 10,
        orientation: 'landscape',
        isBlackAndWhite: isBw,
      });
      showToast(
        isBw
          ? '📄 Plano exportado a PDF en Blanco y Negro (Formato técnico SEC).'
          : '🎨 Plano exportado a PDF a Color (Formato digital).'
      );
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrintDiagram = () => {
    window.print();
  };

  const showToast = (msg: string) => {
    setNotificationMsg(msg);
    setTimeout(() => {
      setNotificationMsg(null);
    }, 4500);
  };

  // Helper to save updated specs & sync
  const updateSpecsAndSync = (newSpecs: CustomProtectionSpecs, msg: string) => {
    onUpdateProtectionSpecs(newSpecs);
    onSyncToBudget(newSpecs);
    showToast(msg);
  };

  return (
    <div className="space-y-6 relative">
      {/* Toast notification banner */}
      {notificationMsg && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border-2 border-emerald-500 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs font-semibold">{notificationMsg}</span>
          <button onClick={() => setNotificationMsg(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Header Controls & Interactivity Instructions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-fuchsia-400 text-xs font-bold uppercase tracking-wider mb-1">
            <FileText className="w-4 h-4" />
            <span>Diagrama Unifilar Interactivo TE1 (SEC Chile)</span>
          </div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Plano Eléctrico Unilineal de Tablero TDA</span>
            <span className="bg-fuchsia-600/30 text-fuchsia-300 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-fuchsia-500/40">
              Interactivo
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Haz clic en los componentes del diagrama (IGA, DPS, Diferenciales, Disyuntores C1-Cn) para modificar sus especificaciones.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => {
              onSyncToBudget(specs);
              showToast(' Cotización y Simulación 2D sincronizadas con las protecciones del plano.');
            }}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow transition-all active:scale-95"
            title="Sincronizar especificaciones con Cotización"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Sincronizar Presupuesto</span>
          </button>

          <div className="flex items-center bg-slate-800 rounded-lg p-1 border border-slate-700">
            <button
              onClick={() => setZoomLevel((z) => Math.max(0.7, z - 0.1))}
              className="p-1.5 text-slate-300 hover:text-white"
              title="Alejar"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold text-slate-200 px-2">
              {Math.round(zoomLevel * 100)}%
            </span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(1.5, z + 0.1))}
              className="p-1.5 text-slate-300 hover:text-white"
              title="Acercar"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => setIsPdfModalOpen(true)}
            disabled={isGeneratingPdf}
            className="flex items-center gap-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-bold px-3.5 py-2 rounded-lg shadow-md transition-all active:scale-95"
          >
            {isGeneratingPdf ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
            <span>{isGeneratingPdf ? 'Generando PDF...' : 'Generar PDF Plano'}</span>
          </button>

          <button
            onClick={handlePrintDiagram}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-3 py-2 rounded-lg border border-slate-700 transition-all"
            title="Vista de impresión"
          >
            <Printer className="w-4 h-4" />
            <span>Imprimir</span>
          </button>
        </div>
      </div>

      {/* Interactive Printable Single-Line Canvas Frame */}
      <div ref={diagramDocRef} className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-2xl overflow-x-auto min-h-[550px] relative">
        {/* Title Box Block (Format Legend for SEC) */}
        <div className="mb-6 p-4 bg-slate-900/90 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
          <div>
            <div className="font-bold text-slate-200 text-sm">PROYECTO ELÉCTRICO TABLERO TDA</div>
            <div className="text-slate-400 mt-0.5">
              Normativa SEC Chile (RIC N°02 & RIC N°05) • Potencia Declarada:{' '}
              <strong className="text-emerald-400">{totalPowerKW.toFixed(2)} kW</strong>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-slate-300 flex-wrap">
            <div>Tensión: <strong className="text-white">{vNominal}V</strong></div>
            <div>
              Alimentador:{' '}
              <strong className="text-white">
                {feederWireSection} mm² EVA ({feederLength}m)
              </strong>
            </div>
            <div>Diferenciales: <strong className="text-fuchsia-400">{rcdCount} u. x 30mA</strong></div>
          </div>
        </div>

        {/* Dynamic Zoom Container */}
        <div
          style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top left' }}
          className="transition-transform duration-200 min-w-[850px] p-4 bg-slate-900 border border-slate-800 rounded-2xl"
        >
          {/* SCHEMATIC DIAGRAM SVG / HTML CANVAS */}
          <div className="space-y-6">
            {/* 1. Red Distribuidora & Medidor */}
            <div className="flex items-center gap-4 pl-4">
              <div className="bg-slate-800 border-2 border-indigo-500 rounded-lg p-3 text-center min-w-[140px]">
                <div className="text-[10px] text-indigo-400 font-bold uppercase">Red Distribuidora</div>
                <div className="text-xs font-black text-white">{isThreePhase ? '380V Trifásico' : '220V Monofásico'}</div>
              </div>
              <div className="w-12 h-0.5 bg-indigo-500 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[9px] text-indigo-300 font-mono">
                  EMP.
                </div>
              </div>

              {/* Medidor & Alimentador Box (Clickable) */}
              <div
                onClick={() => setEditingComponent({ type: 'feeder' })}
                className="group relative cursor-pointer border-2 border-indigo-500 hover:border-fuchsia-400 bg-slate-800 rounded-full w-14 h-14 flex items-center justify-center text-center p-1 shadow-lg transition-all hover:scale-105"
                title="Clic para configurar sección y largo de alimentador"
              >
                <div className="text-[10px] font-black text-emerald-400 leading-tight">kWh<br />Medidor</div>
                <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-fuchsia-600 text-white text-[9px] font-bold p-1 rounded-full shadow">
                  <Edit3 className="w-2.5 h-2.5" />
                </div>
              </div>

              <div
                onClick={() => setEditingComponent({ type: 'feeder' })}
                className="group relative cursor-pointer flex-1 bg-slate-950/80 hover:bg-slate-800 border border-emerald-500/40 hover:border-emerald-400 rounded-xl p-2.5 transition-all"
                title="Clic para configurar alimentador"
              >
                <div className="text-[10px] text-emerald-400 font-mono font-bold flex items-center justify-between">
                  <span>Alimentador Principal</span>
                  <Edit3 className="w-3 h-3 opacity-60 group-hover:opacity-100 text-fuchsia-400" />
                </div>
                <div className="text-xs font-bold text-white mt-0.5">
                  Conductor {feederWireSection} mm² EVA ({feederLength} metros)
                </div>
              </div>
            </div>

            {/* Vertical Feeder Line down into Main Board Box */}
            <div className="ml-24 w-0.5 h-8 bg-emerald-500"></div>

            {/* 2. Main TDA Board Outer Boundary Box */}
            <div className="border-2 border-dashed border-fuchsia-500/50 rounded-2xl p-5 bg-slate-950/70 space-y-6 relative">
              <div className="absolute -top-3 left-4 bg-fuchsia-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded shadow flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-amber-300" />
                <span>TABLERO DE DISTRIBUCIÓN ELÉCTRICA (TDA)</span>
              </div>

              {/* Cabecera: IGA + DPS (Interactive Cards) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-6 border-b border-slate-800 pb-5">
                {/* IGA CARD (Clickable) */}
                <div
                  onClick={() => setEditingComponent({ type: 'iga' })}
                  className="group relative cursor-pointer bg-slate-900 border-2 border-fuchsia-500 hover:border-fuchsia-400 hover:ring-2 hover:ring-fuchsia-400/50 p-3.5 rounded-xl shadow-lg min-w-[220px] transition-all hover:scale-[1.02]"
                >
                  <div className="flex items-center justify-between text-[10px] text-fuchsia-400 font-bold mb-1">
                    <span>IGA (Corte General)</span>
                    <span className="bg-fuchsia-600 text-white text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1 opacity-80 group-hover:opacity-100">
                      <Edit3 className="w-2.5 h-2.5" /> Editar
                    </span>
                  </div>
                  <div className="text-sm font-extrabold text-white flex items-center gap-2">
                    <span>{igaPoles}{igaAmps}A</span>
                    <span className="text-xs font-semibold text-fuchsia-300">{igaBreaking}</span>
                    <span className="text-xs font-semibold text-emerald-400">{igaCurve}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Interruptor Automático Termomagnético
                  </div>
                </div>

                <div className="hidden sm:block w-10 h-0.5 bg-fuchsia-500"></div>

                {/* DPS CARD (Clickable) */}
                <div
                  onClick={() => setEditingComponent({ type: 'dps' })}
                  className="group relative cursor-pointer bg-slate-900 border-2 border-amber-500 hover:border-amber-400 hover:ring-2 hover:ring-amber-400/50 p-3.5 rounded-xl shadow-lg min-w-[220px] transition-all hover:scale-[1.02]"
                >
                  <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold mb-1">
                    <span>DPS (Sobretensión)</span>
                    <span className="bg-amber-600 text-white text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1 opacity-80 group-hover:opacity-100">
                      <Edit3 className="w-2.5 h-2.5" /> Editar
                    </span>
                  </div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>{dpsVoltage}</span>
                    <span className="text-amber-300">{dpsDischarge}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5">
                    Protector Sobretensión Transitoria Cat. II
                  </div>
                </div>
              </div>

              {/* Barra de Distribución Principal */}
              <div className="relative my-4">
                <div className="h-2.5 bg-gradient-to-r from-fuchsia-500 via-indigo-500 to-emerald-500 rounded-full shadow-md"></div>
                <div className="text-[9px] text-slate-400 font-mono mt-1 text-center font-bold">
                  BARRA DE DISTRIBUCIÓN PRINCIPAL (F + N + PE SEC)
                </div>
              </div>

              {/* 3. Differential RCD Groups and Circuits Branch */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
                {Array.from({ length: rcdCount }).map((_, rcdIdx) => {
                  const groupRcdNumber = rcdIdx + 1;
                  const groupCircuits = circuits.filter((c) => c.rcdGroup === groupRcdNumber);
                  const rcdSpec = specs.rcds?.[groupRcdNumber] || { amps: 25, sensitivity: '30mA', classType: 'Clase AC' };

                  return (
                    <div
                      key={rcdIdx}
                      className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-4 shadow-lg"
                    >
                      {/* RCD Differential Header (Clickable) */}
                      <div
                        onClick={() => setEditingComponent({ type: 'rcd', rcdGroup: groupRcdNumber })}
                        className="group relative cursor-pointer bg-slate-800 border-l-4 border-fuchsia-500 hover:border-fuchsia-400 p-3 rounded-r-lg transition-all hover:bg-slate-750 hover:shadow"
                      >
                        <div className="flex items-center justify-between text-[10px] font-bold text-fuchsia-400">
                          <span>INTERRUPTOR DIFERENCIAL RCD #{groupRcdNumber}</span>
                          <span className="bg-fuchsia-600 text-white text-[9px] px-1.5 py-0.5 rounded flex items-center gap-1 opacity-80 group-hover:opacity-100">
                            <Edit3 className="w-2.5 h-2.5" /> Editar
                          </span>
                        </div>
                        <div className="text-xs font-extrabold text-white mt-1 flex items-center gap-2">
                          <span>2x{rcdSpec.amps}A</span>
                          <span className="text-fuchsia-300 font-mono">{rcdSpec.sensitivity}</span>
                          <span className="text-emerald-400 font-sans text-[11px]">{rcdSpec.classType}</span>
                        </div>
                        <div className="text-[9px] text-slate-400 mt-0.5">
                          Protección Ininterrumpible &lt; 30ms (RIC N°05)
                        </div>
                      </div>

                      {/* Circuits under this RCD (Clickable Breakers) */}
                      <div className="space-y-3">
                        {groupCircuits.map((cto) => (
                          <div
                            key={cto.code}
                            onClick={() =>
                              setEditingComponent({
                                type: 'cb',
                                code: cto.code,
                                currentName: cto.name,
                              })
                            }
                            className="group relative cursor-pointer bg-slate-950 border border-slate-800 p-3 rounded-xl flex items-start gap-3 hover:border-emerald-400 hover:ring-2 hover:ring-emerald-500/30 transition-all hover:scale-[1.01]"
                          >
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono font-black text-xs flex items-center justify-center shrink-0 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                              {cto.code}
                            </div>
                            <div className="space-y-1 flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <div className="text-xs font-bold text-white truncate">{cto.name}</div>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[9px] bg-emerald-600 text-white px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                  <Edit3 className="w-2.5 h-2.5" /> Editar
                                </span>
                              </div>
                              <div className="text-[11px] font-mono text-fuchsia-300 font-semibold">
                                {cto.breaker}
                              </div>
                              <div className="text-[10px] text-slate-400 flex flex-wrap gap-1.5 pt-0.5">
                                <span className="bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                                  {cto.wire}
                                </span>
                                <span className="bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                                  {cto.pipe}
                                </span>
                                <span className="text-emerald-400 font-bold">{cto.loadW} W</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* COMPONENT SPECIFICATIONS EDITING MODAL */}
      {editingComponent && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-fuchsia-500/60 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 animate-in fade-in zoom-in duration-150">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-fuchsia-500/20 border border-fuchsia-500/40 text-fuchsia-400 flex items-center justify-center font-bold">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white leading-tight">
                    {editingComponent.type === 'iga' && 'Especificación IGA (Corte General)'}
                    {editingComponent.type === 'dps' && 'Especificación DPS (Protector Sobretensión)'}
                    {editingComponent.type === 'rcd' && `Especificación RCD Diferencial #${editingComponent.rcdGroup}`}
                    {editingComponent.type === 'cb' && `Especificación Disyuntor ${editingComponent.code}`}
                    {editingComponent.type === 'feeder' && 'Especificación Alimentador Principal'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Sincronización automática con Cotización y Simulación 2D
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEditingComponent(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* FORM BODY FOR IGA */}
            {editingComponent.type === 'iga' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-200 mb-1">Amperaje Nominal IGA (In)</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[16, 20, 25, 32, 40, 50, 63].map((amp) => (
                      <button
                        key={amp}
                        onClick={() => {
                          const updated = { ...specs, iga: { ...specs.iga, amps: amp } };
                          updateSpecsAndSync(updated, `IGA actualizado a ${specs.iga.poles || '1x'}${amp}A.`);
                        }}
                        className={`py-2 rounded-xl font-bold border transition-all ${
                          igaAmps === amp
                            ? 'bg-fuchsia-600 text-white border-fuchsia-400 ring-2 ring-fuchsia-400/40 shadow-lg'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        {amp}A
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-200 mb-1">Curva de Disparo</label>
                    <select
                      value={igaCurve}
                      onChange={(e) => {
                        const updated = { ...specs, iga: { ...specs.iga, curve: e.target.value } };
                        updateSpecsAndSync(updated, `Curva de IGA cambiada a ${e.target.value}.`);
                      }}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                    >
                      <option value="Curva B">Curva B (Rápida)</option>
                      <option value="Curva C">Curva C (Estándar)</option>
                      <option value="Curva D">Curva D (Cargas Inductivas)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-200 mb-1">Poder de Corte (PDC)</label>
                    <select
                      value={igaBreaking}
                      onChange={(e) => {
                        const updated = { ...specs, iga: { ...specs.iga, breakingCapacity: e.target.value } };
                        updateSpecsAndSync(updated, `Poder de corte IGA: ${e.target.value}.`);
                      }}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                    >
                      <option value="4.5kA">4.5 kA</option>
                      <option value="6kA">6.0 kA (Reglamentario SEC)</option>
                      <option value="10kA">10.0 kA (Industrial/Comercial)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-200 mb-1">Configuración de Polos</label>
                  <div className="flex gap-2">
                    {['1x', '2x', '3x'].map((p) => (
                      <button
                        key={p}
                        onClick={() => {
                          const updated = { ...specs, iga: { ...specs.iga, poles: p } };
                          updateSpecsAndSync(updated, `Polos IGA cambiados a ${p}.`);
                        }}
                        className={`flex-1 py-2 rounded-xl font-bold border transition-all ${
                          igaPoles === p
                            ? 'bg-fuchsia-600 text-white border-fuchsia-400'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        {p} ({p === '3x' ? 'Trifásico' : 'Monofásico'})
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-fuchsia-950/40 border border-fuchsia-500/30 rounded-xl text-[11px] text-fuchsia-200">
                  <strong className="font-bold">Norma SEC RIC N°02:</strong> El IGA es obligatorio en todo TDA y debe cortar simultáneamente la Fase y el Neutro en instalaciones residenciales.
                </div>
              </div>
            )}

            {/* FORM BODY FOR DPS */}
            {editingComponent.type === 'dps' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-200 mb-1">Tensión Nominal de Servicio (Uc)</label>
                  <div className="flex gap-3">
                    {['275V', '400V'].map((v) => (
                      <button
                        key={v}
                        onClick={() => {
                          const updated = { ...specs, dps: { ...specs.dps, voltage: v } };
                          updateSpecsAndSync(updated, `DPS actualizado a ${v}.`);
                        }}
                        className={`flex-1 py-2.5 rounded-xl font-bold border transition-all ${
                          dpsVoltage === v
                            ? 'bg-amber-600 text-white border-amber-400 ring-2 ring-amber-400/40 shadow-lg'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        {v} ({v === '400V' ? 'Trifásico' : 'Monofásico'})
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-200 mb-1">Corriente Máxima de Descarga (Imax)</label>
                  <div className="flex gap-3">
                    {['20kA', '40kA'].map((ka) => (
                      <button
                        key={ka}
                        onClick={() => {
                          const updated = { ...specs, dps: { ...specs.dps, dischargeCurrent: ka } };
                          updateSpecsAndSync(updated, `Corriente descarga DPS: ${ka}.`);
                        }}
                        className={`flex-1 py-2.5 rounded-xl font-bold border transition-all ${
                          dpsDischarge === ka
                            ? 'bg-amber-600 text-white border-amber-400 ring-2 ring-amber-400/40 shadow-lg'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        {ka} (Categoría II)
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-amber-950/40 border border-amber-500/30 rounded-xl text-[11px] text-amber-200">
                  <strong className="font-bold">Norma SEC RIC N°05 Art 8.4:</strong> Los protectores de sobretensión deben estar instalados inmediatamente después del IGA y conectados a la barra de tierra (PE).
                </div>
              </div>
            )}

            {/* FORM BODY FOR RCD */}
            {editingComponent.type === 'rcd' && (
              <div className="space-y-4 text-xs">
                {(() => {
                  const rNum = editingComponent.rcdGroup || 1;
                  const currentRcd = specs.rcds?.[rNum] || { amps: 25, sensitivity: '30mA', classType: 'Clase AC' };

                  return (
                    <>
                      <div>
                        <label className="block font-bold text-slate-200 mb-1">Amperaje Nominal (In)</label>
                        <div className="flex gap-2">
                          {[25, 40, 63].map((a) => (
                            <button
                              key={a}
                              onClick={() => {
                                const updated = {
                                  ...specs,
                                  rcds: { ...specs.rcds, [rNum]: { ...currentRcd, amps: a } },
                                };
                                updateSpecsAndSync(updated, `RCD #${rNum} actualizado a 2x${a}A.`);
                              }}
                              className={`flex-1 py-2 rounded-xl font-bold border transition-all ${
                                currentRcd.amps === a
                                  ? 'bg-fuchsia-600 text-white border-fuchsia-400'
                                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                              }`}
                            >
                              2x{a}A
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-200 mb-1">Sensibilidad de Disparo (IΔn)</label>
                        <div className="flex gap-2">
                          {['30mA', '300mA'].map((sens) => (
                            <button
                              key={sens}
                              onClick={() => {
                                const updated = {
                                  ...specs,
                                  rcds: { ...specs.rcds, [rNum]: { ...currentRcd, sensitivity: sens } },
                                };
                                updateSpecsAndSync(updated, `Sensibilidad RCD #${rNum}: ${sens}.`);
                              }}
                              className={`flex-1 py-2 rounded-xl font-bold border transition-all ${
                                currentRcd.sensitivity === sens
                                  ? 'bg-fuchsia-600 text-white border-fuchsia-400'
                                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                              }`}
                            >
                              {sens} {sens === '30mA' ? '(Personas)' : '(Incendios)'}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-200 mb-1">Tipo de Clase Diferencial</label>
                        <div className="space-y-2">
                          {['Clase AC', 'Clase A', 'Superinmunizado (SI)'].map((cls) => (
                            <button
                              key={cls}
                              onClick={() => {
                                const updated = {
                                  ...specs,
                                  rcds: { ...specs.rcds, [rNum]: { ...currentRcd, classType: cls } },
                                };
                                updateSpecsAndSync(updated, `Clase de RCD #${rNum}: ${cls}.`);
                              }}
                              className={`w-full text-left px-3 py-2 rounded-xl font-bold border transition-all flex items-center justify-between ${
                                currentRcd.classType === cls
                                  ? 'bg-fuchsia-600 text-white border-fuchsia-400'
                                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                              }`}
                            >
                              <span>{cls}</span>
                              <span className="text-[10px] font-normal opacity-80">
                                {cls === 'Clase AC' && 'Senoidal estándar'}
                                {cls === 'Clase A' && 'Pulsante electrónica'}
                                {cls === 'Superinmunizado (SI)' && 'Inverter & Clima'}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* FORM BODY FOR CIRCUIT BREAKER (C1, C2...) */}
            {editingComponent.type === 'cb' && editingComponent.code && (
              <div className="space-y-4 text-xs">
                {(() => {
                  const code = editingComponent.code;
                  const currentCb = specs.circuitBreakers?.[code] || {
                    amps: 16,
                    curve: 'Curva C',
                    breakingCapacity: '6kA',
                    wireSection: '3 x 2.5 mm² EVA',
                    pipeType: 'PVC 25mm',
                    customName: editingComponent.currentName || '',
                  };

                  return (
                    <>
                      <div>
                        <label className="block font-bold text-slate-200 mb-1">Nombre / Etiqueta del Circuito</label>
                        <input
                          type="text"
                          value={currentCb.customName || editingComponent.currentName || ''}
                          onChange={(e) => {
                            const updated = {
                              ...specs,
                              circuitBreakers: {
                                ...specs.circuitBreakers,
                                [code]: { ...currentCb, customName: e.target.value },
                              },
                            };
                            onUpdateProtectionSpecs(updated);
                          }}
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                          placeholder="Ej: Enchufes Cocina & Logia"
                        />
                      </div>

                      <div>
                        <label className="block font-bold text-slate-200 mb-1">Amperaje Breaker (In)</label>
                        <div className="grid grid-cols-4 gap-2">
                          {[6, 10, 16, 20, 25, 32, 40].map((a) => (
                            <button
                              key={a}
                              onClick={() => {
                                const updated = {
                                  ...specs,
                                  circuitBreakers: {
                                    ...specs.circuitBreakers,
                                    [code]: { ...currentCb, amps: a },
                                  },
                                };
                                updateSpecsAndSync(updated, `Breaker ${code} actualizado a 1x${a}A.`);
                              }}
                              className={`py-2 rounded-xl font-bold border transition-all ${
                                currentCb.amps === a
                                  ? 'bg-emerald-600 text-white border-emerald-400 ring-2 ring-emerald-400/40 shadow-lg'
                                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                              }`}
                            >
                              1x{a}A
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block font-bold text-slate-200 mb-1">Curva</label>
                          <select
                            value={currentCb.curve}
                            onChange={(e) => {
                              const updated = {
                                ...specs,
                                circuitBreakers: {
                                  ...specs.circuitBreakers,
                                  [code]: { ...currentCb, curve: e.target.value },
                                },
                              };
                              updateSpecsAndSync(updated, `Curva de ${code}: ${e.target.value}.`);
                            }}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                          >
                            <option value="Curva B">Curva B</option>
                            <option value="Curva C">Curva C</option>
                            <option value="Curva D">Curva D</option>
                          </select>
                        </div>

                        <div>
                          <label className="block font-bold text-slate-200 mb-1">Poder de Corte</label>
                          <select
                            value={currentCb.breakingCapacity}
                            onChange={(e) => {
                              const updated = {
                                ...specs,
                                circuitBreakers: {
                                  ...specs.circuitBreakers,
                                  [code]: { ...currentCb, breakingCapacity: e.target.value },
                                },
                              };
                              updateSpecsAndSync(updated, `Poder de corte ${code}: ${e.target.value}.`);
                            }}
                            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                          >
                            <option value="4.5kA">4.5 kA</option>
                            <option value="6kA">6.0 kA (Reglamentario)</option>
                            <option value="10kA">10.0 kA</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-200 mb-1">Sección de Conductor (mm² EVA)</label>
                        <select
                          value={currentCb.wireSection}
                          onChange={(e) => {
                            const updated = {
                              ...specs,
                              circuitBreakers: {
                                ...specs.circuitBreakers,
                                [code]: { ...currentCb, wireSection: e.target.value },
                              },
                            };
                            updateSpecsAndSync(updated, `Conductor de ${code}: ${e.target.value}.`);
                          }}
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                        >
                          <option value="3 x 1.5 mm² EVA">3 x 1.5 mm² EVA (Alumbrado máx 15A)</option>
                          <option value="3 x 2.5 mm² EVA">3 x 2.5 mm² EVA (Enchufes máx 21A)</option>
                          <option value="3 x 4.0 mm² EVA">3 x 4.0 mm² EVA (Carga pesada máx 28A)</option>
                          <option value="3 x 6.0 mm² EVA">3 x 6.0 mm² EVA (Empalme / Cocina máx 36A)</option>
                          <option value="3 x 10.0 mm² EVA">3 x 10.0 mm² EVA (Fuerza máx 50A)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-slate-200 mb-1">Canalización (Tubería)</label>
                        <select
                          value={currentCb.pipeType}
                          onChange={(e) => {
                            const updated = {
                              ...specs,
                              circuitBreakers: {
                                ...specs.circuitBreakers,
                                [code]: { ...currentCb, pipeType: e.target.value },
                              },
                            };
                            updateSpecsAndSync(updated, `Canalización ${code}: ${e.target.value}.`);
                          }}
                          className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                        >
                          <option value="PVC 20mm">PVC Conduit 20mm</option>
                          <option value="PVC 25mm">PVC Conduit 25mm</option>
                          <option value="PVC 32mm">PVC Conduit 32mm</option>
                          <option value='EMT 1/2"'>EMT Metálico 1/2"</option>
                          <option value='EMT 3/4"'>EMT Metálico 3/4"</option>
                          <option value='EMT 1"'>EMT Metálico 1"</option>
                        </select>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

            {/* FORM BODY FOR FEEDER */}
            {editingComponent.type === 'feeder' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-200 mb-1">Sección Conductor Alimentador (mm² EVA)</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[4.0, 6.0, 10.0, 16.0].map((sec) => (
                      <button
                        key={sec}
                        onClick={() => {
                          if (setFeederWireSection) setFeederWireSection(sec);
                          showToast(`Alimentador actualizado a ${sec} mm² EVA.`);
                        }}
                        className={`py-2.5 rounded-xl font-bold border transition-all ${
                          feederWireSection === sec
                            ? 'bg-emerald-600 text-white border-emerald-400 ring-2 ring-emerald-400/40'
                            : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                      >
                        {sec} mm² EVA
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-200 mb-1">Longitud del Alimentador (Metros)</label>
                  <input
                    type="number"
                    min="1"
                    max="200"
                    value={feederLength}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 1;
                      if (setFeederLength) setFeederLength(val);
                    }}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold"
                  />
                </div>
              </div>
            )}

            {/* Modal Footer Actions */}
            <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
              <button
                onClick={() => setEditingComponent(null)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2 rounded-xl border border-slate-700 text-xs transition-all"
              >
                Cerrar
              </button>
              <button
                onClick={() => {
                  onSyncToBudget(specs);
                  setEditingComponent(null);
                  showToast(' Cambios guardados y sincronizados con la Cotización y Simulación 2D.');
                }}
                className="bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white font-bold px-5 py-2 rounded-xl text-xs shadow-lg transition-all active:scale-95 flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Guardar y Sincronizar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL EXPORTACIÓN PDF (COLOR / BLANCO Y NEGRO) */}
      {isPdfModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border-2 border-fuchsia-500/80 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5 animate-in fade-in zoom-in duration-150">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-fuchsia-600/20 border border-fuchsia-500/40 text-fuchsia-400 flex items-center justify-center">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Exportación de Plano Unifilar</h3>
                  <p className="text-[11px] text-slate-400">¿Deseas generar el PDF a Color o en Blanco y Negro?</p>
                </div>
              </div>
              <button
                onClick={() => setIsPdfModalOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Choice Option Cards */}
            <div className="space-y-3">
              <button
                onClick={() => setPdfColorChoice('color')}
                className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-start gap-3.5 ${
                  pdfColorChoice === 'color'
                    ? 'bg-fuchsia-950/50 border-fuchsia-500 ring-2 ring-fuchsia-500/30'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                    pdfColorChoice === 'color' ? 'border-fuchsia-400 bg-fuchsia-600' : 'border-slate-600'
                  }`}
                >
                  {pdfColorChoice === 'color' && <Check className="w-3 h-3 text-white" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>A Color (Formato Digital)</span>
                    <span className="text-[9px] bg-fuchsia-500/20 text-fuchsia-300 font-semibold px-2 py-0.5 rounded-full border border-fuchsia-500/30">
                      Recomendado
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Mantiene los colores normativos (Fase roja, Neutro azul, Tierra verde) y codificación por color de protecciones para revisión digital en pantalla.
                  </p>
                </div>
              </button>

              <button
                onClick={() => setPdfColorChoice('bw')}
                className={`w-full p-4 rounded-2xl border-2 text-left transition-all flex items-start gap-3.5 ${
                  pdfColorChoice === 'bw'
                    ? 'bg-slate-800 border-slate-400 ring-2 ring-slate-400/30'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${
                    pdfColorChoice === 'bw' ? 'border-slate-200 bg-slate-400' : 'border-slate-600'
                  }`}
                >
                  {pdfColorChoice === 'bw' && <Check className="w-3 h-3 text-slate-950" />}
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <span>En Blanco y Negro (Plano SEC Impreso)</span>
                    <span className="text-[9px] bg-slate-800 text-slate-300 font-semibold px-2 py-0.5 rounded-full border border-slate-700">
                      Norma TE1
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                    Convierte líneas, textos y símbolos a escala de grises de alto contraste. Ideal para tramitación formal ante la SEC o impresiones monocromáticas.
                  </p>
                </div>
              </button>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
              <button
                onClick={() => setIsPdfModalOpen(false)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2 rounded-xl text-xs border border-slate-700 transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDownloadPdf(pdfColorChoice)}
                disabled={isGeneratingPdf}
                className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold px-5 py-2 rounded-xl text-xs shadow-lg transition-all active:scale-95 flex items-center gap-2"
              >
                {isGeneratingPdf ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span>Descargar PDF ({pdfColorChoice === 'bw' ? 'B/N' : 'Color'})</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
