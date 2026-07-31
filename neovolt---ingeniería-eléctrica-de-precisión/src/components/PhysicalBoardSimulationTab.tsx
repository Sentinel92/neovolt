import React, { useState } from 'react';
import { RoomData, HighAppliance, BudgetItem, CustomProtectionSpecs } from '../types';
import { WireCalculationModule } from './WireCalculationModule';
import {
  Eye,
  EyeOff,
  Power,
  ShieldAlert,
  CheckCircle2,
  RotateCcw,
  Zap,
  AlertTriangle,
  Layers,
  Info,
  GitCommit,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Check,
  XCircle,
  HelpCircle,
  Wrench,
  Sliders,
  Calculator,
  Trash2,
  Maximize2,
  GripVertical,
} from 'lucide-react';

const TERMINAL_COORDS: Record<string, { x: number; y: number }> = {
  medidor_l: { x: 5, y: 16 },
  medidor_n: { x: 9, y: 16 },
  bar_neutral: { x: 28, y: 8 },
  bar_earth: { x: 74, y: 8 },
  iga_in_l: { x: 17, y: 28 },
  iga_in_n: { x: 22, y: 28 },
  iga_out_l: { x: 17, y: 68 },
  iga_out_n: { x: 22, y: 68 },
  dps_in_l: { x: 31, y: 28 },
  dps_in_n: { x: 35, y: 28 },
  dps_out_pe: { x: 33, y: 68 },
  rcd1_in_l: { x: 46, y: 28 },
  rcd1_in_n: { x: 51, y: 28 },
  rcd1_out_l: { x: 46, y: 68 },
  rcd1_out_n: { x: 51, y: 68 },
  rcd2_in_l: { x: 56, y: 28 },
  rcd2_in_n: { x: 61, y: 28 },
  rcd2_out_l: { x: 56, y: 68 },
  rcd2_out_n: { x: 61, y: 68 },
  c1_in_l: { x: 66, y: 28 },
  c1_out_l: { x: 66, y: 68 },
  c2_in_l: { x: 74, y: 28 },
  c2_out_l: { x: 74, y: 68 },
  c3_in_l: { x: 82, y: 28 },
  c3_out_l: { x: 82, y: 68 },
  c4_in_l: { x: 90, y: 28 },
  c4_out_l: { x: 90, y: 68 },
  c5_in_l: { x: 96, y: 28 },
  c5_out_l: { x: 96, y: 68 },
};

export interface GuidedStepData {
  stepNumber: number;
  title: string;
  subtitle: string;
  instruction: string;
  wiresToConnect: Array<{
    id: string;
    fromId: string;
    fromName: string;
    toId: string;
    toName: string;
    color: 'phase' | 'neutral' | 'earth' | 'busbar';
  }>;
  highlightTerminals: string[];
  tip: string;
}

const GUIDED_WIZARD_STEPS: GuidedStepData[] = [
  {
    stepNumber: 1,
    title: 'Paso 1: Conexión Alimentación General (Empalme ➔ IGA)',
    subtitle: 'Conecta Fase (Rojo) y Neutro (Azul) al Interruptor General Automático',
    instruction: 'Conecta el cable de alimentación principal desde el empalme/medidor a los bornes superiores de entrada 1 (L) y N del IGA.',
    wiresToConnect: [
      { id: 'gw1', fromId: 'medidor_l', fromName: 'Empalme Entrada L1', toId: 'iga_in_l', toName: 'IGA Entrada 1 (L)', color: 'phase' },
      { id: 'gw2', fromId: 'medidor_n', fromName: 'Empalme Entrada N', toId: 'iga_in_n', toName: 'IGA Entrada N', color: 'neutral' },
    ],
    highlightTerminals: ['medidor_l', 'iga_in_l', 'medidor_n', 'iga_in_n'],
    tip: 'Verifica apriete firme a 2.5 Nm. El IGA actúa como corte de seguridad general.',
  },
  {
    stepNumber: 2,
    title: 'Paso 2: Protección Contra Sobretensiones (DPS)',
    subtitle: 'Derivación para protección de descargas atmosféricas',
    instruction: 'Deriva los conductores de salida inferior del IGA a los bornes de entrada L y N del protector de sobretensiones (DPS).',
    wiresToConnect: [
      { id: 'gw3', fromId: 'iga_out_l', fromName: 'IGA Salida 2 (L)', toId: 'dps_in_l', toName: 'DPS Entrada L', color: 'phase' },
      { id: 'gw4', fromId: 'iga_out_n', fromName: 'IGA Salida N', toId: 'dps_in_n', toName: 'DPS Entrada N', color: 'neutral' },
    ],
    highlightTerminals: ['iga_out_l', 'dps_in_l', 'iga_out_n', 'dps_in_n'],
    tip: 'El DPS absorbe sobrevoltajes transitorios protegiendo artefactos sensibles.',
  },
  {
    stepNumber: 3,
    title: 'Paso 3: Descarga a Tierra del DPS (PE)',
    subtitle: 'Conexión directa a la Barra de Tierra de Protección',
    instruction: 'Conecta la borna inferior de descarga PE del DPS a la Barra de Tierra General (Verde/Amarillo).',
    wiresToConnect: [
      { id: 'gw5', fromId: 'dps_out_pe', fromName: 'DPS Borna PE', toId: 'bar_earth', toName: 'Barra Tierra General PE', color: 'earth' },
    ],
    highlightTerminals: ['dps_out_pe', 'bar_earth'],
    tip: 'Utiliza el tramo de conductor verde más corto posible (<0.5m) para acelerar la descarga.',
  },
  {
    stepNumber: 4,
    title: 'Paso 4: Alimentación de Cabecera al Protector Diferencial (RCD #1)',
    subtitle: 'Protección de salvaguarda humana (30mA)',
    instruction: 'Conecta la Fase y el Neutro de salida del IGA a las entradas superiores L y N del primer Protector Diferencial.',
    wiresToConnect: [
      { id: 'gw6', fromId: 'iga_out_l', fromName: 'IGA Salida 2 (L)', toId: 'rcd1_in_l', toName: 'RCD #1 Entrada L', color: 'phase' },
      { id: 'gw7', fromId: 'iga_out_n', fromName: 'IGA Salida N', toId: 'rcd1_in_n', toName: 'RCD #1 Entrada N', color: 'neutral' },
    ],
    highlightTerminals: ['iga_out_l', 'rcd1_in_l', 'iga_out_n', 'rcd1_in_n'],
    tip: 'El RCD previene descargas mortales al detectar fugas mayores a 30mA a tierra.',
  },
  {
    stepNumber: 5,
    title: 'Paso 5: Distribución de Fase a Disyuntores de Circuitos (Peine de Cobre)',
    subtitle: 'Alimentación en cascada de los automáticos',
    instruction: 'Conecta la salida de Fase del RCD al primer automático C1 y enlaza los automáticos siguientes mediante el Peine de Cobre.',
    wiresToConnect: [
      { id: 'gw8', fromId: 'rcd1_out_l', fromName: 'RCD #1 Salida L', toId: 'c1_in_l', toName: 'C1 Entrada L', color: 'phase' },
      { id: 'gw9', fromId: 'c1_in_l', fromName: 'C1 Entrada L', toId: 'c2_in_l', toName: 'C2 Entrada L', color: 'busbar' },
    ],
    highlightTerminals: ['rcd1_out_l', 'c1_in_l', 'c2_in_l'],
    tip: 'El peine de cobre garantiza contacto firme e impide falsos contactos o guirnaldas endebles.',
  },
  {
    stepNumber: 6,
    title: 'Paso 6: Retorno de Neutro a Barra General de Neutros',
    subtitle: 'Cierre del bucle de neutro normativo',
    instruction: 'Conecta la salida de Neutro N del RCD #1 a la Barra de Neutros para cerrar la protección diferencial.',
    wiresToConnect: [
      { id: 'gw10', fromId: 'rcd1_out_n', fromName: 'RCD #1 Salida N', toId: 'bar_neutral', toName: 'Barra Neutro Dedicada', color: 'neutral' },
    ],
    highlightTerminals: ['rcd1_out_n', 'bar_neutral'],
    tip: 'Cada grupo diferencial debe poseer su barra de neutro independiente.',
  },
];

function generateSmoothWirePath(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  wireId: string,
  color: string
): string {
  const x1 = p1.x * 10;
  const y1 = p1.y * 5;
  const x2 = p2.x * 10;
  const y2 = p2.y * 5;

  // Peine de cobre (busbar): Rigid comb directly connecting terminal screws
  if (color === 'busbar') {
    return `M ${x1} ${y1} L ${x2} ${y2}`;
  }

  // Staggering offset based on wireId hash so multiple wires inside same canaleta channel do not overlap completely
  let offset = 0;
  if (wireId) {
    let hash = 0;
    for (let i = 0; i < wireId.length; i++) hash = (hash << 5) - hash + wireId.charCodeAt(i);
    offset = ((Math.abs(hash) % 7) - 3) * 3; // -9px to +9px offset inside duct
  }

  const yDuctTop = 72 + offset;
  const yDuctBottom = 408 + offset;

  const isTop1 = y1 <= 200;
  const isTop2 = y2 <= 200;

  // Case A: Both top terminals
  if (isTop1 && isTop2) {
    return `M ${x1} ${y1} L ${x1} ${yDuctTop} L ${x2} ${yDuctTop} L ${x2} ${y2}`;
  }

  // Case B: Both bottom terminals
  if (!isTop1 && !isTop2) {
    return `M ${x1} ${y1} L ${x1} ${yDuctBottom} L ${x2} ${yDuctBottom} L ${x2} ${y2}`;
  }

  // Case C: One top, one bottom terminal (cross-canaleta via vertical duct)
  const avgX = (x1 + x2) / 2;
  let xChannel = 20;
  if (avgX > 800) xChannel = 975;
  else if (avgX > 600) xChannel = 635;
  else if (avgX > 380) xChannel = 415;
  else if (avgX > 200) xChannel = 265;

  const xChanOffset = xChannel + offset;

  if (!isTop1) {
    // p1 is bottom, p2 is top
    return `M ${x1} ${y1} L ${x1} ${yDuctBottom} L ${xChanOffset} ${yDuctBottom} L ${xChanOffset} ${yDuctTop} L ${x2} ${yDuctTop} L ${x2} ${y2}`;
  } else {
    // p1 is top, p2 is bottom
    return `M ${x1} ${y1} L ${x1} ${yDuctTop} L ${xChanOffset} ${yDuctTop} L ${xChanOffset} ${yDuctBottom} L ${x2} ${yDuctBottom} L ${x2} ${y2}`;
  }
}

interface PhysicalBoardSimulationTabProps {
  rooms: RoomData[];
  highAppliances: HighAppliance[];
  isThreePhase: boolean;
  customProtectionSpecs?: CustomProtectionSpecs;
  onExportWiresToBudget?: (items: BudgetItem[]) => void;
}

export interface BoardAccessoryItem {
  id: string;
  name: string;
  category: 'barras' | 'peines' | 'canalizacion';
  type: string;
  dinModules: number;
  iconName: string;
  colorClass: string;
  description: string;
}

export interface PlacedBoardAccessory {
  instanceId: string;
  itemId: string;
  name: string;
  category: 'barras' | 'peines' | 'canalizacion';
  type: string;
  dinModules: number;
  dropZone: string;
  colorClass: string;
}

