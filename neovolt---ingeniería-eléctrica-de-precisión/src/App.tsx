import React, { useState, useEffect } from 'react';
import { UserSession, RoomData, HighAppliance, BudgetItem, CustomerDetails, ContractorConfig, WorkReportData, ClientRecord, CustomProtectionSpecs } from './types';
import { HeaderNavbar } from './components/HeaderNavbar';
import { LoginModal } from './components/LoginModal';
import { LoadCensusTab } from './components/LoadCensusTab';
import { ClientsDatabaseTab } from './components/ClientsDatabaseTab';
import { InstallerProfileTab } from './components/InstallerProfileTab';
import { BoardAssemblerTab } from './components/BoardAssemblerTab';
import { SingleLineDiagramTab } from './components/SingleLineDiagramTab';
import { PhysicalBoardSimulationTab } from './components/PhysicalBoardSimulationTab';
import { CotizadorTab } from './components/CotizadorTab';
import { WorkReportTab } from './components/WorkReportTab';
import { MaterialsCatalogTab } from './components/MaterialsCatalogTab';
import { RicNormsTab } from './components/RicNormsTab';
import { AiDiagnosticConsultantTab } from './components/AiDiagnosticConsultantTab';
import { Te1DeclarationTab } from './components/Te1DeclarationTab';
import { Zap, Users, Cpu, ShieldCheck, CheckCircle2, UserCheck, Smartphone, X, Cloud, GraduationCap } from 'lucide-react';

