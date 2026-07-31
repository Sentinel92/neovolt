import React, { useState } from 'react';
import { UserSession } from '../types';
import { Wrench, AlertTriangle, Sparkles, Send, Copy, Check, ShieldAlert, Cpu, HelpCircle, Share2, User, Key, LogIn, X, Lock } from 'lucide-react';

interface AiDiagnosticConsultantTabProps {
  isSecCertified?: boolean;
  currentUser?: UserSession;
  onUpdateUserSession?: (updated: UserSession) => void;
}

export const AiDiagnosticConsultantTab: React.FC<AiDiagnosticConsultantTabProps> = ({
  isSecCertified = true,
  currentUser = {
    email: 'ineovolt@gmail.com',
    name: 'Instalador NEOVOLT',
    secNumber: 'SEC-84291-CL',
    isLoggedIn: true,
    role: 'engineer',
    customGeminiApiKey: undefined,
  },
  onUpdateUserSession,
}) => {
  const [faultDescription, setFaultDescription] = useState('');
  const [installationType, setInstallationType] = useState('Monofásica 220V Residencial');
  const [selectedMissingTools, setSelectedMissingTools] = useState<string[]>([]);
  const [customContext, setCustomContext] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Account Switch Modal State
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);
  const [switchEmail, setSwitchEmail] = useState(currentUser.email || 'ineovolt@gmail.com');
  const [switchName, setSwitchName] = useState(currentUser.name || 'Instalador NEOVOLT');
  const [customApiKey, setCustomApiKey] = useState(currentUser.customGeminiApiKey || '');

  const commonFaultTemplates = [
    {
      title: '⚡ Salta el Diferencial (RCD) sin causa aparente',
      desc: 'El interruptor diferencial salta a distintas horas o al conectar cierto electrodoméstico.',
      toolsMissing: ['Megóhmetro (500V)', 'Pinza Fuga mA'],
    },
    {
      title: '🔥 Calentamiento o ruido en el Tablero / Disyuntor',
      desc: 'Disyuntor C16 o IGA está caliente al tacto o emite un zumbido/chispazo constante.',
      toolsMissing: ['Cámara Termográfica', 'Multímetro RMS'],
    },
    {
      title: '🔌 Enchufes sin energía pero ningún disyuntor caído',
      desc: 'Se perdió la tensión en un sector de la propiedad, pero en el tablero todo está arriba.',
      toolsMissing: ['Buscapolos Digital', 'Probador de Enchufes RCD'],
    },
    {
      title: '💡 Luces parpadean al encender motor o hervidor',
      desc: 'Caída de tensión severa o variación de luminosidad en el circuito de alumbrado.',
      toolsMissing: ['Analizador de Redes', 'Pinza Amperimétrica'],
    },
    {
      title: '💧 Humedad o filtración de agua en ductos Conduit',
      desc: 'Ingresó agua a las tuberías subterráneas o tabiques, provocando disparo general.',
      toolsMissing: ['Megóhmetro', 'Sonda Pasa-Cables'],
    },
  ];

  const availableMissingToolOptions = [
    'Megóhmetro / Medidor de Aislamiento 500V',
    'Pinza Amperimétrica de Fuga en mA',
    'Multímetro Digital RMS',
    'Telurómetro (Medidor de Puesta a Tierra)',
    'Buscapolos Inductivo sin Contacto',
    'Cámara Termográfica de Tableros',
  ];

  const toggleMissingTool = (tool: string) => {
    if (selectedMissingTools.includes(tool)) {
      setSelectedMissingTools(selectedMissingTools.filter((t) => t !== tool));
    } else {
      setSelectedMissingTools([...selectedMissingTools, tool]);
    }
  };

  const handleSelectTemplate = (template: typeof commonFaultTemplates[0]) => {
    setFaultDescription(template.desc);
    setSelectedMissingTools(template.toolsMissing);
  };

  const handleSaveAccountSwitch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!switchEmail.trim()) return;

    if (onUpdateUserSession) {
      onUpdateUserSession({
        ...currentUser,
        email: switchEmail.trim(),
        name: switchName.trim() || switchEmail.split('@')[0],
        isLoggedIn: true,
        customGeminiApiKey: customApiKey.trim() || undefined,
      });
    }
    setIsAccountModalOpen(false);
  };

  const handleRunDiagnostic = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!faultDescription.trim()) return;

    setLoading(true);
    setAnalysisResult(null);

    try {
      const res = await fetch('/api/diagnostic-consultant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          faultDescription,
          installationType,
          missingTools: selectedMissingTools,
          contextNotes: customContext,
          userEmail: currentUser.email,
          customGeminiApiKey: currentUser.customGeminiApiKey,
        }),
      });

      const data = await res.json();
      if (data.analysis) {
        setAnalysisResult(data.analysis);
      } else if (data.error) {
        setAnalysisResult(`❌ Error en la consulta: ${data.error}`);
      }
    } catch (err) {
      console.error(err);
      setAnalysisResult('❌ Ocurrió un fallo de conexión. Verifique su red.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!analysisResult) return;
    navigator.clipboard.writeText(analysisResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareWhatsApp = () => {
    if (!analysisResult) return;
    const text = encodeURIComponent(
      `⚡ *CONSULTA & DIAGNÓSTICO TÉCNICO ELÉCTRICO NEOVOLT* ⚡\n\n*Falla Reportada:* ${faultDescription}\n\n${analysisResult}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-fuchsia-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Cpu className="w-4 h-4" />
            <span>Asistente IA Gemini • Diagnóstico de Fallas Eléctricas en Chile</span>
          </div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Consultor IA de Fallas, Diagnóstico & Herramientas</span>
            <span className="text-[10px] bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30 px-2 py-0.5 rounded-full font-mono">
              Gemini API
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Consulta fallas complejas en terreno, descubre qué herramientas necesitas y qué hacer si no las tienes a mano.
          </p>
        </div>

        {/* User Session Chip */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setIsAccountModalOpen(true)}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-xl text-xs font-semibold shadow transition-all"
            title="Cambiar cuenta de usuario / Gemini API Key"
          >
            <User className="w-3.5 h-3.5 text-fuchsia-400" />
            <div className="text-left">
              <div className="text-[10px] text-slate-400 leading-none">Cuenta Activa:</div>
              <div className="font-bold text-white text-xs truncate max-w-[150px]">
                {currentUser.email || 'ineovolt@gmail.com'}
              </div>
            </div>
            <span className="text-[10px] bg-fuchsia-600/30 text-fuchsia-300 px-1.5 py-0.5 rounded font-mono ml-1">
              Cambiar
            </span>
          </button>
        </div>
      </div>

      {/* Main Grid: Form & Templates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Form Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Quick Preset Selector Chips */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3 shadow-md">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-fuchsia-400" />
              <span>Plantillas Rápidas de Fallas Comunes en Terreno</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {commonFaultTemplates.map((tpl, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectTemplate(tpl)}
                  className="text-left bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-fuchsia-500/50 p-3 rounded-xl transition-all group space-y-1"
                >
                  <div className="text-xs font-bold text-slate-200 group-hover:text-fuchsia-300 truncate">
                    {tpl.title}
                  </div>
                  <div className="text-[11px] text-slate-400 line-clamp-2">
                    {tpl.desc}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Diagnostic Query Form */}
          <form onSubmit={handleRunDiagnostic} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-md">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Wrench className="w-4 h-4 text-emerald-400" />
              <span>1. Describe la Falla o Síntoma Eléctrico</span>
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                ¿Qué está ocurriendo en la obra / tablero? *
              </label>
              <textarea
                rows={3}
                required
                value={faultDescription}
                onChange={(e) => setFaultDescription(e.target.value)}
                placeholder="Ejemplo: Salta el diferencial RCD de 30mA cada vez que se enciende el aire acondicionado o cuando llueve. Al bajar C3 no salta..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-400 mb-1">Tipo de Instalación</label>
                <select
                  value={installationType}
                  onChange={(e) => setInstallationType(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                >
                  <option value="Monofásica 220V Residencial">Monofásica 220V Residencial</option>
                  <option value="Monofásica 220V Comercial">Monofásica 220V Comercial</option>
                  <option value="Trifásica 380V Industrial">Trifásica 380V Industrial</option>
                  <option value="Comunidad / Edificio de Departamentos">Comunidad / Edificio</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Notas Adicionales de Contexto</label>
                <input
                  type="text"
                  value={customContext}
                  onChange={(e) => setCustomContext(e.target.value)}
                  placeholder="Ej: Casa antigua con cableado NYA sin tierra"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500"
                />
              </div>
            </div>

            {/* Missing Tools Checklist */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <label className="block text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>¿Qué herramientas NO tienes a mano en este momento?</span>
              </label>
              <p className="text-[11px] text-slate-400">
                Selecciona las herramientas que te faltan. La IA te dirá cómo resolver la falla mediante un método alternativo de descarte metódico.
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {availableMissingToolOptions.map((tool, idx) => {
                  const isChecked = selectedMissingTools.includes(tool);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleMissingTool(tool)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 border ${
                        isChecked
                          ? 'bg-amber-500/20 border-amber-500/50 text-amber-300'
                          : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span>{isChecked ? '✕ No la tengo:' : '+'}</span>
                      <span>{tool}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || !faultDescription.trim()}
                className="w-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" />
                    <span>Consultando con Gemini IA ({currentUser.email || 'ineovolt@gmail.com'})...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Obtener Diagnóstico, Herramientas & Método de Descarte</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Right Column: AI Response Display (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4 min-h-[420px] flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-fuchsia-400" />
                  <span>Dictamen del Consultor IA Gemini</span>
                </h3>

                {analysisResult && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handleCopy}
                      className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs flex items-center gap-1"
                      title="Copiar texto"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={handleShareWhatsApp}
                      className="p-1.5 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 rounded-lg text-xs flex items-center gap-1 border border-emerald-500/30"
                      title="Compartir por WhatsApp"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {loading ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 border-4 border-fuchsia-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="text-xs font-semibold text-slate-300">Analizando física de la falla y normativa SEC...</p>
                  <p className="text-[11px] text-slate-500">Generando diagnóstico, herramientas necesarias y procedimiento seguro de descarte.</p>
                </div>
              ) : analysisResult ? (
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-200 font-mono leading-relaxed whitespace-pre-line overflow-y-auto max-h-[550px] scrollbar-thin">
                  {analysisResult}
                </div>
              ) : (
                <div className="bg-slate-950 p-8 rounded-xl border border-slate-800/80 text-center space-y-3 text-slate-400">
                  <Wrench className="w-10 h-10 text-slate-600 mx-auto" />
                  <h4 className="text-xs font-bold text-slate-300">Aún no has realizado una consulta</h4>
                  <p className="text-[11px] max-w-xs mx-auto">
                    Selecciona una plantilla rápida o describe el problema eléctrico a la izquierda para recibir el dictamen en tiempo real.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Disclaimer */}
            <div className="pt-3 border-t border-slate-800 text-[10px] text-slate-500 flex items-center justify-between">
              <span>IA vinculada a la cuenta: <strong className="text-slate-300">{currentUser.email || 'ineovolt@gmail.com'}</strong></span>
              <span className="font-bold text-emerald-400">Normas RIC SEC</span>
            </div>
          </div>
        </div>
      </div>

      {/* ACCOUNT & GEMINI API KEY SWITCH MODAL */}
      {isAccountModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <User className="w-4 h-4 text-fuchsia-400" />
                <span>Iniciar Sesión / Vincular Cuenta con Gemini IA</span>
              </h3>
              <button
                onClick={() => setIsAccountModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveAccountSwitch} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Correo Electrónico (Cualquier cuenta):</label>
                <input
                  type="email"
                  required
                  placeholder="ejemplo@gmail.com o ineovolt@gmail.com"
                  value={switchEmail}
                  onChange={(e) => setSwitchEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-semibold focus:outline-none focus:border-fuchsia-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Nombre de Usuario / Instalador:</label>
                <input
                  type="text"
                  placeholder="Ej: Camilo Rojas (NEOVOLT)"
                  value={switchName}
                  onChange={(e) => setSwitchName(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold flex items-center gap-1">
                  <Key className="w-3.5 h-3.5 text-amber-400" />
                  <span>Clave API Personal Gemini (Opcional):</span>
                </label>
                <input
                  type="password"
                  placeholder="AIzaSy... (Dejar en blanco para usar la del sistema)"
                  value={customApiKey}
                  onChange={(e) => setCustomApiKey(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-fuchsia-500"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Si no proporcionas una clave, se utilizará la cuota del servidor de NEOVOLT.
                </span>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold py-2.5 rounded-xl shadow transition-all flex items-center justify-center gap-2"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Guardar y Cambiar Cuenta</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsAccountModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2.5 rounded-xl"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
