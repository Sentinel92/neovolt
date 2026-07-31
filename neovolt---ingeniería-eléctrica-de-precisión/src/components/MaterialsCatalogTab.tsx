import React, { useState, useEffect } from 'react';
import { BudgetItem } from '../types';
import { MATERIALS_CATALOG, CatalogCategory } from '../data/materialsCatalog';
import {
  Search,
  Plus,
  Package,
  Edit2,
  Trash2,
  Tag,
  RotateCcw,
  X,
  Save,
  Shield,
  Zap,
  Cable,
  Box,
  Plug,
  ShieldCheck,
  Wrench,
  HardHat,
  ShieldAlert,
  CheckCircle2
} from 'lucide-react';

interface MaterialsCatalogTabProps {
  onAddItemToBudget: (item: BudgetItem) => void;
}

export const MaterialsCatalogTab: React.FC<MaterialsCatalogTabProps> = ({
  onAddItemToBudget,
}) => {
  const [catalog, setCatalog] = useState<CatalogCategory[]>(() => {
    try {
      const saved = localStorage.getItem('neovolt_custom_catalog');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return MATERIALS_CATALOG;
  });

  const [search, setSearch] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('TODAS');
  const [addedItemName, setAddedItemName] = useState<string | null>(null);

  // New Item Modal State
  const [isAddingModalOpen, setIsAddingModalOpen] = useState(false);
  const [newItemCategory, setNewItemCategory] = useState('PROTECCIONES');
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState<number>(5000);
  const [newItemUnit, setNewItemUnit] = useState('unid');
  const [newItemSkuCode, setNewItemSkuCode] = useState('CAT-100200');

  // Editing Item State
  const [editingItemKey, setEditingItemKey] = useState<string | null>(null); // "catIdx-itemIdx"
  const [editPrice, setEditPrice] = useState<number>(0);
  const [editName, setEditName] = useState('');

  // Save to LocalStorage whenever catalog changes
  useEffect(() => {
    try {
      localStorage.setItem('neovolt_custom_catalog', JSON.stringify(catalog));
    } catch (e) {
      console.error(e);
    }
  }, [catalog]);

  const handleAddBudget = (raw: Omit<BudgetItem, 'id'>) => {
    const item: BudgetItem = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      name: raw.name,
      quantity: 1,
      price: raw.price,
      category: raw.category,
      unit: raw.unit,
      skuCode: raw.skuCode || 'SKU-SEC',
    };
    onAddItemToBudget(item);
    setAddedItemName(raw.name);
    setTimeout(() => setAddedItemName(null), 1800);
  };

  const handleCreateNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItemObj: Omit<BudgetItem, 'id'> = {
      name: newItemName,
      price: Number(newItemPrice) || 0,
      category: newItemCategory,
      unit: newItemUnit || 'unid',
      skuCode: newItemSkuCode || 'CAT-MANUAL',
      quantity: 1,
    };

    setCatalog((prev) => {
      const next = [...prev];
      let targetCat = next.find((c) => c.categoryName.toUpperCase().includes(newItemCategory.toUpperCase()));
      if (!targetCat) {
        targetCat = { categoryName: `${newItemCategory} (PERSONALIZADO)`, items: [] };
        next.push(targetCat);
      }
      targetCat.items.unshift(newItemObj);
      return next;
    });

    setIsAddingModalOpen(false);
    setNewItemName('');
  };

  const handleStartEdit = (catIdx: number, itemIdx: number, item: Omit<BudgetItem, 'id'>) => {
    setEditingItemKey(`${catIdx}-${itemIdx}`);
    setEditPrice(item.price);
    setEditName(item.name);
  };

  const handleSaveEdit = (catIdx: number, itemIdx: number) => {
    setCatalog((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next[catIdx].items[itemIdx].price = editPrice;
      next[catIdx].items[itemIdx].name = editName;
      return next;
    });
    setEditingItemKey(null);
  };

  const handleDeleteItem = (catIdx: number, itemIdx: number) => {
    if (!confirm('¿Seguro que deseas eliminar este insumo del catálogo?')) return;
    setCatalog((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      next[catIdx].items.splice(itemIdx, 1);
      return next;
    });
  };

  const handleResetDefaults = () => {
    if (confirm('¿Restablecer el catálogo completo a la lista técnica oficial de referencia Chile?')) {
      setCatalog(MATERIALS_CATALOG);
      localStorage.removeItem('neovolt_custom_catalog');
    }
  };

  // Helper to determine technical vector icon & theme colors based on item properties
  const getItemVisualMeta = (itemName: string, categoryName: string) => {
    const nameLower = itemName.toLowerCase();
    const catLower = categoryName.toLowerCase();

    if (catLower.includes('epp') || nameLower.includes('guante') || nameLower.includes('gafa') || nameLower.includes('casco') || nameLower.includes('careta') || nameLower.includes('calzado') || nameLower.includes('loto') || nameLower.includes('arnés') || nameLower.includes('chaleco')) {
      return {
        icon: HardHat,
        bgGradient: 'from-orange-950/50 via-amber-950/30 to-slate-900',
        borderColor: 'border-orange-500/40',
        iconBg: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
        tagText: 'EPP Y SEGURIDAD',
        isSocket: false,
      };
    }
    if (nameLower.includes('enchufe') || nameLower.includes('módulo') || nameLower.includes('placa') || catLower.includes('módulos')) {
      return {
        icon: Plug,
        bgGradient: 'from-fuchsia-900/40 via-purple-900/30 to-slate-900',
        borderColor: 'border-fuchsia-500/30',
        iconBg: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40',
        tagText: 'MÓDULO 220V',
        isSocket: nameLower.includes('enchufe'),
      };
    }
    if (nameLower.includes('disyuntor') || nameLower.includes('diferencial') || nameLower.includes('dps') || catLower.includes('protecciones') || nameLower.includes('tablero') || nameLower.includes('gabinete')) {
      return {
        icon: Shield,
        bgGradient: 'from-rose-900/40 via-slate-900 to-slate-900',
        borderColor: 'border-rose-500/30',
        iconBg: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
        tagText: 'PROTECCIÓN Y TABLERO',
        isSocket: false,
      };
    }
    if (nameLower.includes('cable') || nameLower.includes('eva') || nameLower.includes('rv-k') || catLower.includes('conductor') || catLower.includes('cables')) {
      return {
        icon: Cable,
        bgGradient: 'from-amber-900/40 via-slate-900 to-slate-900',
        borderColor: 'border-amber-500/30',
        iconBg: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
        tagText: 'CONDUCTOR Y CABLE',
        isSocket: false,
      };
    }
    if (nameLower.includes('tubo') || nameLower.includes('canaleta') || nameLower.includes('emt') || nameLower.includes('pvc') || catLower.includes('canalización') || nameLower.includes('bandeja')) {
      return {
        icon: Box,
        bgGradient: 'from-sky-900/40 via-slate-900 to-slate-900',
        borderColor: 'border-sky-500/30',
        iconBg: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
        tagText: 'CANALIZACIÓN / DUCTO',
        isSocket: false,
      };
    }
    if (nameLower.includes('tierra') || nameLower.includes('cooperweld') || catLower.includes('tierra')) {
      return {
        icon: ShieldCheck,
        bgGradient: 'from-emerald-900/40 via-slate-900 to-slate-900',
        borderColor: 'border-emerald-500/30',
        iconBg: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
        tagText: 'SPT TIERRA PE',
        isSocket: false,
      };
    }

    return {
      icon: Wrench,
      bgGradient: 'from-slate-800/80 via-slate-900 to-slate-900',
      borderColor: 'border-slate-700/50',
      iconBg: 'bg-slate-800 text-slate-300 border-slate-700',
      tagText: 'INSUMO TÉCNICO',
      isSocket: false,
    };
  };

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-fuchsia-400 text-xs font-bold uppercase tracking-widest mb-1.5">
            <Package className="w-4 h-4 text-fuchsia-400" />
            <span>Catálogo Técnico Completo • Materiales Eléctricos, EPP & Precios Chile</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">Catálogo Integral de Insumos & EPP SEC</h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Lista completa de insumos normados, conductores hasta 25mm², tableros hasta 72 módulos, canalizaciones, accesorios y equipos EPP dieléctricos en el mercado chileno.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar (Bticino, Guantes, Cable 25mm, Tubo EMT...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500 transition-all"
            />
          </div>

          <button
            onClick={() => setIsAddingModalOpen(true)}
            className="flex items-center gap-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-extrabold text-xs px-4 py-2 rounded-xl shadow-lg shadow-fuchsia-900/30 transition-all active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>+ Agregar Insumo</span>
          </button>

          <button
            onClick={handleResetDefaults}
            title="Restablecer catálogo por defecto Mercado Chile"
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl transition-all"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
        <button
          onClick={() => setSelectedCategoryFilter('TODAS')}
          className={`text-xs font-bold px-3.5 py-1.5 rounded-xl border transition-all ${
            selectedCategoryFilter === 'TODAS'
              ? 'bg-fuchsia-600 border-fuchsia-400 text-white shadow'
              : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          Todas las Categorías
        </button>
        {catalog.map((cat, idx) => {
          const isSel = selectedCategoryFilter === cat.categoryName;
          return (
            <button
              key={idx}
              onClick={() => setSelectedCategoryFilter(cat.categoryName)}
              className={`text-xs font-bold px-3 py-1.5 rounded-xl border transition-all whitespace-nowrap ${
                isSel
                  ? 'bg-fuchsia-600 border-fuchsia-400 text-white shadow'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {cat.categoryName.split('(')[0].trim()}
            </button>
          );
        })}
      </div>

      {addedItemName && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl flex items-center gap-2 text-emerald-300 text-xs font-semibold animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>¡Agregado con éxito a la cotización: <strong>{addedItemName}</strong>!</span>
        </div>
      )}

      {/* Catalog Display */}
      <div className="space-y-6">
        {catalog.map((cat, catIdx) => {
          if (selectedCategoryFilter !== 'TODAS' && selectedCategoryFilter !== cat.categoryName) {
            return null;
          }

          const filteredItems = cat.items.filter((i) => {
            const code = i.skuCode || '';
            return i.name.toLowerCase().includes(search.toLowerCase()) ||
              code.toLowerCase().includes(search.toLowerCase());
          });

          if (filteredItems.length === 0) return null;

          return (
            <div key={catIdx} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-md">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-xs font-extrabold text-fuchsia-400 uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500"></span>
                  {cat.categoryName}
                </h3>
                <span className="text-[10px] text-slate-500 font-mono font-bold">{filteredItems.length} producto(s)</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredItems.map((item, itemIdx) => {
                  const key = `${catIdx}-${itemIdx}`;
                  const isEditing = editingItemKey === key;
                  const visual = getItemVisualMeta(item.name, cat.categoryName);
                  const ItemIcon = visual.icon;

                  return (
                    <div
                      key={itemIdx}
                      className={`bg-slate-950 border ${visual.borderColor} hover:border-fuchsia-500/60 rounded-2xl p-4 flex flex-col justify-between gap-3 text-xs transition-all shadow hover:shadow-xl relative group`}
                    >
                      {/* Technical Header Box */}
                      <div className={`relative w-full h-24 bg-gradient-to-br ${visual.bgGradient} rounded-xl p-3 flex flex-col justify-between border border-slate-800`}>
                        <div className="flex items-start justify-between">
                          <div className={`p-2 rounded-xl border ${visual.iconBg} shadow-inner`}>
                            <ItemIcon className="w-5 h-5" />
                          </div>

                          <div className="flex flex-col items-end gap-1">
                            {/* Retail Code Badge */}
                            <div className="bg-slate-900/90 text-slate-300 border border-slate-700/80 text-[9px] font-mono font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shadow">
                              <Tag className="w-2.5 h-2.5 text-fuchsia-400" />
                              <span>{item.skuCode || 'SKU-SEC'}</span>
                            </div>

                            <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider font-mono">
                              {visual.tagText}
                            </span>
                          </div>
                        </div>

                        {/* Quick Edit/Delete buttons on hover */}
                        <div className="absolute top-2 right-2 flex gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => handleStartEdit(catIdx, itemIdx, item)}
                            className="p-1.5 bg-slate-900/90 hover:bg-fuchsia-600 text-white rounded-lg border border-slate-700 shadow"
                            title="Editar Insumo"
                          >
                            <Edit2 className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => handleDeleteItem(catIdx, itemIdx)}
                            className="p-1.5 bg-slate-900/90 hover:bg-rose-600 text-white rounded-lg border border-slate-700 shadow"
                            title="Eliminar Insumo"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      {/* Content / Edit Form */}
                      {isEditing ? (
                        <div className="space-y-2 bg-slate-900 p-2.5 rounded-xl border border-fuchsia-500/50 animate-fadeIn">
                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold">Nombre del producto:</label>
                            <input
                              type="text"
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] text-slate-400 font-semibold">Precio CLP ($):</label>
                            <input
                              type="number"
                              value={editPrice}
                              onChange={(e) => setEditPrice(Number(e.target.value))}
                              className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-emerald-400 font-bold"
                            />
                          </div>

                          <div className="flex gap-2 pt-1">
                            <button
                              onClick={() => handleSaveEdit(catIdx, itemIdx)}
                              className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] py-1 rounded flex items-center justify-center gap-1"
                            >
                              <Save className="w-3 h-3" />
                              <span>Guardar</span>
                            </button>
                            <button
                              onClick={() => setEditingItemKey(null)}
                              className="bg-slate-700 hover:bg-slate-600 text-slate-300 font-bold text-[10px] px-2 py-1 rounded"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="font-bold text-white text-xs leading-snug line-clamp-2">
                              {item.name}
                            </div>
                            <div className="text-[10px] text-slate-400 mt-1 flex items-center justify-between">
                              <span>Unidad: <strong className="text-slate-300">{item.unit || 'unid'}</strong></span>
                              <span className="text-emerald-400/90 font-mono text-[9px] font-bold">Mercado Chile</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-900">
                            <div>
                              <div className="text-[9px] text-slate-500 uppercase font-semibold">Precio Referencial</div>
                              <div className="font-extrabold text-emerald-400 text-sm">
                                ${item.price.toLocaleString('es-CL')} <span className="text-[10px] font-normal text-slate-400">CLP</span>
                              </div>
                            </div>

                            <button
                              onClick={() => handleAddBudget(item)}
                              className="flex items-center gap-1 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-[11px] px-3 py-1.5 rounded-xl shadow transition-all active:scale-95"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Cotizar</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add New Item Modal */}
      {isAddingModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-fuchsia-400" />
                <span>Agregar Nuevo Insumo al Catálogo</span>
              </h3>
              <button
                onClick={() => setIsAddingModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateNewItem} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Categoría del Insumo:</label>
                <select
                  value={newItemCategory}
                  onChange={(e) => setNewItemCategory(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-bold focus:outline-none focus:border-fuchsia-500"
                >
                  <option value="EPP Y SEGURIDAD">EPP Y SEGURIDAD VIAL / ELÉCTRICA</option>
                  <option value="PROTECCIONES">PROTECCIONES Y TABLEROS DIN</option>
                  <option value="CONDUCTORES EVA">CONDUCTORES Y CABLES EVA (HASTA 25mm²)</option>
                  <option value="CABLES MULTICONDUCTOR">CABLES MULTICONDUCTOR Y RV-K</option>
                  <option value="CANALIZACIÓN METÁLICA EMT">CANALIZACIÓN METÁLICA EMT Y FITTINGS</option>
                  <option value="TUBERÍA Y CANALIZACIÓN">TUBERÍA Y CANALIZACIÓN PVC/DLP</option>
                  <option value="MÓDULOS Y ARTEFACTOS">MÓDULOS, ENCHUFES Y TOMAS INDUSTRIALES</option>
                  <option value="PUESTA A TIERRA">MALLA Y PUESTA A TIERRA</option>
                  <option value="INSUMOS">INSUMOS Y HERRAMIENTAS</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Nombre del Producto / Marca:</label>
                <input
                  type="text"
                  placeholder="Ej: Guantes Dieléctricos Clase 0 1000V"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Precio CLP ($):</label>
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(Number(e.target.value))}
                    required
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-emerald-400 font-bold focus:outline-none focus:border-fuchsia-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Unidad:</label>
                  <input
                    type="text"
                    placeholder="unid, metro, tira, rollo, par, kit"
                    value={newItemUnit}
                    onChange={(e) => setNewItemUnit(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-fuchsia-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Código SKU / Referencia:</label>
                <input
                  type="text"
                  value={newItemSkuCode}
                  onChange={(e) => setNewItemSkuCode(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-fuchsia-500"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold py-2.5 rounded-xl shadow transition-all"
                >
                  Agregar al Catálogo
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingModalOpen(false)}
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
