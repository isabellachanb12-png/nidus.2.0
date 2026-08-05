'use client';

import React, { useState, useEffect } from 'react';
import { Bell, AlertTriangle, Bus, School, Newspaper, Info } from 'lucide-react';
import { AlertItem, AlertCategory } from '../../models/Alert';

export const AlertsSection: React.FC = () => {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const params = new URLSearchParams();
        if (selectedCategory !== 'all') params.append('category', selectedCategory);
        const res = await fetch(`/api/alerts?${params.toString()}`);
        const data = await res.json();
        if (data.success) {
          setAlerts(data.alerts);
        }
      } catch (e) {
        console.error('Error fetching alerts:', e);
      }
    };
    fetchAlerts();
  }, [selectedCategory]);

  const categories = [
    { id: 'all', label: 'Todas las Alertas' },
    { id: 'transport', label: 'Rutas & Transporte' },
    { id: 'safety', label: 'Seguridad & Clima' },
    { id: 'university', label: 'Eventos Universitarios' },
  ];

  const getCategoryIcon = (cat: AlertCategory) => {
    switch (cat) {
      case 'transport': return Bus;
      case 'safety': return AlertTriangle;
      case 'university': return School;
      default: return Newspaper;
    }
  };

  return (
    <section id="alerts" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-600 text-xs font-black uppercase tracking-wider mb-1">
              <Bell className="w-4 h-4" />
              <span>Notificaciones & Anuncios en Tiempo Real</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Alertas & Noticias para Estudiantes
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Mantente informado sobre eventos interuniversitarios, avisos meteorológicos y cambios en el transporte público.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === c.id
                    ? 'bg-slate-900 text-amber-400 shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Alerts Timeline List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alerts.map((item) => {
            const Icon = getCategoryIcon(item.category);
            const isUrgent = item.level === 'urgent';
            const isWarning = item.level === 'warning';

            return (
              <div
                key={item.id}
                className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between space-y-4 ${
                  isUrgent
                    ? 'bg-amber-500/10 border-amber-400/40 shadow-sm'
                    : isWarning
                    ? 'bg-amber-50/50 border-amber-200'
                    : 'bg-slate-50 border-slate-200/80'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                      isUrgent
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-900 text-amber-400'
                    }`}>
                      <Icon className="w-3.5 h-3.5" />
                      <span>{item.badgeText || item.category}</span>
                    </span>

                    <span className="text-[11px] font-medium text-slate-400">{item.date}</span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-xs leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-semibold text-slate-500">
                  <span>Fuente: {item.source}</span>
                  <span className="text-amber-600 font-bold">Verificado ✓</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