export default function App() {
  // User Authentication State
  const [user, setUser] = useState<UserSession>({
    email: 'ineovolt@gmail.com',
    name: 'Ing. Camilo Rojas',
    secNumber: 'SEC-84291-CL',
    isLoggedIn: true,
    role: 'engineer',
    professionalTitle: 'Ingeniero en Electricidad y Automatización Industrial',
  });

  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('census');

  // Cloud Sync & PWA Install State
  const [isCloudSyncing, setIsCloudSyncing] = useState(false);
  const [lastCloudSyncTime, setLastCloudSyncTime] = useState<string | null>(() => {
    return localStorage.getItem('neovolt_last_cloud_sync');
  });
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPwaInstallGuide, setShowPwaInstallGuide] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      setShowPwaInstallGuide(true);
    }
  };

  // Initial Sample Clients Database
  const initialClients: ClientRecord[] = [
    {
      id: 'c1',
      name: 'Inmobiliaria Providencia SpA',
      rut: '76.543.210-K',
      email: 'proyectos@providenciaspa.cl',
      phone: '+56 9 8765 4321',
      address: 'Av. Providencia 1240, Dpto 42',
      city: 'Providencia',
      propertyType: 'Comercial',
      notes: 'Tablero TDA embutido, requiere aumento de capacidad y cambio a protecciones diferenciales 30mA Clase A.',
      createdAt: '15/05/2026',
    },
    {
      id: 'c2',
      name: 'Comunidad Edificio San Cristóbal',
      rut: '65.123.456-7',
      email: 'administracion@sancristobal.cl',
      phone: '+56 9 9123 4567',
      address: 'Pedro de Valdivia 850',
      city: 'Providencia',
      propertyType: 'Comunidad',
      notes: 'Tablero de Fuerza Bombas de Agua y Alumbrado Pasillos. Inspección previa SEC solicitada.',
      createdAt: '20/06/2026',
    },
    {
      id: 'c3',
      name: 'Juan Pérez Ovalle',
      rut: '15.482.910-3',
      email: 'juan.perez@ejemplo.cl',
      phone: '+56 9 7654 3210',
      address: 'Pasaje El Roble 452',
      city: 'Maipú',
      propertyType: 'Residencial',
      notes: 'Casa habitación, cambio de tablero de madera antiguo a gabinete DIN ignífugo con IGA y DPS.',
      createdAt: '02/07/2026',
    },
  ];

  // Saved Clients state
  const [clients, setClients] = useState<ClientRecord[]>(() => {
    const local = localStorage.getItem('neovolt_clients');
    return local ? JSON.parse(local) : initialClients;
  });

  useEffect(() => {
    localStorage.setItem('neovolt_clients', JSON.stringify(clients));
  }, [clients]);

  // Electrical Project State
  const [rooms, setRooms] = useState<RoomData[]>([
    {
      id: '1',
      name: 'Dormitorio Principal',
      lightPoints: 2,
      socketPoints: 3,
      devices: [
        { name: 'Smart TV 55"', powerWatts: 120, quantity: 1 },
        { name: 'Notebook / Laptop', powerWatts: 85, quantity: 1 },
      ],
    },
    {
      id: '2',
      name: 'Estar / Living Comedor',
      lightPoints: 3,
      socketPoints: 5,
      devices: [
        { name: 'Consola Videojuegos (PS5)', powerWatts: 210, quantity: 1 },
        { name: 'PC Gaming / Escritorio', powerWatts: 450, quantity: 1 },
      ],
    },
    {
      id: '3',
      name: 'Cocina & Logia',
      lightPoints: 2,
      socketPoints: 4,
      devices: [
        { name: 'Refrigerador No-Frost A+', powerWatts: 250, quantity: 1 },
        { name: 'Microondas 25L', powerWatts: 1200, quantity: 1 },
        { name: 'Hervidor Eléctrico 1.7L', powerWatts: 1800, quantity: 1 },
      ],
    },
  ]);

  const [highAppliances, setHighAppliances] = useState<HighAppliance[]>([
    {
      id: 'h1',
      name: 'Horno Eléctrico Empotrado',
      powerWatts: 2800,
      category: 'Cocina',
      socketType: '16A',
      voltage: 220,
    },
    {
      id: 'h2',
      name: 'Encimera Inducción 4 Platos',
      powerWatts: 7200,
      category: 'Cocina',
      socketType: 'Conexión Directa',
      voltage: 220,
    },
  ]);

  // Feeder Specs
  const [feederLength, setFeederLength] = useState(20);
  const [isThreePhase, setIsThreePhase] = useState(false);
  const [feederWireSection, setFeederWireSection] = useState(4.0);

  // Custom Protections & Component Specs from Single Line Diagram
  const [customProtectionSpecs, setCustomProtectionSpecs] = useState<CustomProtectionSpecs>({
    iga: {
      amps: 25,
      curve: 'Curva C',
      breakingCapacity: '6kA',
      poles: '1x',
    },
    dps: {
      voltage: '275V',
      dischargeCurrent: '20kA',
    },
    rcds: {
      1: { amps: 25, sensitivity: '30mA', classType: 'Clase AC' },
      2: { amps: 40, sensitivity: '30mA', classType: 'Clase AC' },
      3: { amps: 40, sensitivity: '30mA', classType: 'Clase AC' },
    },
    circuitBreakers: {},
  });

  // Helper to synchronize customized diagram protections into budgetItems
  const handleSyncProtectionsToBudget = (specs: CustomProtectionSpecs) => {
    const igaPoles = specs.iga?.poles || (isThreePhase ? '3x' : '1x');
    const igaAmps = specs.iga?.amps || 25;
    const igaCurve = specs.iga?.curve || 'Curva C';
    const igaBreak = specs.iga?.breakingCapacity || '6kA';

    let igaPrice = 5990;
    if (igaAmps >= 40) igaPrice = 9990;
    if (igaPoles === '3x') igaPrice = 24990;

    const newProtectionItems: BudgetItem[] = [
      {
        id: 'prot_iga',
        name: `Disyuntor ${igaPoles === '3x' ? 'Trifásico' : 'Monofásico'} Bticino ${igaPoles}${igaAmps}A ${igaBreak} ${igaCurve} (IGA General)`,
        quantity: 1,
        price: igaPrice,
        category: 'PROTECCIONES',
        unit: 'unid',
        skuCode: 'CAT-IGA-SEC',
        imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&auto=format&fit=crop&q=60',
      },
      {
        id: 'prot_dps',
        name: `Protector de Sobretensión Transitoria DPS ${specs.dps?.voltage || '275V'} ${specs.dps?.dischargeCurrent || '20kA'} (Sobretensión Cat. II)`,
        quantity: 1,
        price: 24990,
        category: 'PROTECCIONES',
        unit: 'unid',
        skuCode: 'CAT-DPS-SEC',
        imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300&auto=format&fit=crop&q=60',
      },
    ];

    // RCDs
    Object.entries(specs.rcds || {}).forEach(([rcdNum, rcd]) => {
      let rcdPrice = 19990;
      if (rcd.amps >= 40) rcdPrice = 22990;
      if (rcd.classType.includes('Superinmunizado') || rcd.classType.includes('Clase A')) rcdPrice = 38990;

      newProtectionItems.push({
        id: `prot_rcd_${rcdNum}`,
        name: `Interruptor Diferencial Bticino 2x${rcd.amps}A ${rcd.sensitivity} ${rcd.classType} (RCD #${rcdNum})`,
        quantity: 1,
        price: rcdPrice,
        category: 'PROTECCIONES',
        unit: 'unid',
        skuCode: `CAT-RCD-${rcdNum}`,
        imageUrl: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=300&auto=format&fit=crop&q=60',
      });
    });

    // Circuit Breakers
    Object.entries(specs.circuitBreakers || {}).forEach(([code, cb]) => {
      let cbPrice = 5990;
      if (cb.amps >= 20) cbPrice = 6490;
      if (cb.amps >= 25) cbPrice = 6990;
      if (cb.amps >= 32) cbPrice = 7490;

      newProtectionItems.push({
        id: `prot_cb_${code}`,
        name: `Disyuntor Monofásico Bticino 1x${cb.amps}A ${cb.breakingCapacity} ${cb.curve} (${code}: ${cb.customName || 'Circuito'})`,
        quantity: 1,
        price: cbPrice,
        category: 'PROTECCIONES',
        unit: 'unid',
        skuCode: `CAT-CB-${code}`,
        imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&auto=format&fit=crop&q=60',
      });
    });

    setBudgetItems((prev) => {
      const remaining = prev.filter((item) => item.category !== 'PROTECCIONES');
      return [...remaining, ...newProtectionItems];
    });
  };

  // Budget Items
  const [budgetItems, setBudgetItems] = useState<BudgetItem[]>([
    { id: 'b1', name: 'Disyuntor Monofásico 1x16A 6kA Curva C', quantity: 2, price: 5990, category: 'PROTECCIONES' },
    { id: 'b2', name: 'Diferencial 2x25A 30mA Clase AC', quantity: 1, price: 19990, category: 'PROTECCIONES' },
    { id: 'b3', name: 'Protector de Sobretensión DPS 275V 20kA', quantity: 1, price: 24990, category: 'PROTECCIONES' },
    { id: 'b4', name: 'Tablero Eléctrico Embutido 18 Módulos IP40', quantity: 1, price: 24990, category: 'PROTECCIONES' },
    { id: 'b5', name: 'Tubo Flexible PVC Corrugado 25mm (Rollo 25m)', quantity: 1, price: 14990, category: 'CANALIZACIÓN' },
    { id: 'b6', name: 'Cable EVA 2.5mm² Azul (Metro)', quantity: 30, price: 690, category: 'CONDUCTORES' },
    { id: 'b7', name: 'Cable EVA 2.5mm² Blanco (Metro)', quantity: 30, price: 690, category: 'CONDUCTORES' },
    { id: 'b8', name: 'Cable EVA 2.5mm² Verde (Metro)', quantity: 30, price: 690, category: 'CONDUCTORES' },
  ]);

  // Customer Details
  const [customer, setCustomer] = useState<CustomerDetails>({
    name: 'Juan Pérez Ovalle',
    rut: '15.482.910-3',
    address: 'Av. Providencia 1240, Santiago',
    city: 'Providencia',
    phone: '+56 9 8765 4321',
    email: 'cliente.providencia@ejemplo.cl',
    emergencyPhone: '+56 9 1234 5678',
    propertyType: 'Residencial',
  });

  // Contractor / Installer Profile
  const [contractor, setContractor] = useState<ContractorConfig>(() => {
    const local = localStorage.getItem('neovolt_contractor');
    if (local) return JSON.parse(local);
    return {
      senderEmail: 'ineovolt@gmail.com',
      companyName: 'NEOVOLT - Ingeniería Eléctrica de Precisión',
      installerName: 'Camilo Rojas',
      secLicense: 'SEC-84291-CL',
      secClass: 'Clase A (Alta y Baja Tensión)',
      rut: '76.892.410-5',
      phone: '+56 9 9876 5432',
      address: 'Av. Andrés Bello 2233, Providencia, Santiago',
      bankDetails: {
        bankName: 'Banco de Chile',
        accountType: 'Cuenta Corriente',
        accountNumber: '123-45678-00',
        holderName: 'NEOVOLT SpA',
        holderRut: '76.892.410-5',
        emailForNotify: 'ineovolt@gmail.com',
      },
    };
  });

  useEffect(() => {
    localStorage.setItem('neovolt_contractor', JSON.stringify(contractor));
  }, [contractor]);

  // Work Report Data
  const [workReport, setWorkReport] = useState<WorkReportData>({
    clientName: customer.name,
    address: customer.address,
    briefNotes: 'Normalización e instalación de Tablero TDA 18M, canalización EMT/PVC Conduit, protecciones diferenciales 30mA y medición de puesta a tierra.',
    generatedAiReport: '',
    photoPaths: [],
    testResults: {
      isolationMOhms: 50,
      earthResistanceOhms: 12.4,
      rcdTripTimeMs: 22,
    },
  });

  // Save to Cloud Function
  const handleSaveToCloud = async () => {
    if (!user.email) return;
    setIsCloudSyncing(true);
    try {
      const payload = {
        user,
        clients,
        rooms,
        highAppliances,
        feederLength,
        isThreePhase,
        feederWireSection,
        budgetItems,
        customer,
        contractor,
        workReport,
        savedAt: new Date().toISOString(),
      };

      const res = await fetch('/api/cloud-sync/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: user.email, data: payload }),
      });

      const data = await res.json();
      if (data.success) {
        const now = new Date().toISOString();
        setLastCloudSyncTime(now);
        localStorage.setItem('neovolt_last_cloud_sync', now);
      }
    } catch (err) {
      console.error('Error al respaldar en la nube:', err);
    } finally {
      setIsCloudSyncing(false);
    }
  };

  // Load from Cloud Function
  const handleLoadFromCloud = async () => {
    if (!user.email) return;
    setIsCloudSyncing(true);
    try {
      const res = await fetch(`/api/cloud-sync/load?email=${encodeURIComponent(user.email)}`);
      const result = await res.json();
      if (result.found && result.data) {
        const d = result.data;
        if (d.clients) setClients(d.clients);
        if (d.rooms) setRooms(d.rooms);
        if (d.highAppliances) setHighAppliances(d.highAppliances);
        if (d.budgetItems) setBudgetItems(d.budgetItems);
        if (d.contractor) setContractor(d.contractor);
        if (d.customer) setCustomer(d.customer);
        if (d.workReport) setWorkReport(d.workReport);
        if (d.feederLength) setFeederLength(d.feederLength);
        if (d.isThreePhase !== undefined) setIsThreePhase(d.isThreePhase);
        if (d.feederWireSection) setFeederWireSection(d.feederWireSection);
        if (result.updatedAt) {
          setLastCloudSyncTime(result.updatedAt);
          localStorage.setItem('neovolt_last_cloud_sync', result.updatedAt);
        }
      } else {
        await handleSaveToCloud();
      }
    } catch (err) {
      console.error('Error al cargar datos de la nube:', err);
    } finally {
      setIsCloudSyncing(false);
    }
  };

  // Auto load from cloud on mount or login
  useEffect(() => {
    if (user.isLoggedIn && user.email) {
      handleLoadFromCloud();
    }
  }, [user.email]);

  const handleAddItemToBudget = (item: BudgetItem) => {
    setBudgetItems((prev) => [...prev, item]);
  };

  const handleSelectClientForQuote = (selectedCustomer: CustomerDetails) => {
    setCustomer(selectedCustomer);
    setActiveTab('quote');
  };

  const handleSelectClientForReport = (selectedCustomer: CustomerDetails) => {
    setCustomer(selectedCustomer);
    setWorkReport((prev) => ({
      ...prev,
      clientName: selectedCustomer.name,
      address: selectedCustomer.address,
    }));
    setActiveTab('report');
  };

  const handleLogout = () => {
    setUser({
      email: '',
      name: '',
      secNumber: '',
      isLoggedIn: false,
      role: 'installer',
    });
  };

  const handleImportMaterialsToQuote = (items: BudgetItem[]) => {
    setBudgetItems(items);
    setActiveTab('quote');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-fuchsia-500 selection:text-white">
      {/* Header Navbar */}
      <HeaderNavbar
        user={user}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        customLogoUrl={contractor.customLogoUrl}
        isSecCertified={contractor.isSecCertified}
        onSaveToCloud={handleSaveToCloud}
        onLoadFromCloud={handleLoadFromCloud}
        onInstallApp={handleInstallApp}
        isCloudSyncing={isCloudSyncing}
        lastCloudSyncTime={lastCloudSyncTime}
      />

      {/* PWA Install Instructions Modal */}
      {showPwaInstallGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl relative space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-fuchsia-400 font-bold text-sm">
                <Smartphone className="w-5 h-5" />
                <span>Instalar App en tu Celular</span>
              </div>
              <button
                onClick={() => setShowPwaInstallGuide(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-300">
              <p className="leading-relaxed">
                Para anclar NEOVOLT a la pantalla de inicio de tu teléfono móvil y usarla como una aplicación nativa:
              </p>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <span>🤖 En Android (Google Chrome / Edge):</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-400">
                  <li>Toca el menú de 3 puntos (⋮) en la esquina superior derecha.</li>
                  <li>Selecciona <strong className="text-fuchsia-300">"Instalar aplicación"</strong> o <strong className="text-fuchsia-300">"Agregar a la pantalla principal"</strong>.</li>
                  <li>Confirma y verás el ícono de la app en tu teléfono.</li>
                </ol>
              </div>

              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <span>🍎 En iPhone / iPad (Safari):</span>
                </div>
                <ol className="list-decimal list-inside space-y-1 text-slate-400">
                  <li>Toca el botón <strong className="text-fuchsia-300">Compartir</strong> (el cuadrado con la flecha hacia arriba).</li>
                  <li>Desplázate hacia abajo y selecciona <strong className="text-fuchsia-300">"Agregar a inicio"</strong>.</li>
                  <li>Toca "Agregar" arriba a la derecha.</li>
                </ol>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowPwaInstallGuide(false)}
                className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow transition-all"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 pb-20 sm:pb-6 space-y-6">
        {activeTab === 'census' && (
          <LoadCensusTab
            rooms={rooms}
            highAppliances={highAppliances}
            setRooms={setRooms}
            setHighAppliances={setHighAppliances}
          />
        )}

        {activeTab === 'crm' && (
          <ClientsDatabaseTab
            clients={clients}
            setClients={setClients}
            onSelectClientForQuote={handleSelectClientForQuote}
            onSelectClientForReport={handleSelectClientForReport}
          />
        )}

        {activeTab === 'profile' && (
          <InstallerProfileTab
            contractor={contractor}
            setContractor={setContractor}
            user={user}
            setUser={setUser}
            onSaveToCloud={handleSaveToCloud}
            onLoadFromCloud={handleLoadFromCloud}
            onInstallApp={handleInstallApp}
            isCloudSyncing={isCloudSyncing}
            lastCloudSyncTime={lastCloudSyncTime}
          />
        )}

        {activeTab === 'diagnostic' && (
          <AiDiagnosticConsultantTab
            isSecCertified={contractor.isSecCertified}
            currentUser={user}
            onUpdateUserSession={setUser}
          />
        )}

        {activeTab === 'assembler' && (
          <BoardAssemblerTab
            rooms={rooms}
            highAppliances={highAppliances}
            feederLength={feederLength}
            setFeederLength={setFeederLength}
            isThreePhase={isThreePhase}
            setIsThreePhase={setIsThreePhase}
            feederWireSection={feederWireSection}
            setFeederWireSection={setFeederWireSection}
            onImportMaterialsToQuote={handleImportMaterialsToQuote}
          />
        )}

        {activeTab === 'singleline' && (
          <SingleLineDiagramTab
            rooms={rooms}
            highAppliances={highAppliances}
            feederLength={feederLength}
            setFeederLength={setFeederLength}
            isThreePhase={isThreePhase}
            feederWireSection={feederWireSection}
            setFeederWireSection={setFeederWireSection}
            customProtectionSpecs={customProtectionSpecs}
            onUpdateProtectionSpecs={(updated) => {
              setCustomProtectionSpecs(updated);
              handleSyncProtectionsToBudget(updated);
            }}
            onSyncToBudget={(specs) => {
              handleSyncProtectionsToBudget(specs || customProtectionSpecs);
            }}
          />
        )}

        {activeTab === 'physical' && (
          <PhysicalBoardSimulationTab
            rooms={rooms}
            highAppliances={highAppliances}
            isThreePhase={isThreePhase}
            customProtectionSpecs={customProtectionSpecs}
            onExportWiresToBudget={(items) => {
              setBudgetItems((prev) => [...prev, ...items]);
              setActiveTab('quote');
            }}
          />
        )}

        {activeTab === 'quote' && (
          <CotizadorTab
            items={budgetItems}
            setItems={setBudgetItems}
            customer={customer}
            setCustomer={setCustomer}
            contractor={contractor}
            setContractor={setContractor}
            rooms={rooms}
            highAppliances={highAppliances}
          />
        )}

        {activeTab === 'report' && (
          <WorkReportTab
            reportData={workReport}
            setReportData={setWorkReport}
            customer={customer}
            contractor={contractor}
            rooms={rooms}
            highAppliances={highAppliances}
          />
        )}

        {activeTab === 'catalog' && (
          <MaterialsCatalogTab onAddItemToBudget={handleAddItemToBudget} />
        )}

        {activeTab === 'norms' && <RicNormsTab />}

        {activeTab === 'te1' && (
          <Te1DeclarationTab
            user={user}
            rooms={rooms}
            highAppliances={highAppliances}
            feederLength={feederLength}
            isThreePhase={isThreePhase}
          />
        )}
      </main>

      {/* Mobile Bottom Thumb Navigation Bar (Only on smartphones) */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-2 py-1.5 flex items-center justify-around text-[10px] text-slate-400 print:hidden">
        <button
          onClick={() => setActiveTab('census')}
          className={`flex flex-col items-center gap-0.5 p-1 ${
            activeTab === 'census' ? 'text-fuchsia-400 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Censo</span>
        </button>

        <button
          onClick={() => setActiveTab('diagnostic')}
          className={`flex flex-col items-center gap-0.5 p-1 relative ${
            activeTab === 'diagnostic' ? 'text-fuchsia-400 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <Cpu className="w-4 h-4" />
          <span>Consultor IA</span>
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-fuchsia-500 animate-pulse"></span>
        </button>

        <button
          onClick={() => setActiveTab('assembler')}
          className={`flex flex-col items-center gap-0.5 p-1 ${
            activeTab === 'assembler' ? 'text-fuchsia-400 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Tablero</span>
        </button>

        <button
          onClick={() => setActiveTab('quote')}
          className={`flex flex-col items-center gap-0.5 p-1 ${
            activeTab === 'quote' ? 'text-fuchsia-400 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Cotizar</span>
        </button>

        <button
          onClick={() => setActiveTab('crm')}
          className={`flex flex-col items-center gap-0.5 p-1 ${
            activeTab === 'crm' ? 'text-fuchsia-400 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Clientes</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-0.5 p-1 ${
            activeTab === 'profile' ? 'text-fuchsia-400 font-bold' : 'hover:text-slate-200'
          }`}
        >
          <UserCheck className="w-4 h-4" />
          <span>Perfil</span>
        </button>
      </nav>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={(session) => {
          setUser(session);
          setContractor((prev) => ({ ...prev, senderEmail: session.email }));
        }}
      />

      {/* Footer */}
      <footer className="print:hidden border-t border-slate-800/80 bg-slate-900/60 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>NEOVOLT &copy; {new Date().getFullYear()} • Ingeniería Eléctrica de Precisión</span>
          <span className="text-slate-400">Normativa Superintendencia de Electricidad y Combustibles (SEC Chile)</span>
        </div>
      </footer>
    </div>
  );
}
