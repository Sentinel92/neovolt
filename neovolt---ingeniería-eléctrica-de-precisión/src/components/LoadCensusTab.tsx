import React, { useState } from 'react';
import { RoomData, HighAppliance, RoomDevice } from '../types';
import { KNOWN_DEVICES, searchKnownDevices } from '../data/knownDevices';
import { Plus, Trash2, Search, Lightbulb, Zap, HelpCircle, Sparkles, Flame, Scan, FileUp } from 'lucide-react';
import { PlanScannerModal } from './PlanScannerModal';

interface LoadCensusTabProps {
  rooms: RoomData[];
  highAppliances: HighAppliance[];
  setRooms: React.Dispatch<React.SetStateAction<RoomData[]>>;
  setHighAppliances: React.Dispatch<React.SetStateAction<HighAppliance[]>>;
}

export const LoadCensusTab: React.FC<LoadCensusTabProps> = ({
  rooms,
  highAppliances,
  setRooms,
  setHighAppliances,
}) => {
  const [activeRoomIdForSearch, setActiveRoomIdForSearch] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);

  // Total project power calculation in Watts and kW
  const roomPowerW = rooms.reduce((sum, r) => {
    const devPower = r.devices.reduce((dSum, d) => dSum + d.powerWatts * d.quantity, 0);
    const lightPower = r.lightPoints * 100; // 100W per lighting point base
    const socketPower = r.socketPoints * 150; // 150W per general socket base
    return sum + devPower + lightPower + socketPower;
  }, 0);

  const highAppPowerW = highAppliances.reduce((sum, h) => sum + h.powerWatts, 0);
  const totalPowerKW = (roomPowerW + highAppPowerW) / 1000;

  const handleAddRoom = () => {
    const newRoom: RoomData = {
      id: Date.now().toString(),
      name: `Habitación / Sector ${rooms.length + 1}`,
      lightPoints: 2,
      socketPoints: 3,
      devices: [
        { name: 'Smart TV', powerWatts: 120, quantity: 1 }
      ],
    };
    setRooms([...rooms, newRoom]);
  };

  const handleRemoveRoom = (id: string) => {
    setRooms(rooms.filter((r) => r.id !== id));
  };

  const handleAddHighAppliance = () => {
    const newApp: HighAppliance = {
      id: Date.now().toString(),
      name: 'Horno Eléctrico Empotrado',
      powerWatts: 2800,
      category: 'Cocina',
      socketType: '16A',
      voltage: 220,
    };
    setHighAppliances([...highAppliances, newApp]);
  };

  const handleRemoveHighAppliance = (id: string) => {
    setHighAppliances(highAppliances.filter((h) => h.id !== id));
  };

  const handleAddDeviceToRoom = (roomId: string, name: string, watts: number) => {
    setRooms(
      rooms.map((r) => {
        if (r.id === roomId) {
          return {
            ...r,
            devices: [...r.devices, { name, powerWatts: watts, quantity: 1 }],
          };
        }
        return r;
      })
    );
    setActiveRoomIdForSearch(null);
  };

  const handleRemoveDevice = (roomId: string, devIndex: number) => {
    setRooms(
      rooms.map((r) => {
        if (r.id === roomId) {
          const newDevs = [...r.devices];
          newDevs.splice(devIndex, 1);
          return { ...r, devices: newDevs };
        }
        return r;
      })
    );
  };

  const filteredKnownDevices = searchKnownDevices(searchQuery);

  return (
    <div className="space-y-6">
      {/* Overview Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-fuchsia-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Zap className="w-4 h-4" />
              <span>Etapa 1 • Levantamiento de Cargas Residenciales / Comerciales</span>
            </div>
            <h2 className="text-xl font-bold text-white">Censo de Potencia e Instalación</h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">
              Ingresa los ambientes, centros de alumbrado, enchufes y equipos de alta potencia. El sistema armará el tablero de distribucion y las protecciones según la reglamentación SEC (RIC N°10).
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlanModalOpen(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:from-fuchsia-500 hover:to-indigo-500 text-white text-xs font-bold px-3.5 py-2 rounded-xl shadow-lg transition-all active:scale-95"
            >
              <Scan className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>Cargar Plano (Escáner IA)</span>
            </button>

            <div className="bg-slate-800/90 border border-slate-700 p-4 rounded-xl text-right min-w-[180px]">
              <div className="text-xs text-slate-400">Potencia Total Levantada</div>
              <div className="text-2xl font-extrabold text-emerald-400">{totalPowerKW.toFixed(2)} kW</div>
              <div className="text-[10px] text-slate-400 mt-0.5">
                ~{((totalPowerKW * 1000) / 220).toFixed(1)} Amperes (220V)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Habitaciones / Ambientes */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-fuchsia-500"></span>
            1. Consumos por Habitación / Sector (Alumbrado y Enchufes Generales)
          </h3>
          <button
            onClick={handleAddRoom}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-fuchsia-300 border border-fuchsia-500/30 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar Ambiente</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-md space-y-3 relative group"
            >
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={room.name}
                  onChange={(e) =>
                    setRooms(
                      rooms.map((r) => (r.id === room.id ? { ...r, name: e.target.value } : r))
                    )
                  }
                  className="bg-slate-800 border border-slate-700 text-sm font-bold text-white px-2.5 py-1 rounded-lg focus:outline-none focus:border-fuchsia-500 w-full max-w-[240px]"
                />
                <button
                  onClick={() => handleRemoveRoom(room.id)}
                  className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  title="Eliminar ambiente"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Centros de Alumbrado y Enchufes */}
              <div className="grid grid-cols-2 gap-3 bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-medium">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Luces (Centros):</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        setRooms(
                          rooms.map((r) =>
                            r.id === room.id ? { ...r, lightPoints: Math.max(0, r.lightPoints - 1) } : r
                          )
                        )
                      }
                      className="w-5 h-5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-white w-5 text-center">{room.lightPoints}</span>
                    <button
                      onClick={() =>
                        setRooms(
                          rooms.map((r) =>
                            r.id === room.id ? { ...r, lightPoints: r.lightPoints + 1 } : r
                          )
                        )
                      }
                      className="w-5 h-5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-sky-300 font-medium">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Enchufes 10A:</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() =>
                        setRooms(
                          rooms.map((r) =>
                            r.id === room.id ? { ...r, socketPoints: Math.max(0, r.socketPoints - 1) } : r
                          )
                        )
                      }
                      className="w-5 h-5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-white w-5 text-center">{room.socketPoints}</span>
                    <button
                      onClick={() =>
                        setRooms(
                          rooms.map((r) =>
                            r.id === room.id ? { ...r, socketPoints: r.socketPoints + 1 } : r
                          )
                        )
                      }
                      className="w-5 h-5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Devices in Room */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
                  <span>Artefactos Fijos / Conocidos:</span>
                  <button
                    onClick={() => {
                      setActiveRoomIdForSearch(room.id);
                      setSearchQuery('');
                    }}
                    className="text-[11px] text-fuchsia-400 hover:text-fuchsia-300 font-bold flex items-center gap-1"
                  >
                    <Search className="w-3 h-3" />
                    <span>Buscar Base Web</span>
                  </button>
                </div>

                {room.devices.map((dev, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-slate-800/80 p-2 rounded-lg text-xs">
                    <input
                      type="text"
                      value={dev.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRooms(
                          rooms.map((r) => {
                            if (r.id === room.id) {
                              const devs = [...r.devices];
                              devs[idx].name = val;
                              return { ...r, devices: devs };
                            }
                            return r;
                          })
                        );
                      }}
                      className="bg-transparent text-slate-200 font-medium focus:outline-none w-full"
                    />
                    <div className="flex items-center gap-1 bg-slate-900 px-2 py-0.5 rounded text-emerald-400 font-bold">
                      <input
                        type="number"
                        value={dev.powerWatts}
                        onChange={(e) => {
                          const val = Number(e.target.value) || 0;
                          setRooms(
                            rooms.map((r) => {
                              if (r.id === room.id) {
                                const devs = [...r.devices];
                                devs[idx].powerWatts = val;
                                return { ...r, devices: devs };
                              }
                              return r;
                            })
                          );
                        }}
                        className="w-14 bg-transparent text-right focus:outline-none"
                      />
                      <span>W</span>
                    </div>
                    <button
                      onClick={() => handleRemoveDevice(room.id, idx)}
                      className="text-slate-500 hover:text-rose-400"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Cargas Pesadas Dedicadas (> 1500W exige circuito exclusivo según RIC N°10) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Flame className="w-4 h-4 text-amber-500" />
              2. Cargas Especiales / Pesadas Dedicadas (&gt; 1500W - RIC N°10)
            </h3>
            <p className="text-xs text-slate-400">
              Cargas como Hornos, Inducción, Clima o Wallbox requieren circuito independiente exclusivo de alta corriente.
            </p>
          </div>
          <button
            onClick={handleAddHighAppliance}
            className="flex items-center gap-1.5 bg-fuchsia-600 hover:bg-fuchsia-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Agregar Carga Pesada</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {highAppliances.map((app) => (
            <div
              key={app.id}
              className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl flex items-center justify-between gap-3"
            >
              <div className="space-y-1.5 flex-1">
                <input
                  type="text"
                  value={app.name}
                  onChange={(e) =>
                    setHighAppliances(
                      highAppliances.map((h) => (h.id === app.id ? { ...h, name: e.target.value } : h))
                    )
                  }
                  className="bg-slate-800 border border-slate-700 text-xs font-bold text-white px-2 py-1 rounded w-full"
                />
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded text-xs text-emerald-400 font-bold border border-slate-700">
                    <input
                      type="number"
                      value={app.powerWatts}
                      onChange={(e) =>
                        setHighAppliances(
                          highAppliances.map((h) =>
                            h.id === app.id ? { ...h, powerWatts: Number(e.target.value) || 0 } : h
                          )
                        )
                      }
                      className="w-16 bg-transparent text-right focus:outline-none"
                    />
                    <span>W</span>
                  </div>

                  <select
                    value={app.socketType}
                    onChange={(e) =>
                      setHighAppliances(
                        highAppliances.map((h) =>
                          h.id === app.id
                            ? { ...h, socketType: e.target.value as any }
                            : h
                        )
                      )
                    }
                    className="bg-slate-800 border border-slate-700 text-[11px] font-semibold text-slate-300 px-2 py-1 rounded"
                  >
                    <option value="16A">Enchufe 16A</option>
                    <option value="10A">Enchufe 10A</option>
                    <option value="Conexión Directa">Conexión Directa</option>
                  </select>
                </div>
              </div>

              <button
                onClick={() => handleRemoveHighAppliance(app.id)}
                className="text-slate-500 hover:text-rose-400 p-2"
                title="Eliminar carga"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Appliance Database Search Modal */}
      {activeRoomIdForSearch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Search className="w-4 h-4 text-fuchsia-400" />
                Base de Potencias de Artefactos (Chile)
              </h4>
              <button
                onClick={() => setActiveRoomIdForSearch(null)}
                className="text-slate-400 hover:text-white text-xs"
              >
                Cerrar
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Ej. Aire Acondicionado, Smart TV, Microondas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-800 border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-fuchsia-500"
              />
            </div>

            <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
              {filteredKnownDevices.map((item, i) => (
                <div
                  key={i}
                  className="bg-slate-800/80 hover:bg-slate-800 p-2.5 rounded-lg flex items-center justify-between gap-2 text-xs transition-colors"
                >
                  <div>
                    <div className="font-semibold text-white">{item.name}</div>
                    <div className="text-[10px] text-slate-400">{item.cat}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-emerald-400">{item.watts} W</span>
                    <button
                      onClick={() => handleAddDeviceToRoom(activeRoomIdForSearch, item.name, item.watts)}
                      className="bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-[11px] px-2.5 py-1 rounded shadow"
                    >
                      + Añadir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Plan Scanner AI Modal */}
      <PlanScannerModal
        isOpen={isPlanModalOpen}
        onClose={() => setIsPlanModalOpen(false)}
        onApplyPlanToCensus={(extractedRooms, extractedAppliances) => {
          setRooms([...rooms, ...extractedRooms]);
          setHighAppliances([...highAppliances, ...extractedAppliances]);
        }}
      />
    </div>
  );
};