const BOARD_ACCESSORY_PALETTE: BoardAccessoryItem[] = [
  {
    id: 'bar_n_6p',
    name: 'Barra Neutro Bipolar (6 Pernos)',
    category: 'barras',
    type: 'busbar_n',
    dinModules: 2,
    iconName: 'Zap',
    colorClass: 'bg-sky-950 border-sky-500 text-sky-300',
    description: 'Barra distribuidora de neutro aislada 100A azul con soporte DIN',
  },
  {
    id: 'bar_pe_8p',
    name: 'Barra Tierra PE (8 Pernos)',
    category: 'barras',
    type: 'busbar_pe',
    dinModules: 2,
    iconName: 'ShieldCheck',
    colorClass: 'bg-emerald-950 border-emerald-500 text-emerald-300',
    description: 'Barra equipotencial de tierra verde para conexión PE a malla',
  },
  {
    id: 'bar_4p_125a',
    name: 'Barra Repartidora Tetrapolar 4P (125A)',
    category: 'barras',
    type: 'busbar_4p',
    dinModules: 4,
    iconName: 'Layers',
    colorClass: 'bg-indigo-950 border-indigo-500 text-indigo-300',
    description: 'Distribuidor tetrapolar para tableros trifásicos de 36 a 72M',
  },
  {
    id: 'peine_1p_12m',
    name: 'Peine de Cobre Monofásico L (12M)',
    category: 'peines',
    type: 'comb_1p',
    dinModules: 1,
    iconName: 'GitCommit',
    colorClass: 'bg-amber-950 border-amber-500 text-amber-300',
    description: 'Peine rígido aislado 63A tipo horquilla para unión de automáticos',
  },
  {
    id: 'peine_3p_18m',
    name: 'Peine Cobre Trifásico L1-L2-L3 (18M)',
    category: 'peines',
    type: 'comb_3p',
    dinModules: 2,
    iconName: 'Sliders',
    colorClass: 'bg-orange-950 border-orange-500 text-orange-300',
    description: 'Peine tripolar aislado para distribución equilibrada en 380V',
  },
  {
    id: 'canaleta_40x40',
    name: 'Canaleta Ranurada PVC (40x40mm)',
    category: 'canalizacion',
    type: 'duct_ranurado',
    dinModules: 0,
    iconName: 'Layers',
    colorClass: 'bg-slate-900 border-slate-700 text-slate-300',
    description: 'Canaleta de cableado interno ranurada para peinado de conductores',
  },
  {
    id: 'prensa_ip68_m25',
    name: 'Prensaestopas IP68 M25 (Acometida)',
    category: 'canalizacion',
    type: 'gland_m25',
    dinModules: 0,
    iconName: 'Wrench',
    colorClass: 'bg-fuchsia-950 border-fuchsia-500 text-fuchsia-300',
    description: 'Prensaestopas estanco IP68 para sellado de entrada de cables',
  },
  {
    id: 'conduit_pvc_20mm',
    name: 'Tubo / Curva Conduit PVC (20mm)',
    category: 'canalizacion',
    type: 'conduit_pvc',
    dinModules: 0,
    iconName: 'ArrowRight',
    colorClass: 'bg-teal-950 border-teal-500 text-teal-300',
    description: 'Accesoros de canalización e ingreso de tuberías rígidas',
  },
  {
    id: 'tapa_ciega_din',
    name: 'Tapa Ciega DIN (Reserva 1M)',
    category: 'canalizacion',
    type: 'blank_cover',
    dinModules: 1,
    iconName: 'XCircle',
    colorClass: 'bg-slate-800 border-slate-600 text-slate-400',
    description: 'Cubierta aislante para obturación de calados libres en frontal',
  },
];

