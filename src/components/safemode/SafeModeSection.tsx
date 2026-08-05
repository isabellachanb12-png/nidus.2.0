'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { ShieldCheck, Bus, PhoneCall, AlertTriangle, Navigation, MapPin, CheckCircle, Info, PlusCircle, X, Send } from 'lucide-react';

// Dynamic import for Leaflet client-only rendering
const MobilityMap = dynamic(() => import('./MobilityMapInner'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[450px] bg-slate-900 rounded-3xl flex flex-col items-center justify-center text-white space-y-3">
      <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-xs font-semibold text-slate-300">Cargando Mapa Interactivo de Mérida...</p>
    </div>
  )
});

interface TrafficAlert {
  id: string;
  zone: string;
  type: string;
  description: string;
  time: string;
}

export const SafeModeSection: React.FC = () => {
  const [trafficAlerts, setTrafficAlerts] = useState<TrafficAlert[]>([
    {
      id: 'ta-1',
      zone: 'Circuito Periférico Norte (Km 28)',
      type: 'Trabajos de Mantenimiento',
      description: 'Reducción a un carril cerca de la salida a Universidad Marista. Usar carril central.',
      time: 'Hace 35 min'
    },
    {
      id: 'ta-2',
      zone: 'Centro Histórico (Calle 60 x 57)',
      type: 'Desvío Temporal Va-y-Ven',
      description: 'Por evento cultural de fin de semana, la ruta Centro se traslada a la Calle 64.',
      time: 'Hace 1 hora'
    }
  ]);

  // Report Alert Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newZone, setNewZone] = useState('');
  const [newType, setNewType] = useState('Desvío de Ruta');
  const [newDescription, setNewDescription] = useState('');

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newZone.trim() || !newDescription.trim()) return;

    const newReport: TrafficAlert = {
      id: `ta-${Date.now()}`,
      zone: newZone.trim(),
      type: newType,
      description: newDescription.trim(),
      time: 'Hace un momento'
    };

    setTrafficAlerts([newReport, ...trafficAlerts]);
    setNewZone('');
    setNewDescription('');
    setIsModalOpen(false);
  };

  const emergencyContacts = [
    { name: 'Emergencias Nacionales', number: '911', desc: 'Atención 24/7 en toda la ciudad' },
    { name: 'Policía Estatal Yucatán (SSP)', number: '999 930 3200', desc: 'Vigilancia y patrullas de camino' },
    { name: 'Soporte Tarjeta Va-y-Ven', number: '072 / 800 000 8300', desc: 'Dudas de recarga y extravío' },
    { name: 'Seguridad Universitaria UADY', number: '999 930 0090', desc: 'Atención especial para alumnos' },
  ];

  return (
    <section id="safemode" className="py-12 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-black uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Seguridad & Transporte Inteligente</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Modo Seguro & Movilidad
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Monitorea rutas del sistema Va-y-Ven, consulta zonas seguras universitarias y reporta incidentes en tiempo real.
            </p>
          </div>

          {/* Action to Report Alert */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-2xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Reportar Incidente en Ruta</span>
          </button>
        </div>

        {/* Top Grid: Interactive Map + Traffic Alerts Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          
          {/* Map Column */}
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400 font-semibold px-1">
              <span className="flex items-center gap-1.5">
                <Navigation className="w-4 h-4 text-amber-400" />
                Mapa Interactivo de Rutas Universitario (Mérida, YUC)
              </span>
              <span className="text-amber-400 font-bold">Línea Punteada: Ruta Va-y-Ven Periférico</span>
            </div>
            
            <MobilityMap />
          </div>

          {/* Traffic & Safety Live Alerts Column */}
          <div className="lg:col-span-4 bg-slate-800/80 rounded-3xl p-6 border border-slate-700/80 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-3">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Reportes Viales & Tráfico</span>
                </h3>
                <span className="bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  En Vivo
                </span>
              </div>

              <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
                {trafficAlerts.map((alert) => (
                  <div key={alert.id} className="p-3.5 bg-slate-900/90 rounded-2xl border border-slate-700/80 text-xs space-y-1">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="font-bold text-amber-400 truncate">{alert.zone}</span>
                      <span className="text-[10px] text-slate-400 shrink-0">{alert.time}</span>
                    </div>
                    <span className="inline-block text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-semibold">
                      {alert.type}
                    </span>
                    <p className="text-slate-300 text-xs mt-1 leading-snug">{alert.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Transport Tip Card */}
            <div className="p-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-400">
                <Bus className="w-4 h-4" />
                <span>¿Viajas de Noche? Usar Noctambus</span>
              </div>
              <p className="text-slate-300 text-[11px]">
                Operan de Jueves a Domingo (11 PM - 5 AM). Las paradas cuentan con alumbrado reforzado y patrullaje constante.
              </p>
            </div>

          </div>

        </div>

        {/* Emergency Contacts Section */}
        <div className="pt-6 border-t border-slate-800">
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 flex items-center gap-2">
            <PhoneCall className="w-4 h-4" />
            <span>Directorios Directos de Emergencia & Seguridad Estudiantil</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {emergencyContacts.map((contact, i) => (
              <div key={i} className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700/60 flex flex-col justify-between space-y-2">
                <div>
                  <h4 className="font-bold text-white text-xs">{contact.name}</h4>
                  <p className="text-[11px] text-slate-400">{contact.desc}</p>
                </div>
                <a
                  href={`tel:${contact.number.replace(/\s+/g, '')}`}
                  className="w-full py-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all border border-slate-700"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{contact.number}</span>
                </a>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Modal for reporting live traffic incident */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-slate-900 text-white rounded-3xl p-6 border border-slate-800 shadow-2xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Reportar Incidente o Desvío en Ruta</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Notifica a tus compañeros sobre desvíos de Va-y-Ven, cierres viales o retrasos.
            </p>

            <form onSubmit={handleCreateReport} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Zona o Calle *</label>
                <input
                  type="text"
                  placeholder="Ej. Salida Periférico Norte hacia Anáhuac"
                  value={newZone}
                  onChange={(e) => setNewZone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Tipo de Incidente</label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Desvío de Ruta">Desvío de Ruta Va-y-Ven</option>
                  <option value="Cierre Vial">Cierre Vial / Obras</option>
                  <option value="Retraso de Autobús">Retraso Prolongado de Autobús</option>
                  <option value="Zona en Reparación">Zona en Reparación</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Detalles del Alerta *</label>
                <textarea
                  rows={3}
                  placeholder="Ej. Están pavimentando el carril derecho. Tomar 15 minutos extra de tiempo."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                  required
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl hover:bg-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded-xl hover:bg-amber-600 flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publicar Alerta</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
