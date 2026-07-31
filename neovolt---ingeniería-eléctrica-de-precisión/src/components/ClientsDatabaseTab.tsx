import React, { useState } from 'react';
import { ClientRecord, CustomerDetails } from '../types';
import { Users, Search, Plus, Edit2, Trash2, Check, FileText, Phone, Mail, MapPin, Building, ShieldCheck, UserCheck, ArrowRight } from 'lucide-react';

interface ClientsDatabaseTabProps {
  clients: ClientRecord[];
  setClients: React.Dispatch<React.SetStateAction<ClientRecord[]>>;
  onSelectClientForQuote: (customer: CustomerDetails) => void;
  onSelectClientForReport: (customer: CustomerDetails) => void;
}

export const ClientsDatabaseTab: React.FC<ClientsDatabaseTabProps> = ({
  clients,
  setClients,
  onSelectClientForQuote,
  onSelectClientForReport,
}) => {
  const [search, setSearch] = useState('');
  const [propertyFilter, setPropertyFilter] = useState<string>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<ClientRecord | null>(null);

  // Form State for Add / Edit Modal
  const [formData, setFormData] = useState<Partial<ClientRecord>>({
    name: '',
    rut: '',
    email: '',
    phone: '',
    address: '',
    city: 'Santiago',
    propertyType: 'Residencial',
    notes: '',
  });

  const filteredClients = clients.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.rut.toLowerCase().includes(search.toLowerCase()) ||
      c.address.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = propertyFilter === 'ALL' || c.propertyType === propertyFilter;

    return matchesSearch && matchesFilter;
  });

  const handleOpenAddModal = () => {
    setEditingClient(null);
    setFormData({
      name: '',
      rut: '',
      email: '',
      phone: '+56 9 ',
      address: '',
      city: 'Santiago',
      propertyType: 'Residencial',
      notes: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (client: ClientRecord) => {
    setEditingClient(client);
    setFormData({ ...client });
    setIsModalOpen(true);
  };

  const handleSaveClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address) return;

    if (editingClient) {
      setClients(
        clients.map((c) =>
          c.id === editingClient.id ? ({ ...c, ...formData } as ClientRecord) : c
        )
      );
    } else {
      const newClient: ClientRecord = {
        id: Date.now().toString(),
        name: formData.name || 'Nuevo Cliente',
        rut: formData.rut || '12.345.678-9',
        email: formData.email || '',
        phone: formData.phone || '',
        address: formData.address || '',
        city: formData.city || 'Santiago',
        propertyType: (formData.propertyType as any) || 'Residencial',
        notes: formData.notes || '',
        createdAt: new Date().toLocaleDateString('es-CL'),
      };
      setClients([newClient, ...clients]);
    }

    setIsModalOpen(false);
  };

  const handleDeleteClient = (id: string) => {
    if (window.confirm('¿Está seguro de eliminar este cliente de la base de datos?')) {
      setClients(clients.filter((c) => c.id !== id));
    }
  };

  const convertToCustomerDetails = (c: ClientRecord): CustomerDetails => ({
    id: c.id,
    name: c.name,
    rut: c.rut,
    address: c.address,
    city: c.city,
    phone: c.phone,
    email: c.email,
    emergencyPhone: c.phone,
    propertyType: c.propertyType,
    notes: c.notes,
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-fuchsia-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Users className="w-4 h-4" />
            <span>Módulo CRM • Base de Datos de Clientes Eléctricos</span>
          </div>
          <h2 className="text-xl font-bold text-white">Directorio de Clientes & Proyectos</h2>
          <p className="text-xs text-slate-400 mt-1">
            Gestión centralizada de contactos, RUTs, direcciones de obra y notas de instalaciones para cotizar e informar rápidamente.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-1.5 bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg transition-all shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Agregar Nuevo Cliente</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Buscar por Nombre, RUT, Dirección o Email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-slate-400 font-semibold whitespace-nowrap">Tipo Inmueble:</span>
          <select
            value={propertyFilter}
            onChange={(e) => setPropertyFilter(e.target.value)}
            className="bg-slate-800 border border-slate-700 text-white text-xs font-bold rounded-xl px-3 py-2 focus:outline-none focus:border-fuchsia-500"
          >
            <option value="ALL">Todos ({clients.length})</option>
            <option value="Residencial">Residencial</option>
            <option value="Comercial">Comercial</option>
            <option value="Industrial">Industrial</option>
            <option value="Comunidad">Comunidad / Edificio</option>
          </select>
        </div>
      </div>

      {/* Clients Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClients.map((client) => {
          const customerObj = convertToCustomerDetails(client);

          return (
            <div
              key={client.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 space-y-4 shadow-md flex flex-col justify-between transition-all group"
            >
              <div className="space-y-3">
                {/* Header Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block text-[10px] font-bold text-fuchsia-300 bg-fuchsia-500/10 border border-fuchsia-500/20 px-2 py-0.5 rounded uppercase mb-1">
                      {client.propertyType}
                    </span>
                    <h3 className="font-bold text-white text-base leading-snug group-hover:text-fuchsia-300 transition-colors">
                      {client.name}
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                    RUT: {client.rut}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-fuchsia-400 shrink-0" />
                    <span className="truncate">{client.address}, {client.city}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400">
                    <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{client.phone}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400">
                    <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span className="truncate">{client.email || 'Sin correo registrado'}</span>
                  </div>
                </div>

                {client.notes && (
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 text-[11px] text-slate-400">
                    <strong className="text-slate-300 block mb-0.5">Nota Técnica:</strong>
                    <p className="line-clamp-2">{client.notes}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectClientForQuote(customerObj)}
                    className="flex items-center justify-center gap-1 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-xs py-2 rounded-xl shadow transition-all"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Cotizar</span>
                  </button>

                  <button
                    onClick={() => onSelectClientForReport(customerObj)}
                    className="flex items-center justify-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2 rounded-xl shadow transition-all"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Informe Obra</span>
                  </button>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[10px] text-slate-500 font-mono">Registrado: {client.createdAt}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleOpenEditModal(client)}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
                      title="Editar cliente"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteClient(client.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg"
                      title="Eliminar cliente"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredClients.length === 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 space-y-3">
          <Users className="w-10 h-10 mx-auto text-slate-600" />
          <h3 className="text-base font-bold text-white">No se encontraron clientes</h3>
          <p className="text-xs max-w-sm mx-auto">
            Intente cambiar la búsqueda o agregue un nuevo cliente para guardarlo en la base de datos.
          </p>
        </div>
      )}

      {/* Add / Edit Client Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Building className="w-5 h-5 text-fuchsia-400" />
                <span>{editingClient ? 'Editar Ficha de Cliente' : 'Registrar Nuevo Cliente'}</span>
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold text-sm"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveClient} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-400 mb-1">Nombre Completo / Razón Social *</label>
                <input
                  type="text"
                  required
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                  placeholder="Ej: Inmobiliaria Providencia SpA o Juan Pérez"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">RUT *</label>
                  <input
                    type="text"
                    required
                    value={formData.rut || ''}
                    onChange={(e) => setFormData({ ...formData, rut: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-fuchsia-500"
                    placeholder="12.345.678-9"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Tipo de Inmueble</label>
                  <select
                    value={formData.propertyType || 'Residencial'}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                  >
                    <option value="Residencial">Residencial</option>
                    <option value="Comercial">Comercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Comunidad">Comunidad / Edificio</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Dirección de la Obra *</label>
                <input
                  type="text"
                  required
                  value={formData.address || ''}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                  placeholder="Av. Providencia 1240, Dpto 42"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Comuna / Ciudad</label>
                  <input
                    type="text"
                    value={formData.city || ''}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                    placeholder="Santiago"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-400 mb-1">Teléfono Móvil / WhatsApp</label>
                  <input
                    type="text"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                    placeholder="+56 9 8765 4321"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Correo Electrónico</label>
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                  placeholder="cliente@ejemplo.cl"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-400 mb-1">Notas Técnicas del Tablero / Sitio</label>
                <textarea
                  rows={2}
                  value={formData.notes || ''}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-white focus:outline-none focus:border-fuchsia-500"
                  placeholder="Ej: Tablero embutido en tabique, medidor en nicho exterior, requiere canalización EMT..."
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-4 py-2 rounded-xl"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold px-5 py-2 rounded-xl shadow-lg"
                >
                  Guardar Ficha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