export const PhysicalBoardSimulationTab: React.FC<PhysicalBoardSimulationTabProps> = ({
  rooms,
  highAppliances,
  isThreePhase,
  customProtectionSpecs,
  onExportWiresToBudget = () => {},
}) => {
  const [activeSubView, setActiveSubView] = useState<'cabinet' | 'wire_calc' | 'jumper_map' | 'beginner_guide'>('cabinet');
  const [doorOpen, setDoorOpen] = useState(true);
  const [igaState, setIgaState] = useState(true); // true = ON
  const [rcdStates, setRcdStates] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true, 4: true });
  const [breakerStates, setBreakerStates] = useState<Record<string, boolean>>({});

  // Board Capacity (12, 18, 24, 36, 48, 54, 72 DIN spaces)
  const [boardCapacity, setBoardCapacity] = useState<12 | 18 | 24 | 36 | 48 | 54 | 72>(36);

  const modulesPerRow = (boardCapacity === 18 || boardCapacity === 36 || boardCapacity === 54 || boardCapacity === 72) ? 18 : 12;
  const numRails = Math.max(1, Math.round(boardCapacity / modulesPerRow));

  // Drag & Drop Accessories State
  const [placedAccessories, setPlacedAccessories] = useState<PlacedBoardAccessory[]>([
    {
      instanceId: 'p1',
      itemId: 'bar_n_6p',
      name: 'Barra Neutro Bipolar (6 Pernos)',
      category: 'barras',
      type: 'busbar_n',
      dinModules: 2,
      dropZone: 'top_busbars',
      colorClass: 'bg-sky-950 border-sky-500 text-sky-300',
    },
    {
      instanceId: 'p2',
      itemId: 'bar_pe_8p',
      name: 'Barra Tierra PE (8 Pernos)',
      category: 'barras',
      type: 'busbar_pe',
      dinModules: 2,
      dropZone: 'top_busbars',
      colorClass: 'bg-emerald-950 border-emerald-500 text-emerald-300',
    },
    {
      instanceId: 'p3',
      itemId: 'peine_1p_12m',
      name: 'Peine de Cobre Monofásico L (12M)',
      category: 'peines',
      type: 'comb_1p',
      dinModules: 1,
      dropZone: 'rail_0',
      colorClass: 'bg-amber-950 border-amber-500 text-amber-300',
    },
    {
      instanceId: 'p4',
      itemId: 'canaleta_40x40',
      name: 'Canaleta Ranurada PVC (40x40mm)',
      category: 'canalizacion',
      type: 'duct_ranurado',
      dinModules: 0,
      dropZone: 'bottom_canaleta',
      colorClass: 'bg-slate-900 border-slate-700 text-slate-300',
    },
    {
      instanceId: 'p5',
      itemId: 'prensa_ip68_m25',
      name: 'Prensaestopas IP68 M25 (Acometida)',
      category: 'canalizacion',
      type: 'gland_m25',
      dinModules: 0,
      dropZone: 'bottom_canaleta',
      colorClass: 'bg-fuchsia-950 border-fuchsia-500 text-fuchsia-300',
    },
  ]);

  const [draggedItem, setDraggedItem] = useState<BoardAccessoryItem | PlacedBoardAccessory | null>(null);
  const [dragOverZone, setDragOverZone] = useState<string | null>(null);
  const [selectedPaletteCategory, setSelectedPaletteCategory] = useState<'all' | 'barras' | 'peines' | 'canalizacion'>('all');

  const handleDragStartPalette = (e: React.DragEvent, item: BoardAccessoryItem) => {
    setDraggedItem(item);
    e.dataTransfer.setData('text/plain', item.id);
  };

  const handleDragStartPlaced = (e: React.DragEvent, placed: PlacedBoardAccessory) => {
    setDraggedItem(placed);
    e.dataTransfer.setData('text/plain', placed.instanceId);
  };

  const handleDropInZone = (zoneId: PlacedBoardAccessory['dropZone']) => {
    if (!draggedItem) return;

    if ('instanceId' in draggedItem) {
      setPlacedAccessories((prev) =>
        prev.map((acc) => (acc.instanceId === draggedItem.instanceId ? { ...acc, dropZone: zoneId } : acc))
      );
    } else {
      const newPlaced: PlacedBoardAccessory = {
        instanceId: 'acc_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 5),
        itemId: draggedItem.id,
        name: draggedItem.name,
        category: draggedItem.category,
        type: draggedItem.type,
        dinModules: draggedItem.dinModules,
        dropZone: zoneId,
        colorClass: draggedItem.colorClass,
      };
      setPlacedAccessories((prev) => [...prev, newPlaced]);
    }

    setDraggedItem(null);
    setDragOverZone(null);
  };

  const handleQuickAddAccessory = (item: BoardAccessoryItem, targetZone: PlacedBoardAccessory['dropZone'] = 'rail_0') => {
    const newPlaced: PlacedBoardAccessory = {
      instanceId: 'acc_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 5),
      itemId: item.id,
      name: item.name,
      category: item.category,
      type: item.type,
      dinModules: item.dinModules,
      dropZone: targetZone,
      colorClass: item.colorClass,
    };
    setPlacedAccessories((prev) => [...prev, newPlaced]);
  };

  const handleRemoveAccessory = (instanceId: string) => {
    setPlacedAccessories((prev) => prev.filter((acc) => acc.instanceId !== instanceId));
  };

  const [wireFilter, setWireFilter] = useState<'all' | 'phase' | 'neutral' | 'earth' | 'busbar'>('all');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  // Guided Mode Wizard state
  const [isGuidedMode, setIsGuidedMode] = useState<boolean>(false);
  const [guidedStepIndex, setGuidedStepIndex] = useState<number>(0);
  const [guidedFeedbackMsg, setGuidedFeedbackMsg] = useState<string | null>(null);
  const [showDuctCovers, setShowDuctCovers] = useState<boolean>(false);

  // Interactive 2D Wiring State
  const [selectedWireColor, setSelectedWireColor] = useState<'phase' | 'neutral' | 'earth' | 'busbar'>('phase');
  const [wireStartTerminal, setWireStartTerminal] = useState<{ id: string; name: string } | null>(null);
  const [customWires, setCustomWires] = useState<
    Array<{ id: string; fromId: string; fromName: string; toId: string; toName: string; color: 'phase' | 'neutral' | 'earth' | 'busbar' }>
  >(() => [
    { id: 'w1', fromId: 'medidor_l', fromName: 'Medidor Entrada Fase L1', toId: 'iga_in_l', toName: 'IGA Entrada 1 (Fase)', color: 'phase' },
    { id: 'w2', fromId: 'medidor_n', fromName: 'Medidor Entrada Neutro N', toId: 'iga_in_n', toName: 'IGA Entrada N (Neutro)', color: 'neutral' },
    { id: 'w3', fromId: 'iga_out_l', fromName: 'IGA Salida 2 (Fase)', toId: 'dps_in_l', toName: 'DPS Entrada L', color: 'phase' },
    { id: 'w4', fromId: 'iga_out_n', fromName: 'IGA Salida N (Neutro)', toId: 'dps_in_n', toName: 'DPS Entrada N', color: 'neutral' },
    { id: 'w5', fromId: 'dps_out_pe', fromName: 'DPS Salida PE', toId: 'bar_earth', toName: 'Barra Tierra PE', color: 'earth' },
    { id: 'w6', fromId: 'iga_out_l', fromName: 'IGA Salida 2 (Fase)', toId: 'rcd1_in_l', toName: 'Diferencial #1 Entrada L', color: 'phase' },
    { id: 'w7', fromId: 'iga_out_n', fromName: 'IGA Salida N (Neutro)', toId: 'rcd1_in_n', toName: 'Diferencial #1 Entrada N', color: 'neutral' },
    { id: 'w8', fromId: 'rcd1_out_l', fromName: 'Diferencial #1 Salida L', toId: 'c1_in_l', toName: 'C1 Entrada Superior', color: 'phase' },
    { id: 'w9', fromId: 'rcd1_out_n', fromName: 'Diferencial #1 Salida N', toId: 'bar_neutral', toName: 'Barra Neutro N', color: 'neutral' },
    { id: 'w10', fromId: 'c1_in_l', fromName: 'C1 Entrada Superior', toId: 'c2_in_l', toName: 'C2 Entrada Superior', color: 'busbar' },
  ]);

  const isGuidedStepCompleted = (stepIdx: number) => {
    const step = GUIDED_WIZARD_STEPS[stepIdx];
    if (!step) return false;
    return step.wiresToConnect.every((wReq) =>
      customWires.some(
        (w) =>
          (w.fromId === wReq.fromId && w.toId === wReq.toId) ||
          (w.fromId === wReq.toId && w.toId === wReq.fromId)
      )
    );
  };

  const handleConnectCurrentGuidedStep = () => {
    const step = GUIDED_WIZARD_STEPS[guidedStepIndex];
    if (!step) return;

    setCustomWires((prev) => {
      const existing = [...prev];
      step.wiresToConnect.forEach((reqWire) => {
        const alreadyConnected = existing.some(
          (w) =>
            (w.fromId === reqWire.fromId && w.toId === reqWire.toId) ||
            (w.fromId === reqWire.toId && w.toId === reqWire.fromId)
        );
        if (!alreadyConnected) {
          existing.push({
            id: 'gw_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 5),
            fromId: reqWire.fromId,
            fromName: reqWire.fromName,
            toId: reqWire.toId,
            toName: reqWire.toName,
            color: reqWire.color,
          });
        }
      });
      return existing;
    });

    setGuidedFeedbackMsg(`⚡ ¡${step.title} completado exitosamente!`);
    setTimeout(() => setGuidedFeedbackMsg(null), 3500);
  };

  const getTerminalBtnClass = (terminalId: string, defaultClass: string) => {
    if (wireStartTerminal?.id === terminalId) {
      return 'bg-fuchsia-600 text-white ring-4 ring-fuchsia-400 font-bold animate-pulse scale-105 shadow-lg shadow-fuchsia-600/50';
    }
    if (isGuidedMode) {
      const activeStep = GUIDED_WIZARD_STEPS[guidedStepIndex];
      if (activeStep?.highlightTerminals.includes(terminalId)) {
        return 'bg-amber-400 text-slate-950 font-black ring-4 ring-amber-300 animate-bounce scale-110 shadow-lg shadow-amber-400/60 border-2 border-white';
      }
    }
    return defaultClass;
  };

  const handleTerminalClick = (terminalId: string, terminalName: string) => {
    if (!wireStartTerminal) {
      setWireStartTerminal({ id: terminalId, name: terminalName });
    } else {
      if (wireStartTerminal.id === terminalId) {
        setWireStartTerminal(null);
        return;
      }
      const newWire = {
        id: 'w_' + Date.now().toString(36),
        fromId: wireStartTerminal.id,
        fromName: wireStartTerminal.name,
        toId: terminalId,
        toName: terminalName,
        color: selectedWireColor,
      };
      setCustomWires((prev) => [...prev, newWire]);
      setWireStartTerminal(null);

      if (isGuidedMode) {
        const currentStep = GUIDED_WIZARD_STEPS[guidedStepIndex];
        const isValidForStep =
          currentStep.highlightTerminals.includes(terminalId) &&
          currentStep.highlightTerminals.includes(wireStartTerminal.id);
        if (isValidForStep) {
          setGuidedFeedbackMsg(`✨ ¡Conexión validada para el Paso ${guidedStepIndex + 1}!`);
          setTimeout(() => setGuidedFeedbackMsg(null), 3500);
        }
      }
    }
  };

  const handleRemoveWire = (wireId: string) => {
    setCustomWires((prev) => prev.filter((w) => w.id !== wireId));
  };

  const handleAutoConnectSec = () => {
    const secWires: Array<{ id: string; fromId: string; fromName: string; toId: string; toName: string; color: 'phase' | 'neutral' | 'earth' | 'busbar' }> = [
      { id: 'w1', fromId: 'medidor_l', fromName: 'Empalme Entrada L1', toId: 'iga_in_l', toName: 'IGA Entrada 1 (Fase)', color: 'phase' },
      { id: 'w2', fromId: 'medidor_n', fromName: 'Empalme Entrada N', toId: 'iga_in_n', toName: 'IGA Entrada N (Neutro)', color: 'neutral' },
      { id: 'w3', fromId: 'iga_out_l', fromName: 'IGA Salida 2 (Fase)', toId: 'dps_in_l', toName: 'DPS Entrada L', color: 'phase' },
      { id: 'w4', fromId: 'iga_out_n', fromName: 'IGA Salida N (Neutro)', toId: 'dps_in_n', toName: 'DPS Entrada N', color: 'neutral' },
      { id: 'w5', fromId: 'dps_out_pe', fromName: 'DPS Borna PE', toId: 'bar_earth', toName: 'Barra Tierra General PE', color: 'earth' },
      { id: 'w6', fromId: 'iga_out_l', fromName: 'IGA Salida 2 (Fase)', toId: 'rcd1_in_l', toName: 'RCD #1 Entrada L', color: 'phase' },
      { id: 'w7', fromId: 'iga_out_n', fromName: 'IGA Salida N (Neutro)', toId: 'rcd1_in_n', toName: 'RCD #1 Entrada N', color: 'neutral' },
      { id: 'w8', fromId: 'rcd1_out_l', fromName: 'RCD #1 Salida L', toId: 'c1_in_l', toName: 'Automático C1 Entrada', color: 'phase' },
      { id: 'w9', fromId: 'rcd1_out_n', fromName: 'RCD #1 Salida N', toId: 'bar_neutral', toName: 'Barra Neutro Dedicada', color: 'neutral' },
    ];

    // Connect busbar across circuits
    for (let i = 0; i < circuits.length - 1; i++) {
      secWires.push({
        id: `w_bus_${i}`,
        fromId: `${circuits[i].code.toLowerCase()}_in_l`,
        fromName: `${circuits[i].code} Entrada`,
        toId: `${circuits[i + 1].code.toLowerCase()}_in_l`,
        toName: `${circuits[i + 1].code} Entrada`,
        color: 'busbar' as const,
      });
    }

    setCustomWires(secWires);
  };

  // Calculate totals and circuits
  const totalLights = rooms.reduce((sum, r) => sum + r.lightPoints, 0);
  const totalSockets = rooms.reduce((sum, r) => sum + r.socketPoints, 0);
  const roomDevWatts = rooms.reduce((sum, r) => sum + r.devices.reduce((d, x) => d + x.powerWatts * x.quantity, 0), 0);
  const totalPowerW = totalLights * 100 + totalSockets * 150 + roomDevWatts + highAppliances.reduce((sum, h) => sum + h.powerWatts, 0);

  const circuits: {
    code: string;
    name: string;
    rating: string;
    amps: number;
    rcdGroup: number;
  }[] = [];

  let lightCount = Math.ceil(totalLights / 12) || (totalLights > 0 ? 1 : 0);
  let socketCount = Math.ceil(totalSockets / 10) || (totalSockets > 0 ? 1 : 0);

  let cIdx = 1;
  for (let i = 0; i < lightCount; i++) {
    circuits.push({
      code: `C${cIdx}`,
      name: `Alumbrado G. ${i + 1}`,
      rating: '1x10A',
      amps: 10,
      rcdGroup: Math.ceil(cIdx / 3),
    });
    cIdx++;
  }

  for (let i = 0; i < socketCount; i++) {
    circuits.push({
      code: `C${cIdx}`,
      name: `Enchufes G. ${i + 1}`,
      rating: '1x16A',
      amps: 16,
      rcdGroup: Math.ceil(cIdx / 3),
    });
    cIdx++;
  }

  highAppliances.forEach((app) => {
    let r = '1x16A';
    let a = 16;
    if (app.powerWatts > 5000) {
      r = '1x32A';
      a = 32;
    } else if (app.powerWatts > 3000) {
      r = '1x20A';
      a = 20;
    }
    circuits.push({
      code: `C${cIdx}`,
      name: app.name,
      rating: r,
      amps: a,
      rcdGroup: Math.ceil(cIdx / 3),
    });
    cIdx++;
  });

  if (circuits.length === 0) {
    circuits.push({
      code: 'C1',
      name: 'Circuito General',
      rating: '1x16A',
      amps: 16,
      rcdGroup: 1,
    });
  }

  // Override circuit ratings with custom protection specs if set by user in Single Line Diagram
  const activeCircuits = circuits.map((c) => {
    const cbSpec = customProtectionSpecs?.circuitBreakers?.[c.code];
    if (cbSpec) {
      return {
        ...c,
        name: cbSpec.customName || c.name,
        rating: `1x${cbSpec.amps}A`,
        amps: cbSpec.amps,
        curve: cbSpec.curve,
      };
    }
    return c;
  });

  const rcdCount = Math.max(1, Math.ceil(activeCircuits.length / 3));

  // Compute customized IGA & DPS values
  const igaPoles = customProtectionSpecs?.iga?.poles || (isThreePhase ? '3x' : '1x');
  const igaAmps = customProtectionSpecs?.iga?.amps || 25;
  const igaCurve = customProtectionSpecs?.iga?.curve || 'Curva C';
  const igaBreak = customProtectionSpecs?.iga?.breakingCapacity || '6kA';

  const dpsVolts = customProtectionSpecs?.dps?.voltage || (isThreePhase ? '400V' : '275V');
  const dpsKA = customProtectionSpecs?.dps?.dischargeCurrent || '20kA';

  // Toggle individual breaker
  const toggleBreaker = (code: string) => {
    setBreakerStates((prev) => ({
      ...prev,
      [code]: prev[code] !== undefined ? !prev[code] : false,
    }));
  };

  // Toggle RCD
  const toggleRcd = (groupNum: number) => {
    setRcdStates((prev) => ({
      ...prev,
      [groupNum]: !prev[groupNum],
    }));
  };

  // Test RCD Trip Button simulation
  const handleTestRcdButton = (groupNum: number) => {
    setRcdStates((prev) => ({ ...prev, [groupNum]: false }));
  };

  // Reset all breakers to ON
  const handleResetAll = () => {
    setIgaState(true);
    setRcdStates({ 1: true, 2: true, 3: true, 4: true });
    setBreakerStates({});
  };

  // Determine if a circuit is currently powered
  const isCircuitPowered = (code: string, rcdGroup: number) => {
    if (!igaState) return false;
    if (rcdStates[rcdGroup] === false) return false;
    if (breakerStates[code] === false) return false;
    return true;
  };

  // Step-by-step Jumper Guide Data
  const jumperSteps = [
    {
      title: 'Paso 1: Entrada de Alimentación desde el Medidor (Acometida)',
      wireType: 'L / N / PE Principales (Cable 6mm² - 10mm² EVA / NYA)',
      description:
        'Llega el cable de Fase (Rojo/Marrón) y Neutro (Azul) desde el empalme exterior directamente a las bornas superiores de Entrada (1 y N) del Interruptor General Automático (IGA).',
      tip: 'Verifica apriete firme a 2.5 Nm. NUNCA cruces la Fase con el Neutro en el IGA.',
      color: 'phase',
    },
    {
      title: 'Paso 2: Puenteado al Protector de Sobretensiones (DPS)',
      wireType: 'Puente Fase + Neutro (6mm²) + Salida Tierra PE (6mm²)',
      description:
        'Desde la salida inferior del IGA, saca un puente directo a la entrada L y N del DPS. La borna de tierra del DPS se conecta directamente a la Barra de Tierra PE con el tramo de cable más corto posible (<0.5m).',
      tip: 'Si el DPS salta o cambia a indicador rojo, debe reemplazarse el cartucho inmediatamente.',
      color: 'earth',
    },
    {
      title: 'Paso 3: Puenteado desde IGA hacia la Entrada del Protector Diferencial (RCD)',
      wireType: 'Puente Fase + Neutro (6mm² EVA)',
      description:
        'Conecta las bornas inferiores de salida del IGA hacia las bornas superiores (L y N) del primer Protector Diferencial de 30mA.',
      tip: 'Usa terminales puntera (Ferrules) aisladas en las puntas para evitar hilos sueltos.',
      color: 'phase',
    },
    {
      title: 'Paso 4: Salida de Fase del Diferencial y Peine de Distribución (Comb Busbar)',
      wireType: 'Peine de Cobre Aislado (Horquilla / Pin) + Cable 4mm²',
      description:
        'Lleva la Fase de salida del Diferencial a la primera borna superior del disyuntor C1. Coloca el Peine de Distribución de Cobre uniendo las bornas superiores de C1, C2, C3 y C4.',
      tip: '¡CRUCIAL! NUNCA hagas guirnaldas con trozos de cable pelado trenzado. El peine evita puntos calientes e incendios.',
      color: 'busbar',
    },
    {
      title: 'Paso 5: Salida de Neutro del Diferencial a la Barra de Neutros Dedicada',
      wireType: 'Cable Azul 6mm² hacia Barra Terminal N',
      description:
        'Conecta la salida de Neutro (N) del Diferencial directamente a su propia Barra de Neutros aislada en el gabinete. Cada grupo de circuitos conectados a un RCD compartirá esta barra.',
      tip: '¡ERROR TÍPICO DE PRINCIPIANTE! Jamás unifiques la barra de neutro de dos diferenciales distintos. Provocará que salten los dos diferenciales en falso.',
      color: 'neutral',
    },
    {
      title: 'Paso 6: Conexión de Circuitos Finales hacia las Cañerías',
      wireType: 'Fase (1.5 - 2.5mm²), Neutro (1.5 - 2.5mm²), Tierra PE (1.5 - 2.5mm²)',
      description:
        'Cada circuito sale con su Fase desde la borna inferior del automático (C1, C2...), su Neutro retoma desde la Barra de Neutros del RCD y su Tierra desde la Barra de Tierra General.',
      tip: 'C1/Alumbrado 10A = Cable 1.5mm². C2/Enchufes 16A = Cable 2.5mm².',
      color: 'all',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Controls & Navigation Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-fuchsia-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Zap className="w-4 h-4" />
            <span>Simulación Visual Física 2D • Tablero DIN Instalado</span>
          </div>
          <h2 className="text-xl font-bold text-white">Visualización & Guía de Puenteado de Tablero (TDA)</h2>
          <p className="text-xs text-slate-400 mt-1">
            Conoce la disposición física, opera las protecciones en tiempo real y aprende cómo puentear paso a paso sin cometer errores de principiante.
          </p>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 shrink-0">
          <button
            onClick={() => setActiveSubView('cabinet')}
            className={`flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-lg transition-all ${
              activeSubView === 'cabinet'
                ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Gabinete 2D</span>
          </button>

          <button
            onClick={() => setActiveSubView('wire_calc')}
            className={`flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-lg transition-all ${
              activeSubView === 'wire_calc'
                ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Calculator className="w-4 h-4 text-fuchsia-400" />
            <span>Cálculo Cables & ΔV</span>
          </button>

          <button
            onClick={() => setActiveSubView('jumper_map')}
            className={`flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-lg transition-all ${
              activeSubView === 'jumper_map'
                ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <GitCommit className="w-4 h-4 text-emerald-400" />
            <span>Mapa de Puenteado</span>
          </button>

          <button
            onClick={() => setActiveSubView('beginner_guide')}
            className={`flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-lg transition-all ${
              activeSubView === 'beginner_guide'
                ? 'bg-gradient-to-r from-fuchsia-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4 text-amber-400" />
            <span>Guía Principiantes</span>
          </button>
        </div>
      </div>

      {/* VIEW: WIRE & CONDUCTOR CALCULATION MODULE */}
      {activeSubView === 'wire_calc' && (
        <WireCalculationModule
          rooms={rooms}
          highAppliances={highAppliances}
          onExportWiresToBudget={onExportWiresToBudget}
        />
      )}

      {/* VIEW 1: REALISTIC PHYSICAL CABINET 2D */}
      {activeSubView === 'cabinet' && (
        <div className="bg-slate-950 border-4 border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative max-w-6xl mx-auto overflow-hidden">
          {/* Top Controls Bar above Enclosure */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b-2 border-slate-800 pb-4 mb-6 gap-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-slate-700 border border-slate-600 shadow-inner"></div>
                <div className="text-xs font-bold text-slate-300">GABINETE / TABLERO DE DISTRIBUCIÓN (TDA) DIN {boardCapacity} MÓDULOS</div>
              </div>
              <p className="text-[11px] text-fuchsia-300 mt-1">
                Capacidad seleccionada: <strong>{boardCapacity} Espacios DIN</strong>. Arrastra desde la biblioteca lateral a las casillas libres [1M LIBRE] o a las zonas de barras.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setShowDuctCovers(!showDuctCovers)}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  showDuctCovers
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow ring-2 ring-indigo-400/50'
                    : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}
                title="Alternar vista de tapas de canaleta ranurada"
              >
                <Layers className="w-3.5 h-3.5 text-indigo-300" />
                <span>{showDuctCovers ? 'Canaleta: Con Tapa' : 'Canaleta: Abierta (Ver Cables)'}</span>
              </button>

              <button
                onClick={() => {
                  setIsGuidedMode(!isGuidedMode);
                  if (!isGuidedMode) setGuidedStepIndex(0);
                }}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  isGuidedMode
                    ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-lg shadow-amber-500/30 ring-2 ring-amber-300 animate-pulse'
                    : 'bg-slate-900 border-amber-500/50 text-amber-400 hover:bg-slate-800'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{isGuidedMode ? 'Modo Guiado Activo' : 'Modo Guiado Paso a Paso'}</span>
              </button>

              <button
                onClick={handleAutoConnectSec}
                className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow transition-all active:scale-95"
                title="Poner conexiones automáticas según Norma SEC RIC N°02"
              >
                <Zap className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                <span>Auto-Cablear SEC</span>
              </button>

              <button
                onClick={() => setCustomWires([])}
                className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium px-2.5 py-1.5 rounded-xl transition-all"
              >
                <XCircle className="w-3.5 h-3.5 text-rose-400" />
                <span>Limpiar Cables</span>
              </button>

              <button
                onClick={() => setDoorOpen(!doorOpen)}
                className="flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all"
              >
                {doorOpen ? <EyeOff className="w-3.5 h-3.5 text-fuchsia-400" /> : <Eye className="w-3.5 h-3.5 text-emerald-400" />}
                <span>{doorOpen ? 'Cerrar Cubierta' : 'Abrir Cubierta'}</span>
              </button>

              <button
                onClick={handleResetAll}
                className="flex items-center gap-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow transition-all"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restablecer</span>
              </button>
            </div>
          </div>

          {/* BOARD SIZE SELECTOR & SEC RIC N°02 OCCUPANCY GAUGE */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-6 space-y-4 shadow-lg">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-bold text-fuchsia-400 uppercase tracking-wider flex items-center gap-2">
                  <Maximize2 className="w-4 h-4" />
                  <span>Dimensionamiento del Gabinete / Tablero DIN (12 a 72 Módulos)</span>
                </div>
                <h3 className="text-sm font-extrabold text-white mt-0.5">
                  Selección de Espacio del Gabinete y Reserva de Expansión (Norma SEC RIC N°02)
                </h3>
              </div>

              {/* Module Spaces Selector Buttons */}
              <div className="flex flex-wrap items-center gap-1.5">
                {([12, 18, 24, 36, 48, 54, 72] as const).map((cap) => (
                  <button
                    key={cap}
                    onClick={() => setBoardCapacity(cap)}
                    className={`text-xs font-extrabold px-3 py-1.5 rounded-xl transition-all border ${
                      boardCapacity === cap
                        ? 'bg-fuchsia-600 border-fuchsia-400 text-white shadow-lg shadow-fuchsia-600/30 scale-105'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                    }`}
                  >
                    {cap}M
                  </button>
                ))}
              </div>
            </div>

            {/* Occupancy Meter Bar & Compliance Info */}
            {(() => {
              const igaModules = isThreePhase ? 4 : 2;
              const dpsModules = isThreePhase ? 4 : 2;
              const rcdModules = rcdCount * 2;
              const mcbModules = activeCircuits.length;
              const railAccessoriesModules = placedAccessories.reduce((sum, acc) => sum + (acc.dinModules || 0), 0);

              const usedDinModules = igaModules + dpsModules + rcdModules + mcbModules + railAccessoriesModules;
              const reserveDinModules = boardCapacity - usedDinModules;
              const reservePercentage = Math.round((reserveDinModules / boardCapacity) * 100);
              const isSecReserveCompliant = reservePercentage >= 25;

              return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                  <div className="md:col-span-2 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-300">
                        Ocupación Ocupada: <strong className="text-white">{usedDinModules} / {boardCapacity} Módulos DIN</strong>
                      </span>
                      <span className={usedDinModules > boardCapacity ? 'text-rose-400 font-extrabold' : 'text-emerald-400'}>
                        Reserva Libre: {reserveDinModules} M ({reservePercentage}%)
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-3.5 bg-slate-950 rounded-full border border-slate-800 overflow-hidden flex p-0.5">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          usedDinModules > boardCapacity
                            ? 'bg-rose-500 animate-pulse'
                            : reservePercentage >= 25
                            ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                            : 'bg-gradient-to-r from-amber-500 to-orange-500'
                        }`}
                        style={{ width: `${Math.min(100, Math.round((usedDinModules / boardCapacity) * 100))}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* SEC Compliance Badge */}
                  <div className="flex items-center justify-end">
                    {usedDinModules > boardCapacity ? (
                      <div className="flex items-center gap-2 bg-rose-950/80 border border-rose-500/60 text-rose-300 text-[11px] font-bold px-3 py-2 rounded-xl shadow">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>Capacidad Excedida (+{usedDinModules - boardCapacity}M)</span>
                      </div>
                    ) : isSecReserveCompliant ? (
                      <div className="flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/60 text-emerald-300 text-[11px] font-bold px-3 py-2 rounded-xl shadow">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>✓ Cumple SEC RIC N°02 (Reserva ≥ 25%)</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 bg-amber-950/80 border border-amber-500/60 text-amber-300 text-[11px] font-bold px-3 py-2 rounded-xl shadow">
                        <Info className="w-4 h-4 text-amber-400 shrink-0" />
                        <span>⚠ Reserva &lt; 25% Exigida por SEC</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>

          {/* MAIN SIMULATION GRID: SIDEBAR LIBRARY + BOARD CANVAS */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* LEFT COLUMN: BIBLIOTECA LATERAL DE ACCESORIOS Y COMPONENTES */}
            <div className="lg:col-span-1 space-y-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-lg sticky top-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-white">
                    <Layers className="w-4 h-4 text-fuchsia-400" />
                    <span>Biblioteca Lateral</span>
                  </div>
                  <span className="text-[10px] bg-fuchsia-950 text-fuchsia-300 font-mono font-bold px-2 py-0.5 rounded-full border border-fuchsia-500/30">
                    Arrastra o Clic
                  </span>
                </div>

                {/* Category Filter Tabs */}
                <div className="grid grid-cols-2 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[10px] font-bold">
                  {(['all', 'barras', 'peines', 'canalizacion'] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedPaletteCategory(cat)}
                      className={`px-2 py-1.5 rounded-lg transition-all text-center ${
                        selectedPaletteCategory === cat
                          ? 'bg-fuchsia-600 text-white shadow font-extrabold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {cat === 'all' ? 'Todos' : cat === 'barras' ? 'Barras' : cat === 'peines' ? 'Peines' : 'Canaletas'}
                    </button>
                  ))}
                </div>

                {/* Draggable Accessories List */}
                <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1 custom-scrollbar">
                  {BOARD_ACCESSORY_PALETTE.filter(
                    (item) => selectedPaletteCategory === 'all' || item.category === selectedPaletteCategory
                  ).map((item) => (
                    <div
                      key={item.id}
                      draggable
                      onDragStart={(e) => handleDragStartPalette(e, item)}
                      className={`p-3 rounded-xl border text-left cursor-grab active:cursor-grabbing hover:scale-[1.02] transition-all flex flex-col justify-between space-y-2 group shadow ${item.colorClass}`}
                      title={item.description}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[8px] font-mono font-bold uppercase tracking-wider opacity-80 block">
                            {item.category.toUpperCase()}
                          </span>
                          <div className="text-xs font-bold leading-tight">{item.name}</div>
                        </div>
                        <GripVertical className="w-4 h-4 opacity-60 group-hover:opacity-100 shrink-0 mt-0.5" />
                      </div>

                      <p className="text-[9px] opacity-80 leading-snug line-clamp-2">{item.description}</p>

                      <div className="flex items-center justify-between text-[9px] pt-1.5 border-t border-white/10">
                        <span className="font-mono bg-black/30 px-1.5 py-0.5 rounded font-bold">
                          {item.dinModules > 0 ? `${item.dinModules}M DIN` : 'Canalización'}
                        </span>
                        <button
                          onClick={() =>
                            handleQuickAddAccessory(
                              item,
                              item.category === 'barras' ? 'top_busbars' : item.category === 'peines' ? 'rail_0' : 'bottom_canaleta'
                            )
                          }
                          className="bg-white/15 hover:bg-white/30 text-white px-2 py-1 rounded-lg font-extrabold transition-all text-[9px] flex items-center gap-1 shadow-sm"
                        >
                          <span>➕ Ubicar</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Instructions Box */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-[10px] text-slate-400 space-y-1">
                  <div className="font-bold text-slate-200 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-amber-400" />
                    <span>Instrucciones</span>
                  </div>
                  <p className="text-[9.5px] leading-relaxed">
                    Arrastra cualquier elemento a las casillas <strong className="text-fuchsia-300">[1M LIBRE]</strong> de los rieles DIN o a las zonas superior/inferior.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: GABINETE Y CUADRÍCULA INTERACTIVA DIN (12-72 MÓDULOS) */}
            <div className="lg:col-span-3 space-y-6">

          {/* GUIDED WIZARD MODE PANEL */}
          {isGuidedMode && (
            <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border-2 border-amber-500/80 rounded-2xl p-4 sm:p-5 mb-6 shadow-xl relative overflow-hidden">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-amber-500/30 pb-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-sm shadow-md">
                    {guidedStepIndex + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest bg-amber-950/80 border border-amber-500/40 px-2 py-0.5 rounded-full">
                        Paso {guidedStepIndex + 1} de {GUIDED_WIZARD_STEPS.length}
                      </span>
                      {isGuidedStepCompleted(guidedStepIndex) && (
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 border border-emerald-500/40 px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Paso Validado
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-bold text-white mt-0.5">
                      {GUIDED_WIZARD_STEPS[guidedStepIndex].title}
                    </h4>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setGuidedStepIndex((prev) => Math.max(0, prev - 1))}
                    disabled={guidedStepIndex === 0}
                    className="bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-300 text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-700 transition-all"
                  >
                    Anterior
                  </button>
                  <button
                    onClick={() => setGuidedStepIndex((prev) => Math.min(GUIDED_WIZARD_STEPS.length - 1, prev + 1))}
                    disabled={guidedStepIndex === GUIDED_WIZARD_STEPS.length - 1}
                    className="bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-xl shadow transition-all flex items-center gap-1"
                  >
                    <span>Siguiente</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleConnectCurrentGuidedStep}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl shadow transition-all flex items-center gap-1.5"
                    title="Conectar automáticamente este paso bajo normativa SEC"
                  >
                    <Zap className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                    <span>Realizar Conexión del Paso</span>
                  </button>
                  <button
                    onClick={() => setIsGuidedMode(false)}
                    className="bg-slate-900 text-slate-400 hover:text-white text-xs font-bold px-2.5 py-1.5 rounded-xl border border-slate-800"
                  >
                    Salir
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="md:col-span-2 bg-slate-950/80 p-3 rounded-xl border border-amber-500/20 text-slate-200 leading-relaxed">
                  <p className="font-semibold text-amber-200 mb-1">📋 Instrucciones de Conexión:</p>
                  <p>{GUIDED_WIZARD_STEPS[guidedStepIndex].instruction}</p>
                  <div className="mt-2 flex items-center gap-2 text-[11px] text-amber-400 font-mono">
                    <span>Bornas Destacadas en Destello:</span>
                    <span className="font-bold">{GUIDED_WIZARD_STEPS[guidedStepIndex].highlightTerminals.join('  <-->  ')}</span>
                  </div>
                </div>
                <div className="bg-amber-950/30 p-3 rounded-xl border border-amber-500/20 text-amber-300/90 leading-relaxed flex flex-col justify-between">
                  <div>
                    <p className="font-bold text-amber-400 flex items-center gap-1.5 mb-1">
                      <Info className="w-4 h-4 text-amber-400 shrink-0" /> Consejos del Instalador SEC:
                    </p>
                    <p className="text-[11px]">{GUIDED_WIZARD_STEPS[guidedStepIndex].tip}</p>
                  </div>
                </div>
              </div>

              {guidedFeedbackMsg && (
                <div className="mt-3 bg-emerald-950 border border-emerald-500 text-emerald-200 p-2.5 rounded-xl text-xs font-bold flex items-center gap-2 animate-pulse">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{guidedFeedbackMsg}</span>
                </div>
              )}
            </div>
          )}

          {/* Interactive Conductor Selector & Terminal Helper Bar */}
          <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
              <span>Selecciona Tipo / Color de Cable:</span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto">
              <button
                onClick={() => setSelectedWireColor('phase')}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  selectedWireColor === 'phase'
                    ? 'bg-rose-600 border-rose-400 text-white shadow-md shadow-rose-600/30 ring-2 ring-rose-400/50'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-rose-500 border border-rose-300"></span>
                <span>Fase L (Rojo)</span>
              </button>

              <button
                onClick={() => setSelectedWireColor('neutral')}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  selectedWireColor === 'neutral'
                    ? 'bg-sky-600 border-sky-400 text-white shadow-md shadow-sky-600/30 ring-2 ring-sky-400/50'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-sky-400 border border-sky-200"></span>
                <span>Neutro N (Azul)</span>
              </button>

              <button
                onClick={() => setSelectedWireColor('earth')}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  selectedWireColor === 'earth'
                    ? 'bg-emerald-600 border-emerald-400 text-white shadow-md shadow-emerald-600/30 ring-2 ring-emerald-400/50'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-emerald-400 border border-emerald-200"></span>
                <span>Tierra PE (Verde)</span>
              </button>

              <button
                onClick={() => setSelectedWireColor('busbar')}
                className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                  selectedWireColor === 'busbar'
                    ? 'bg-amber-600 border-amber-400 text-white shadow-md shadow-amber-600/30 ring-2 ring-amber-400/50'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-amber-400 border border-amber-200"></span>
                <span>Peine de Cobre</span>
              </button>
            </div>
          </div>

          {/* Active Terminal Selection Banner */}
          {wireStartTerminal && (
            <div className="bg-fuchsia-950/80 border-2 border-fuchsia-500 text-fuchsia-200 p-3 rounded-xl mb-6 flex items-center justify-between text-xs animate-pulse">
              <div className="flex items-center gap-2">
                <GitCommit className="w-4 h-4 text-fuchsia-400" />
                <span>
                  <strong>Origen Seleccionado:</strong> {wireStartTerminal.name} (
                  <span className="text-white font-mono">{wireStartTerminal.id}</span>). Ahora haz clic en la borna destino.
                </span>
              </div>
              <button
                onClick={() => setWireStartTerminal(null)}
                className="bg-fuchsia-800 hover:bg-fuchsia-700 text-white text-[10px] font-bold px-2 py-1 rounded"
              >
                Cancelar
              </button>
            </div>
          )}

          {/* Door Acrylic Glass Overlay */}
          {!doorOpen && (
            <div className="absolute inset-0 bg-slate-900/85 backdrop-blur-md z-30 flex flex-col items-center justify-center p-6 border-4 border-slate-800/90 rounded-2xl pointer-events-auto transition-all animate-fadeIn">
              <div className="w-16 h-16 rounded-2xl bg-fuchsia-600/20 border border-fuchsia-500/30 flex items-center justify-center mb-3">
                <ShieldAlert className="w-8 h-8 text-fuchsia-400" />
              </div>
              <h3 className="text-lg font-black text-white">TABLERO ELÉCTRICO DE DISTRIBUCIÓN (TDA)</h3>
              <p className="text-xs text-slate-400 mb-4 text-center max-w-md">
                Gabinete DIN IP40 / IP65 Protegido • Tensión de Operación 220V/380V • SEC Chile
              </p>
              <button
                onClick={() => setDoorOpen(true)}
                className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-lg shadow-fuchsia-600/30 transition-all flex items-center gap-2"
              >
                <Eye className="w-4 h-4" />
                <span>Abrir Cubierta para Operar Protecciones y Conectar</span>
              </button>
            </div>
          )}

          {/* Top Terminal Busbars & Interactive Drop Zone for Busbars */}
          <div className="space-y-3 mb-6">
            {/* DROP ZONE: TOP BUSBARS & ACCESORIES */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOverZone('top_busbars'); }}
              onDragLeave={() => setDragOverZone(null)}
              onDrop={() => handleDropInZone('top_busbars')}
              className={`p-2.5 rounded-2xl border-2 transition-all min-h-[55px] flex flex-wrap items-center gap-2 ${
                dragOverZone === 'top_busbars' ? 'border-fuchsia-400 bg-fuchsia-950/40 shadow-lg' : 'border-dashed border-slate-800 bg-slate-950/80'
              }`}
            >
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider w-full flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <GripVertical className="w-3.5 h-3.5 text-fuchsia-400" />
                  <span>Zona Superior del Gabinete: Barras Distribuidoras N y PE (Arrastra aquí)</span>
                </span>
                <span className="text-[8px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
                  {placedAccessories.filter((a) => a.dropZone === 'top_busbars').length} Elementos
                </span>
              </div>

              {placedAccessories.filter((acc) => acc.dropZone === 'top_busbars').map((acc) => (
                <div
                  key={acc.instanceId}
                  draggable
                  onDragStart={(e) => handleDragStartPlaced(e, acc)}
                  className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold flex items-center gap-2 cursor-grab active:cursor-grabbing shadow transition-all hover:scale-105 ${acc.colorClass}`}
                >
                  <GripVertical className="w-3.5 h-3.5 opacity-70" />
                  <span>{acc.name}</span>
                  <button
                    onClick={() => handleRemoveAccessory(acc.instanceId)}
                    className="hover:text-rose-400 p-0.5 rounded transition-colors"
                    title="Quitar de esta zona"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Neutral Bar */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-white border border-slate-400"></div>
                    <span className="text-[11px] font-bold text-slate-200">BARRA DE NEUTRO GENERAL (N)</span>
                  </div>
                  <button
                    onClick={() => handleTerminalClick('bar_neutral', 'Barra Neutro N')}
                    className={`text-[10px] font-bold px-2 py-1 rounded-lg border transition-all ${getTerminalBtnClass(
                      'bar_neutral',
                      'bg-sky-950 border-sky-500/50 text-sky-300 hover:bg-sky-900'
                    )}`}
                  >
                    ● Conectar Borna N
                  </button>
                </div>
                <div className="flex gap-1.5 justify-center bg-slate-950 p-2 rounded-lg border border-slate-800">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full bg-sky-900 border border-sky-400 flex items-center justify-center text-[7px] font-mono text-sky-200">
                      N
                    </div>
                  ))}
                </div>
              </div>

              {/* Earth PE Bar */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-emerald-500 border border-emerald-400"></div>
                    <span className="text-[11px] font-bold text-slate-200">BARRA TIERRA PE (VERDE)</span>
                  </div>
                  <button
                    onClick={() => handleTerminalClick('bar_earth', 'Barra Tierra PE')}
                    className={`text-[10px] font-bold px-2 py-1 rounded-lg border transition-all ${getTerminalBtnClass(
                      'bar_earth',
                      'bg-emerald-950 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900'
                    )}`}
                  >
                    ● Conectar Borna PE
                  </button>
                </div>
                <div className="flex gap-1.5 justify-center bg-slate-950 p-2 rounded-lg border border-slate-800">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className="w-3 h-3 rounded-full bg-emerald-900 border border-emerald-400 flex items-center justify-center text-[7px] font-mono text-emerald-200">
                      PE
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* PHYSICAL DIN RAIL CSS GRID REPRESENTATION (12-72 MODULES) */}
          <div className="bg-slate-900 border-2 border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-fuchsia-400" />
                  <h3 className="text-sm font-extrabold text-white tracking-wide uppercase">
                    Cuadrícula CSS Grid: Rieles DIN ({boardCapacity} Módulos en {numRails} {numRails === 1 ? 'Fila' : 'Filas'})
                  </h3>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Cada casilla de 1M en el riel es una zona activa de soltar (Drop Target) para peines, tapas ciegas y accesorios.
                </p>
              </div>

              {/* Capacity Quick Switcher */}
              <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 px-1.5 uppercase font-mono">Capacidad:</span>
                {([12, 18, 24, 36, 48, 54, 72] as const).map((cap) => (
                  <button
                    key={cap}
                    onClick={() => setBoardCapacity(cap)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold transition-all ${
                      boardCapacity === cap
                        ? 'bg-fuchsia-600 text-white shadow-md shadow-fuchsia-600/30 ring-1 ring-fuchsia-400'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                    }`}
                  >
                    {cap}M
                  </button>
                ))}
              </div>
            </div>

            {/* Render each DIN rail row */}
            <div className="space-y-6">
              {Array.from({ length: numRails }).map((_, r) => {
                const railZoneId = `rail_${r}`;

                return (
                  <div key={r} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3.5 space-y-3 relative overflow-hidden">
                    {/* Metallic DIN Rail Header */}
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 shadow shadow-fuchsia-500/50"></span>
                        <span className="text-xs font-bold text-slate-200 font-mono">
                          RIEL DIN EN 50022 - FILA #{r + 1} ({modulesPerRow} MÓDULOS)
                        </span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 flex items-center gap-2">
                        <span className="bg-slate-900 border border-slate-700 px-2 py-0.5 rounded-md">
                          Ancho 35mm
                        </span>
                        <span className="bg-fuchsia-950 text-fuchsia-300 border border-fuchsia-800/60 px-2 py-0.5 rounded-md font-bold">
                          Módulos #{r * modulesPerRow + 1} a #{(r + 1) * modulesPerRow}
                        </span>
                      </div>
                    </div>

                    {/* Physical DIN Rail Bar Graphic */}
                    <div className="relative h-7 bg-gradient-to-r from-slate-700 via-slate-500 to-slate-700 rounded border-y border-slate-400 shadow-inner flex items-center justify-between px-2">
                      <div className="w-3 h-4 bg-slate-800 border border-slate-500 rounded-sm" title="Tope de riel DIN"></div>
                      <div className="text-[9px] font-mono font-bold text-slate-900 uppercase tracking-widest opacity-60">
                        ════ RAIL DIN 35MM DIN-EN-50022 ════
                      </div>
                      <div className="w-3 h-4 bg-slate-800 border border-slate-500 rounded-sm" title="Tope de riel DIN"></div>
                    </div>

                    {/* CSS GRID OF 1M MODULE DROP CELLS */}
                    <div
                      className="grid gap-1.5 w-full relative z-10"
                      style={{ gridTemplateColumns: `repeat(${modulesPerRow}, minmax(0, 1fr))` }}
                    >
                      {Array.from({ length: modulesPerRow }).map((_, s) => {
                        const globalSlotIndex = r * modulesPerRow + s;
                        const slotZoneId = `rail_${r}_slot_${s}`;
                        const isOver = dragOverZone === slotZoneId;

                        // Find accessories placed specifically in this cell (or row)
                        const cellAccessories = placedAccessories.filter(
                          (acc) => acc.dropZone === slotZoneId || (acc.dropZone === railZoneId && s === 0)
                        );

                        return (
                          <div
                            key={s}
                            onDragOver={(e) => {
                              e.preventDefault();
                              setDragOverZone(slotZoneId);
                            }}
                            onDragLeave={() => setDragOverZone(null)}
                            onDrop={() => handleDropInZone(slotZoneId)}
                            className={`min-h-[95px] rounded-xl border p-1 flex flex-col justify-between items-center transition-all relative group cursor-pointer ${
                              isOver
                                ? 'border-fuchsia-400 bg-fuchsia-950/80 shadow-lg shadow-fuchsia-500/30 scale-105 z-20 ring-2 ring-fuchsia-400'
                                : cellAccessories.length > 0
                                ? 'border-slate-700 bg-slate-900/90 shadow-sm'
                                : 'border-dashed border-slate-800/90 bg-slate-950/50 hover:border-slate-600 hover:bg-slate-900/40'
                            }`}
                          >
                            {/* Slot Header */}
                            <div className="w-full flex items-center justify-between text-[8px] font-mono font-bold border-b border-slate-800/60 pb-0.5 px-0.5">
                              <span className="text-slate-400">{globalSlotIndex + 1}M</span>
                              <span className="text-[7px] text-slate-600 group-hover:text-fuchsia-400">17.5mm</span>
                            </div>

                            {/* Slot Content */}
                            {cellAccessories.length > 0 ? (
                              <div className="w-full space-y-1 my-auto">
                                {cellAccessories.map((acc) => (
                                  <div
                                    key={acc.instanceId}
                                    draggable
                                    onDragStart={(e) => handleDragStartPlaced(e, acc)}
                                    className={`p-1 rounded-lg border text-[8px] font-bold flex flex-col justify-between cursor-grab active:cursor-grabbing shadow transition-all hover:scale-105 ${acc.colorClass}`}
                                  >
                                    <div className="flex items-center justify-between gap-1">
                                      <span className="truncate leading-tight">{acc.name}</span>
                                      <button
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          handleRemoveAccessory(acc.instanceId);
                                        }}
                                        className="hover:text-rose-400 p-0.5 rounded shrink-0 transition-colors"
                                        title="Quitar de esta casilla"
                                      >
                                        <XCircle className="w-3 h-3" />
                                      </button>
                                    </div>
                                    <div className="text-[7px] font-mono opacity-80 mt-0.5">
                                      {acc.dinModules > 0 ? `${acc.dinModules}M` : 'Acc'}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <div className="my-auto text-center px-0.5">
                                <span
                                  className={`text-[8px] font-mono font-bold transition-colors block ${
                                    isOver ? 'text-fuchsia-300 animate-pulse font-extrabold' : 'text-slate-600 group-hover:text-slate-300'
                                  }`}
                                >
                                  {isOver ? 'SUELTA' : '[1M LIBRE]'}
                                </span>
                              </div>
                            )}

                            {/* Slot Footer indicator */}
                            <div className="w-full text-center text-[7px] font-mono text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                              Drop Zone
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DIN RAIL STRUCTURE */}
          <div className="relative bg-slate-900/90 border-2 border-slate-800 rounded-2xl p-6 shadow-inner space-y-8 min-h-[460px]">
            <div className="absolute top-1/2 left-4 right-4 h-6 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 -translate-y-1/2 border-y border-slate-500 rounded pointer-events-none opacity-40"></div>

            {/* REALISTIC SVG CABLE ROUTING & CANALETA RANURADA OVERLAY */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible" viewBox="0 0 1000 500" preserveAspectRatio="none">
              <defs>
                <filter id="wireShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="1" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.85" />
                </filter>
              </defs>

              {/* Rear Canaletas Ranuradas (Slotted Wiring Ducts Background) */}
              <g opacity="0.85">
                {/* Top Horizontal Duct */}
                <rect x="10" y="55" width="980" height="35" fill="#1e293b" stroke="#334155" strokeWidth="1.5" rx="3" />
                {/* Bottom Horizontal Duct */}
                <rect x="10" y="390" width="980" height="35" fill="#1e293b" stroke="#334155" strokeWidth="1.5" rx="3" />

                {/* Vertical Conduit Duct Channels */}
                <rect x="10" y="55" width="22" height="370" fill="#1e293b" stroke="#334155" strokeWidth="1" rx="2" />
                <rect x="254" y="55" width="22" height="370" fill="#1e293b" stroke="#334155" strokeWidth="1" rx="2" />
                <rect x="404" y="55" width="22" height="370" fill="#1e293b" stroke="#334155" strokeWidth="1" rx="2" />
                <rect x="624" y="55" width="22" height="370" fill="#1e293b" stroke="#334155" strokeWidth="1" rx="2" />
                <rect x="968" y="55" width="22" height="370" fill="#1e293b" stroke="#334155" strokeWidth="1" rx="2" />

                {/* Canaleta Text Badges */}
                <text x="500" y="77" fill="#64748b" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle" letterSpacing="2">
                  CANALETA RANURADA SEC 40x40 MM (TRAYECTO SUPERIOR)
                </text>
                <text x="500" y="412" fill="#64748b" fontSize="8" fontWeight="bold" fontFamily="monospace" textAnchor="middle" letterSpacing="2">
                  CANALETA RANURADA SEC 40x40 MM (TRAYECTO INFERIOR)
                </text>
              </g>

              {/* Wires Routing through Ducts */}
              {customWires.map((wire) => {
                const p1 = TERMINAL_COORDS[wire.fromId];
                const p2 = TERMINAL_COORDS[wire.toId];
                if (!p1 || !p2) return null;

                const pathD = generateSmoothWirePath(p1, p2, wire.id, wire.color);

                return (
                  <g key={wire.id} filter="url(#wireShadow)">
                    {wire.color === 'phase' && (
                      <>
                        <path d={pathD} fill="none" stroke="#ef4444" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d={pathD} fill="none" stroke="#fca5a5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
                      </>
                    )}
                    {wire.color === 'neutral' && (
                      <>
                        <path d={pathD} fill="none" stroke="#0284c7" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d={pathD} fill="none" stroke="#bae6fd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
                      </>
                    )}
                    {wire.color === 'earth' && (
                      <>
                        <path d={pathD} fill="none" stroke="#16a34a" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d={pathD} fill="none" stroke="#facc15" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="8 6" />
                      </>
                    )}
                    {wire.color === 'busbar' && (
                      <>
                        <path d={pathD} fill="none" stroke="#d97706" strokeWidth="7" strokeLinecap="square" strokeLinejoin="miter" />
                        <path d={pathD} fill="none" stroke="#fef08a" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" opacity="0.9" />
                      </>
                    )}

                    {/* Insulated Wire Ferrules (Punteras aisladas SEC) */}
                    <circle cx={p1.x * 10} cy={p1.y * 5} r="4" fill="#1e293b" stroke={wire.color === 'phase' ? '#ef4444' : wire.color === 'neutral' ? '#0284c7' : wire.color === 'earth' ? '#16a34a' : '#d97706'} strokeWidth="2" />
                    <circle cx={p2.x * 10} cy={p2.y * 5} r="4" fill="#1e293b" stroke={wire.color === 'phase' ? '#ef4444' : wire.color === 'neutral' ? '#0284c7' : wire.color === 'earth' ? '#16a34a' : '#d97706'} strokeWidth="2" />
                  </g>
                );
              })}

              {/* Front Canaleta Covers (Tapas de Canaleta Ranurada) */}
              {showDuctCovers && (
                <g opacity="0.94">
                  <rect x="10" y="55" width="980" height="35" fill="#334155" stroke="#475569" strokeWidth="2" rx="3" />
                  <rect x="10" y="390" width="980" height="35" fill="#334155" stroke="#475569" strokeWidth="2" rx="3" />
                  <text x="500" y="77" fill="#cbd5e1" fontSize="9" fontWeight="extrabold" fontFamily="sans-serif" textAnchor="middle" letterSpacing="3">
                    [TAPA CANALETA RANURADA CERRADA SEC - TABLERO EN SERVICIO]
                  </text>
                  <text x="500" y="412" fill="#cbd5e1" fontSize="9" fontWeight="extrabold" fontFamily="sans-serif" textAnchor="middle" letterSpacing="3">
                    [TAPA CANALETA RANURADA CERRADA SEC - TABLERO EN SERVICIO]
                  </text>
                </g>
              )}
            </svg>

            {/* Mounted Breakers Row */}
            <div className="relative z-10 flex flex-wrap items-end justify-start gap-3 overflow-x-auto pb-4">
              {/* EMPALME / MEDIDOR BOX (Entrada General Acometida 220V) */}
              <div className="flex flex-col items-center border border-indigo-500/30 bg-slate-950 p-2 rounded-2xl">
                <div className="text-[8px] font-bold text-indigo-400 uppercase tracking-tight mb-1">
                  Empalme 220V
                </div>
                <div className="w-16 h-36 bg-slate-900 border-2 border-indigo-500 rounded-xl p-1.5 flex flex-col justify-between items-center shadow-lg relative">
                  <div className="text-[7px] font-mono text-indigo-300 text-center font-bold">MEDIDOR SEC</div>
                  <div className="w-12 h-7 bg-slate-950 border border-slate-700 font-mono text-[9px] text-emerald-400 flex items-center justify-center font-bold rounded">
                    220.4V
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
                  <div className="text-[7px] text-slate-400 text-center font-semibold">50Hz Chile</div>
                </div>
                {/* Terminals */}
                <div className="flex gap-1 mt-1">
                  <button
                    onClick={() => handleTerminalClick('medidor_l', 'Empalme Entrada L1')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'medidor_l',
                      'bg-rose-950 border-rose-500/50 text-rose-300 hover:bg-rose-900'
                    )}`}
                  >
                    ● L1
                  </button>
                  <button
                    onClick={() => handleTerminalClick('medidor_n', 'Empalme Entrada N')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'medidor_n',
                      'bg-sky-950 border-sky-500/50 text-sky-300 hover:bg-sky-900'
                    )}`}
                  >
                    ● N
                  </button>
                </div>
                <div className="text-[9px] font-bold text-indigo-400 mt-1">ENTRADA</div>
              </div>

              <div className="w-1"></div>

              {/* IGA Breaker */}
              <div className="flex flex-col items-center">
                {/* IGA Top Terminals */}
                <div className="flex gap-1 mb-1">
                  <button
                    onClick={() => handleTerminalClick('iga_in_l', 'IGA Entrada 1 (Fase)')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'iga_in_l',
                      'bg-rose-950 border-rose-500/50 text-rose-300 hover:bg-rose-900'
                    )}`}
                  >
                    ● 1 (L)
                  </button>
                  <button
                    onClick={() => handleTerminalClick('iga_in_n', 'IGA Entrada N (Neutro)')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'iga_in_n',
                      'bg-sky-950 border-sky-500/50 text-sky-300 hover:bg-sky-900'
                    )}`}
                  >
                    ● N
                  </button>
                </div>

                <div
                  className={`w-20 h-40 bg-slate-800 border-2 rounded-xl p-2 flex flex-col justify-between shadow-xl relative transition-all ${
                    igaState ? 'border-emerald-500 shadow-emerald-500/10' : 'border-rose-500 opacity-80'
                  }`}
                >
                  <div className="text-[9px] font-bold text-slate-300 text-center uppercase tracking-tight">
                    BTICINO<br />IGA 2P
                  </div>

                  <div className="text-center my-1">
                    <div className="text-xs font-black text-white">{igaPoles}{igaAmps}A</div>
                    <div className="text-[8px] text-slate-400">{igaBreak} {igaCurve}</div>
                  </div>

                  <div className="flex justify-center my-1">
                    <div className={`w-3 h-3 rounded-full border ${igaState ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                  </div>

                  <button
                    onClick={() => setIgaState(!igaState)}
                    className={`w-full py-2.5 rounded-lg text-[10px] font-extrabold shadow-md transition-all flex items-center justify-center gap-1 ${
                      igaState
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : 'bg-rose-600 hover:bg-rose-500 text-white'
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>{igaState ? 'ON' : 'OFF'}</span>
                  </button>
                </div>

                {/* IGA Bottom Terminals */}
                <div className="flex gap-1 mt-1">
                  <button
                    onClick={() => handleTerminalClick('iga_out_l', 'IGA Salida 2 (Fase)')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'iga_out_l',
                      'bg-rose-950 border-rose-500/50 text-rose-300 hover:bg-rose-900'
                    )}`}
                  >
                    ● 2 (L)
                  </button>
                  <button
                    onClick={() => handleTerminalClick('iga_out_n', 'IGA Salida N (Neutro)')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'iga_out_n',
                      'bg-sky-950 border-sky-500/50 text-sky-300 hover:bg-sky-900'
                    )}`}
                  >
                    ● N
                  </button>
                </div>
                <div className="text-[10px] font-bold text-fuchsia-400 mt-1">CORTE GRAL</div>
              </div>

              {/* DPS Surge Protector */}
              <div className="flex flex-col items-center">
                {/* DPS Top Terminals */}
                <div className="flex gap-1 mb-1">
                  <button
                    onClick={() => handleTerminalClick('dps_in_l', 'DPS Entrada L')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'dps_in_l',
                      'bg-amber-950 border-amber-500/50 text-amber-300 hover:bg-amber-900'
                    )}`}
                  >
                    ● L
                  </button>
                  <button
                    onClick={() => handleTerminalClick('dps_in_n', 'DPS Entrada N')}
                    className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'dps_in_n',
                      'bg-amber-950 border-amber-500/50 text-amber-300 hover:bg-amber-900'
                    )}`}
                  >
                    ● N
                  </button>
                </div>

                <div className="w-16 h-40 bg-slate-800 border-2 border-amber-500 rounded-xl p-2 flex flex-col justify-between shadow-xl relative">
                  <div className="text-[9px] font-bold text-amber-400 text-center uppercase">
                    DPS {dpsKA}
                  </div>

                  <div className="text-center my-2">
                    <div className="text-[10px] font-extrabold text-white">{dpsVolts}</div>
                    <div className="text-[8px] text-slate-400">TIPO 2</div>
                  </div>

                  <div className="bg-emerald-500/20 border border-emerald-500 text-emerald-400 text-[8px] font-bold py-1 rounded text-center my-2">
                    OK (VERDE)
                  </div>

                  <div className="text-[8px] text-slate-400 text-center">SOBRETENSIÓN</div>
                </div>

                {/* DPS Bottom Terminal */}
                <div className="mt-1">
                  <button
                    onClick={() => handleTerminalClick('dps_out_pe', 'DPS Borna PE')}
                    className={`text-[8px] font-bold px-2 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                      'dps_out_pe',
                      'bg-emerald-950 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900'
                    )}`}
                  >
                    ● PE Tierra
                  </button>
                </div>
                <div className="text-[10px] font-bold text-amber-400 mt-1">DPS</div>
              </div>

              <div className="w-3"></div>

              {/* Differential RCD Modules & Circuit Breakers */}
              {Array.from({ length: rcdCount }).map((_, rcdIdx) => {
                const rcdNum = rcdIdx + 1;
                const isRcdOn = rcdStates[rcdNum] !== false;
                const groupCircuits = activeCircuits.filter((c) => c.rcdGroup === rcdNum);
                const rcdSpec = customProtectionSpecs?.rcds?.[rcdNum];
                const rcdAmpsText = rcdSpec ? `2x${rcdSpec.amps}A` : '2x25A';
                const rcdSensText = rcdSpec?.sensitivity || '30mA';

                return (
                  <div key={rcdIdx} className="flex items-end gap-3 bg-slate-950/80 p-2 rounded-2xl border border-slate-800">
                    {/* RCD Module */}
                    <div className="flex flex-col items-center">
                      {/* RCD Top Terminals */}
                      <div className="flex gap-1 mb-1">
                        <button
                          onClick={() => handleTerminalClick(`rcd${rcdNum}_in_l`, `RCD #${rcdNum} Entrada L`)}
                          className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                            `rcd${rcdNum}_in_l`,
                            'bg-fuchsia-950 border-fuchsia-500/50 text-fuchsia-300 hover:bg-fuchsia-900'
                          )}`}
                        >
                          ● L
                        </button>
                        <button
                          onClick={() => handleTerminalClick(`rcd${rcdNum}_in_n`, `RCD #${rcdNum} Entrada N`)}
                          className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                            `rcd${rcdNum}_in_n`,
                            'bg-sky-950 border-sky-500/50 text-sky-300 hover:bg-sky-900'
                          )}`}
                        >
                          ● N
                        </button>
                      </div>

                      <div
                        className={`w-20 h-40 bg-slate-800 border-2 rounded-xl p-2 flex flex-col justify-between shadow-xl relative ${
                          isRcdOn ? 'border-fuchsia-500' : 'border-rose-500 opacity-80'
                        }`}
                      >
                        <div className="text-[9px] font-bold text-fuchsia-400 text-center uppercase">
                          RCD #{rcdNum}<br />{rcdAmpsText} {rcdSensText}
                        </div>

                        <button
                          onClick={() => handleTestRcdButton(rcdNum)}
                          className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] py-1 px-1 rounded shadow text-center my-1 transition-transform active:scale-90"
                          title="Probar disparo por falla a tierra"
                        >
                          TEST (T)
                        </button>

                        <button
                          onClick={() => toggleRcd(rcdNum)}
                          className={`w-full py-2 rounded-lg text-[10px] font-extrabold shadow transition-all ${
                            isRcdOn ? 'bg-fuchsia-600 text-white' : 'bg-rose-600 text-white'
                          }`}
                        >
                          {isRcdOn ? 'ON' : 'OFF'}
                        </button>
                      </div>

                      {/* RCD Bottom Terminals */}
                      <div className="flex gap-1 mt-1">
                        <button
                          onClick={() => handleTerminalClick(`rcd${rcdNum}_out_l`, `RCD #${rcdNum} Salida L`)}
                          className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                            `rcd${rcdNum}_out_l`,
                            'bg-fuchsia-950 border-fuchsia-500/50 text-fuchsia-300 hover:bg-fuchsia-900'
                          )}`}
                        >
                          ● L
                        </button>
                        <button
                          onClick={() => handleTerminalClick(`rcd${rcdNum}_out_n`, `RCD #${rcdNum} Salida N`)}
                          className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                            `rcd${rcdNum}_out_n`,
                            'bg-sky-950 border-sky-500/50 text-sky-300 hover:bg-sky-900'
                          )}`}
                        >
                          ● N
                        </button>
                      </div>
                      <div className="text-[10px] font-bold text-fuchsia-400 mt-1">DIFERENCIAL #{rcdNum}</div>
                    </div>

                    {/* Circuit Breakers */}
                    {groupCircuits.map((cto) => {
                      const isPowered = isCircuitPowered(cto.code, cto.rcdGroup);
                      const isSwitchOn = breakerStates[cto.code] !== false;
                      const termInId = `${cto.code.toLowerCase()}_in_l`;
                      const termOutId = `${cto.code.toLowerCase()}_out_l`;

                      return (
                        <div key={cto.code} className="flex flex-col items-center">
                          {/* Breaker Top Terminal */}
                          <div className="mb-1">
                            <button
                              onClick={() => handleTerminalClick(termInId, `${cto.code} Entrada`)}
                              className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                                termInId,
                                'bg-emerald-950 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900'
                              )}`}
                            >
                              ● Ent. L
                            </button>
                          </div>

                          <div
                            className={`w-14 h-40 bg-slate-800 border-2 rounded-xl p-1.5 flex flex-col justify-between shadow-xl relative transition-all ${
                              isPowered ? 'border-emerald-500' : 'border-slate-700 opacity-60'
                            }`}
                          >
                            <div className="text-[9px] font-mono font-bold text-emerald-400 text-center">
                              {cto.code}
                            </div>

                            <div className="text-center my-1">
                              <div className="text-[11px] font-extrabold text-white">{cto.rating}</div>
                              <div className="text-[7px] text-slate-400">CURVA C</div>
                            </div>

                            <div className="flex justify-center my-1">
                              <div
                                className={`w-2.5 h-2.5 rounded-full ${
                                  isPowered ? 'bg-emerald-400' : 'bg-rose-500'
                                }`}
                              ></div>
                            </div>

                            <button
                              onClick={() => toggleBreaker(cto.code)}
                              className={`w-full py-2 rounded text-[9px] font-extrabold transition-all ${
                                isSwitchOn ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                              }`}
                            >
                              {isSwitchOn ? 'ON' : 'OFF'}
                            </button>
                          </div>

                          {/* Breaker Bottom Terminal */}
                          <div className="mt-1">
                            <button
                              onClick={() => handleTerminalClick(termOutId, `${cto.code} Salida Cto`)}
                              className={`text-[8px] font-bold px-1.5 py-0.5 rounded border transition-all ${getTerminalBtnClass(
                                termOutId,
                                'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
                              )}`}
                            >
                              ● Sal. L
                            </button>
                          </div>

                          <div className="text-[9px] font-bold text-slate-300 mt-1 max-w-[60px] truncate text-center">
                            {cto.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>

          {/* DROP ZONE: BOTTOM CANALETAS & CANALIZACIÓN ACCESSORIES */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOverZone('bottom_canaleta'); }}
            onDragLeave={() => setDragOverZone(null)}
            onDrop={() => handleDropInZone('bottom_canaleta')}
            className={`mt-4 p-3 rounded-2xl border-2 transition-all min-h-[60px] flex flex-wrap items-center gap-2 ${
              dragOverZone === 'bottom_canaleta' ? 'border-teal-400 bg-teal-950/40 shadow-lg' : 'border-dashed border-slate-800 bg-slate-950/80'
            }`}
          >
            <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider w-full flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-teal-400" />
                <span>Zona Inferior: Accesorios de Canalización, Prensaestopas IP68 y Tubos Conduit (Arrastra aquí)</span>
              </span>
              <span className="text-[8px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-full font-mono">
                {placedAccessories.filter((a) => a.dropZone === 'bottom_canaleta').length} Elementos
              </span>
            </div>

            {placedAccessories.filter((acc) => acc.dropZone === 'bottom_canaleta').map((acc) => (
              <div
                key={acc.instanceId}
                draggable
                onDragStart={(e) => handleDragStartPlaced(e, acc)}
                className={`px-3 py-1.5 rounded-xl border text-[10px] font-bold flex items-center gap-2 cursor-grab active:cursor-grabbing shadow transition-all hover:scale-105 ${acc.colorClass}`}
              >
                <GripVertical className="w-3.5 h-3.5 opacity-70" />
                <span>{acc.name}</span>
                <button
                  onClick={() => handleRemoveAccessory(acc.instanceId)}
                  className="hover:text-rose-400 p-0.5 rounded transition-colors"
                  title="Quitar de esta zona"
                >
                  <XCircle className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

          {/* Interactive Custom Wires List & Verification Panel */}
          <div className="mt-6 bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <GitCommit className="w-4 h-4 text-emerald-400" />
                <span>Cableado y Conexiones Activas en Tablero 2D ({customWires.length} Tendidos)</span>
              </div>
              <div className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30">
                ✓ Conectividad 2D Lista para Operación
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1">
              {customWires.map((wire) => {
                const colorBg =
                  wire.color === 'phase'
                    ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                    : wire.color === 'neutral'
                    ? 'bg-sky-950/40 border-sky-500/40 text-sky-200'
                    : wire.color === 'earth'
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-amber-950/40 border-amber-500/40 text-amber-200';

                return (
                  <div
                    key={wire.id}
                    className={`p-2 rounded-xl border text-[11px] flex items-center justify-between gap-2 ${colorBg}`}
                  >
                    <div className="space-y-0.5 truncate">
                      <div className="font-bold truncate">{wire.fromName} ➔ {wire.toName}</div>
                      <div className="text-[9px] opacity-75 uppercase tracking-wider font-mono">
                        Conductor {wire.color.toUpperCase()}
                      </div>
                    </div>
                    <button
                      onClick={() => handleRemoveWire(wire.id)}
                      className="text-slate-400 hover:text-rose-400 p-1 rounded transition-colors shrink-0"
                      title="Quitar cable"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}

              {customWires.length === 0 && (
                <div className="col-span-full py-4 text-center text-xs text-slate-500">
                  No hay cables conectados. Haz clic en las bornas (●) para unir elementos o pulsa <strong>"Auto-Cablear Norma SEC"</strong>.
                </div>
              )}
            </div>
          </div>

          {/* Directory Circuit Labels Strip */}
          <div className="mt-6 bg-slate-900 border border-slate-800 p-4 rounded-2xl">
            <div className="text-xs font-bold text-slate-300 mb-2 flex items-center justify-between">
              <span>Rotulado y Directorio de Circuitos (Norma SEC RIC N°02):</span>
              <span className="text-[10px] text-emerald-400 font-mono">
                Estado Alimentación: {igaState ? 'ENERGIZADO (220V)' : 'CORTE GENERAL'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {circuits.map((cto) => {
                const powered = isCircuitPowered(cto.code, cto.rcdGroup);
                return (
                  <div
                    key={cto.code}
                    className={`p-2 rounded-lg border text-xs flex items-center justify-between ${
                      powered
                        ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200'
                        : 'bg-slate-950 border-slate-800 text-slate-500'
                    }`}
                  >
                    <div>
                      <span className="font-mono font-bold text-emerald-400 mr-1.5">{cto.code}:</span>
                      <span className="font-medium text-[11px]">{cto.name}</span>
                    </div>
                    <div
                      className={`w-2 h-2 rounded-full ${
                        powered ? 'bg-emerald-400 shadow-sm shadow-emerald-400' : 'bg-rose-500'
                      }`}
                    ></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: STEP-BY-STEP VISUAL JUMPER & WIRING SCHEMATIC (EL PUENTEADO PASO A PASO) */}
      {activeSubView === 'jumper_map' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider mb-1">
                <GitCommit className="w-4 h-4" />
                <span>Diagrama de Conexiones & Puentes Internos (RIC N°02)</span>
              </div>
              <h3 className="text-lg font-bold text-white">Esquema Guiado de Cableado y Puenteado de Bornas</h3>
            </div>

            {/* Wire Layer Filter Buttons */}
            <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-xl border border-slate-800 overflow-x-auto">
              <button
                onClick={() => setWireFilter('all')}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all ${
                  wireFilter === 'all' ? 'bg-slate-800 text-white border border-slate-700' : 'text-slate-400 hover:text-white'
                }`}
              >
                Todos los Cables
              </button>
              <button
                onClick={() => setWireFilter('phase')}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                  wireFilter === 'phase' ? 'bg-rose-600 text-white' : 'text-rose-400 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                <span>Fase (L)</span>
              </button>
              <button
                onClick={() => setWireFilter('neutral')}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                  wireFilter === 'neutral' ? 'bg-sky-600 text-white' : 'text-sky-400 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                <span>Neutro (N)</span>
              </button>
              <button
                onClick={() => setWireFilter('earth')}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                  wireFilter === 'earth' ? 'bg-emerald-600 text-white' : 'text-emerald-400 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>Tierra (PE)</span>
              </button>
              <button
                onClick={() => setWireFilter('busbar')}
                className={`text-[11px] font-bold px-2.5 py-1.5 rounded-lg transition-all flex items-center gap-1 ${
                  wireFilter === 'busbar' ? 'bg-amber-600 text-white' : 'text-amber-400 hover:text-white'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                <span>Peine de Fase</span>
              </button>
            </div>
          </div>

          {/* Interactive Step Navigator */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {jumperSteps.map((s, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-3.5 rounded-2xl border text-left transition-all relative ${
                  activeStepIndex === idx
                    ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-fuchsia-500 shadow-lg ring-1 ring-fuchsia-500/50'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    activeStepIndex === idx ? 'bg-fuchsia-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    PASO 0{idx + 1}
                  </span>
                  {activeStepIndex === idx && (
                    <span className="w-2 h-2 rounded-full bg-fuchsia-400 animate-ping"></span>
                  )}
                </div>
                <div className="text-xs font-bold text-white line-clamp-1">{s.title.split(':')[1] || s.title}</div>
                <div className="text-[10px] text-fuchsia-300 font-mono mt-1">{s.wireType}</div>
              </button>
            ))}
          </div>

          {/* Active Step Details Panel */}
          <div className="bg-slate-950 border border-fuchsia-500/30 rounded-2xl p-5 space-y-3 relative overflow-hidden">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-fuchsia-600/20 border border-fuchsia-500/40 text-fuchsia-400 flex items-center justify-center shrink-0 font-extrabold text-sm">
                #{activeStepIndex + 1}
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">{jumperSteps[activeStepIndex].title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{jumperSteps[activeStepIndex].description}</p>
                <div className="bg-amber-500/10 border border-amber-500/30 p-2.5 rounded-xl text-[11px] text-amber-300 flex items-center gap-2 mt-2">
                  <Info className="w-4 h-4 text-amber-400 shrink-0" />
                  <span><strong>Consejo Profesional SEC:</strong> {jumperSteps[activeStepIndex].tip}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Graphical Interactive Wiring Diagram Canvas */}
          <div className="bg-slate-950 border-2 border-slate-800 rounded-2xl p-6 shadow-inner relative overflow-x-auto min-h-[420px]">
            <div className="text-xs font-bold text-slate-400 mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-fuchsia-400" />
                <span>Representación Gráfica de Puentes y Recorrido de Conductores:</span>
              </span>
              <span className="text-[10px] text-slate-500">Diagrama Esquemático Didáctico NEOVOLT</span>
            </div>

            {/* Visual Schematic Diagram Components */}
            <div className="space-y-8 min-w-[750px]">
              {/* Row 1: Entrance feeds from Meter */}
              <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-4 rounded-xl relative">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold text-xs">
                    MEDIDOR
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Empalme / Acometida Monofásica (220V)</div>
                    <div className="text-[10px] text-slate-400">L1 (Fase Rojo), N (Neutro Azul), PE (Tierra Verde)</div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* Wire paths visual indicators */}
                  {(wireFilter === 'all' || wireFilter === 'phase') && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-rose-400 bg-rose-950/40 px-3 py-1.5 rounded-lg border border-rose-500/30 animate-pulse">
                      <span className="w-3 h-1 bg-rose-500 rounded"></span>
                      <span>Fase L1 (6mm²)</span>
                    </div>
                  )}

                  {(wireFilter === 'all' || wireFilter === 'neutral') && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-400 bg-sky-950/40 px-3 py-1.5 rounded-lg border border-sky-500/30 animate-pulse">
                      <span className="w-3 h-1 bg-sky-400 rounded"></span>
                      <span>Neutro N (6mm²)</span>
                    </div>
                  )}

                  {(wireFilter === 'all' || wireFilter === 'earth') && (
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-500/30">
                      <span className="w-3 h-1 bg-emerald-400 rounded"></span>
                      <span>Malla Tierra PE (6mm²)</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Arrow Down */}
              <div className="flex justify-center -my-3">
                <ArrowRight className="w-5 h-5 text-fuchsia-400 rotate-90" />
              </div>

              {/* Row 2: IGA and DPS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* IGA Block */}
                <div className="bg-slate-900 border-2 border-emerald-500/50 p-4 rounded-2xl relative space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-emerald-400">1. INTERRUPTOR GENERAL (IGA 25A)</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded">Corte Principal</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 space-y-1">
                      <div className="text-slate-400 font-medium">Borna Entrada Sup:</div>
                      <div className="text-rose-400 font-bold">Terminal 1: Fase L1</div>
                      <div className="text-sky-400 font-bold">Terminal N: Neutro N</div>
                    </div>

                    <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 space-y-1">
                      <div className="text-slate-400 font-medium">Borna Salida Inf (Puenteado):</div>
                      <div className="text-rose-300 font-bold">➔ Salida L1 a DPS y RCD</div>
                      <div className="text-sky-300 font-bold">➔ Salida N a DPS y RCD</div>
                    </div>
                  </div>
                </div>

                {/* DPS Block */}
                <div className="bg-slate-900 border-2 border-amber-500/50 p-4 rounded-2xl relative space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-xs font-bold text-amber-400">2. PROTECTOR SOBRETENSIÓN (DPS 20kA)</span>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded">Sobretensiones</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 space-y-1">
                      <div className="text-slate-400 font-medium">Entrada de Puente:</div>
                      <div className="text-rose-400 font-bold">Desde IGA L1 (4-6mm²)</div>
                      <div className="text-sky-400 font-bold">Desde IGA N (4-6mm²)</div>
                    </div>

                    <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 space-y-1">
                      <div className="text-slate-400 font-medium">Borna Inferior PE:</div>
                      <div className="text-emerald-400 font-bold">➔ Directo a Barra Tierra PE</div>
                      <div className="text-slate-500 text-[10px]">Tramo ultra corto (&lt;50cm)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Arrow Down */}
              <div className="flex justify-center -my-3">
                <ArrowRight className="w-5 h-5 text-fuchsia-400 rotate-90" />
              </div>

              {/* Row 3: RCD and Comb Busbar Distribution */}
              <div className="bg-slate-900 border-2 border-fuchsia-500/50 p-5 rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-fuchsia-400">3. PROTECTOR DIFERENCIAL (RCD 2x25A 30mA) & PEINE DE DISTRIBUCIÓN</span>
                  <span className="text-[10px] bg-fuchsia-500/20 text-fuchsia-300 font-bold px-2 py-0.5 rounded">Protección Personas</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* RCD Terminal Detail */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-[11px]">
                    <div className="font-bold text-white flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-fuchsia-400"></div>
                      <span>Bornas RCD (2P):</span>
                    </div>
                    <div className="text-slate-300">
                      • Entrada Sup: L1 y N desde salida IGA.
                    </div>
                    <div className="text-slate-300">
                      • Salida Inf L1 ➔ Hacia automático C1.
                    </div>
                    <div className="text-slate-300">
                      • Salida Inf N ➔ Directo a <strong>Barra Neutro #1</strong>.
                    </div>
                  </div>

                  {/* Comb Busbar Feature */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-amber-500/30 space-y-2 text-[11px] md:col-span-2">
                    <div className="font-bold text-amber-300 flex items-center gap-1.5">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <span>Peine de Fase Aislado de Horquilla (Comb Busbar):</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      El peine de cobre aislado de horquilla encaja simultáneamente en las bornas superiores de C1, C2, C3 y C4. Esto reparte la Fase recibida desde el RCD de forma rígida, limpia y con óptima superficie de contacto sin amontonar cables.
                    </p>
                  </div>
                </div>

                {/* Circuit Breakers Top Comb Busbar Visual */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                  <div className="text-xs font-bold text-slate-300">Hilera de Automáticos Alimentados por Peine de Fase:</div>

                  <div className="grid grid-cols-4 gap-3 text-center">
                    {circuits.slice(0, 4).map((cto, idx) => (
                      <div key={cto.code} className="bg-slate-900 border border-emerald-500/40 p-2.5 rounded-xl space-y-1">
                        <div className="text-[10px] font-mono font-bold text-emerald-400">{cto.code} ({cto.rating})</div>
                        <div className="text-[9px] text-slate-300 truncate">{cto.name}</div>
                        <div className="text-[8px] bg-amber-500/20 text-amber-300 font-bold rounded py-0.5 mt-1 border border-amber-500/30">
                          {idx === 0 ? 'Fase RCD + Peine' : 'Entrada por Peine'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: BEGINNER MANUAL & ANTI-MISTAKE RULES (RIC N°02) */}
      {activeSubView === 'beginner_guide' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
              <BookOpen className="w-4 h-4" />
              <span>Manual Didáctico para Estudiantes e Instaladores Principiantes</span>
            </div>
            <h3 className="text-xl font-bold text-white">Reglas de Oro y Errores Típicos a Evitar en el Puenteado</h3>
            <p className="text-xs text-slate-400 mt-1">
              Instrucciones técnicas de montaje según la Norma SEC RIC N°02 y N°06 para garantizar tableros limpios, seguros e inspeccionables.
            </p>
          </div>

          {/* 4 Golden Anti-Mistake Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Rule 1 */}
            <div className="bg-slate-950 border border-rose-500/30 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-400 flex items-center justify-center font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">¡NUNCA Mezclar Neutros de Distintos Diferenciales!</h4>
                  <p className="text-[11px] text-rose-400 font-medium">Error #1 en fiscalizaciones SEC</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Si conectas la Fase de un circuito al Diferencial #1 pero conectas su Neutro a la barra del Diferencial #2, ambos RCD detectarán un desequilibrio de corriente e interrumperán la energía instantáneamente.
              </p>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-[11px] text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Solución:</strong> Asigna una barra de neutro independiente e identificada para cada RCD.</span>
              </div>
            </div>

            {/* Rule 2 */}
            <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Usa Peines Aislados de Fase en lugar de Guirnaldas</h4>
                  <p className="text-[11px] text-amber-400 font-medium">Previene incendios por puntos calientes</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Hacer "puentes en guirnalda" pasando un trozo de cable doblado de automático en automático duplica el grosor en el borne, causando que uno de los cables quede flojo, haga falso contacto y se derrita por temperatura.
              </p>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-[11px] text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Solución:</strong> Utiliza siempre Peines de Cobre Aislados (Comb Busbars) de tipo horquilla o pin.</span>
              </div>
            </div>

            {/* Rule 3 */}
            <div className="bg-slate-950 border border-indigo-500/30 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Uso Obligatorio de Punteras Aisladas (Ferrules)</h4>
                  <p className="text-[11px] text-indigo-400 font-medium">Protección física del cable multifilar</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Al apretar un cable flexible sin puntera en la borna del automático, el tornillo corta los finos hilos de cobre, reduciendo la sección útil del conductor y dejando pelos sueltos peligrosos.
              </p>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-[11px] text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Solución:</strong> Crimpia punteras aisladas del calibre exacto (1.5, 2.5, 4, 6 mm²) con alicate ratcheting.</span>
              </div>
            </div>

            {/* Rule 4 */}
            <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-sm">
                  4
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">La Tierra (PE) NUNCA Pasa por el Diferencial</h4>
                  <p className="text-[11px] text-emerald-400 font-medium">Seguridad de la puesta a tierra</p>
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                El conductor verde de protección PE va directo desde la barra de tierra principal hacia las carcasas y enchufes. Bajo ninguna circunstancia debe pasar o interrumpirse por ningún dispositivo de maniobra.
              </p>
              <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-[11px] text-emerald-400 flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span><strong>Solución:</strong> La Malla a Tierra va ininterrumpida a la Barra PE verde en la parte superior/inferior.</span>
              </div>
            </div>
          </div>

          {/* Torque and Conductor Gauge Reference Table */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Wrench className="w-4 h-4 text-fuchsia-400" />
              <span>Tabla de Secciones de Puentes y Torques de Apriete (Norma RIC N°02):</span>
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-bold bg-slate-900/60">
                    <th className="p-2.5">Elemento / Dispositivo</th>
                    <th className="p-2.5">In Proteccion</th>
                    <th className="p-2.5">Sección Conductor Puente</th>
                    <th className="p-2.5">Torque Recomendado</th>
                    <th className="p-2.5">Color de Conductor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  <tr>
                    <td className="p-2.5 font-bold text-white">IGA General</td>
                    <td className="p-2.5 font-mono text-fuchsia-300">25A / 32A</td>
                    <td className="p-2.5 font-mono">6 mm² EVA / NYA</td>
                    <td className="p-2.5 font-mono text-amber-300">2.5 - 3.0 Nm</td>
                    <td className="p-2.5">Rojo / Azul</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">DPS Sobretensión</td>
                    <td className="p-2.5 font-mono text-fuchsia-300">20 kA</td>
                    <td className="p-2.5 font-mono">6 mm² EVA</td>
                    <td className="p-2.5 font-mono text-amber-300">2.0 Nm</td>
                    <td className="p-2.5">Rojo / Azul / Verde PE</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">Diferencial (RCD)</td>
                    <td className="p-2.5 font-mono text-fuchsia-300">25A / 30mA</td>
                    <td className="p-2.5 font-mono">4 - 6 mm² EVA</td>
                    <td className="p-2.5 font-mono text-amber-300">2.5 Nm</td>
                    <td className="p-2.5">Rojo / Azul</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">Automático Alumbrado (C1)</td>
                    <td className="p-2.5 font-mono text-fuchsia-300">10A Curva C</td>
                    <td className="p-2.5 font-mono">1.5 mm² EVA + Peine</td>
                    <td className="p-2.5 font-mono text-amber-300">1.5 Nm</td>
                    <td className="p-2.5">Marrón / Rojo</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-white">Automático Enchufes (C2)</td>
                    <td className="p-2.5 font-mono text-fuchsia-300">16A Curva C</td>
                    <td className="p-2.5 font-mono">2.5 mm² EVA + Peine</td>
                    <td className="p-2.5 font-mono text-amber-300">1.8 Nm</td>
                    <td className="p-2.5">Marrón / Rojo</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
