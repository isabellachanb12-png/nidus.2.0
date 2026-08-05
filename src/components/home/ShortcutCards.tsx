'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Compass, ShieldCheck, Users, ArrowUpRight, Star, MapPin, MessageSquare, Bus } from 'lucide-react';

interface ShortcutCardsProps {
  onSelectSection?: (sectionId: string) => void;
}

export const ShortcutCards: React.FC<ShortcutCardsProps> = ({ onSelectSection }) => {
  const router = useRouter();
  const cards = [
    {
      id: 'discover',
      title: 'Descubre Mérida',
      subtitle: 'Lugares, Gastronomía & Cultura',
      description: 'Explora atracciones turísticas, restaurantes, cafés para estudiar, museos, parques, plazas comerciales y recomendaciones exclusivas para universitarios.',
      icon: Compass,
      badge: 'Puntos de Interés',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
      stats: '60+ lugares con descuento',
      features: ['Filtros por categoría', 'Ubicación en mapa', 'Horarios & Reseñas'],
      bgHover: 'group-hover:border-amber-400/80',
    },
    {
      id: 'safemode',
      title: 'Modo Seguro & Movilidad',
      subtitle: 'Navegación & Seguridad Estudiantil',
      description: 'Mapa interactivo en tiempo real con rutas del sistema Va-y-Ven, paradas de autobús, alertas de tráfico, zonas de seguridad y red de apoyo nocturno.',
      icon: ShieldCheck,
      badge: 'Movilidad 24/7',
      badgeColor: 'bg-slate-900 text-amber-400 border-slate-700',
      stats: 'Mapa en Vivo + Alertas',
      features: ['Rutas Va-y-Ven', 'Noctambus', 'Teléfonos de Emergencia'],
      bgHover: 'group-hover:border-slate-800',
    },
    {
      id: 'community',
      title: 'Comunidad Estudiantil',
      subtitle: 'Red de Apoyo & Mentores',
      description: 'Interactúa en foros universitarios, resuelve dudas académicas o de vivienda, publica anuncios y encuentra mentores y compañeros de tu misma facultad.',
      icon: Users,
      badge: 'Red Universitaria',
      badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
      stats: 'Foros + Mentores Pares',
      features: ['Buscador de Mentores', 'Q&A Estudiantil', 'Búsqueda de Roomies'],
      bgHover: 'group-hover:border-amber-500',
    },
  ];

  return (
    <section className="py-12 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-xs font-black uppercase tracking-widest text-amber-600 mb-2">
            Funciones Principales
          </h2>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Todo lo que necesitas para tu vida universitaria en Mérida
          </h3>
          <p className="text-slate-600 text-sm mt-2">
            Selecciona cualquiera de nuestros tres pilares para acceder directamente a las herramientas interactivas.
          </p>
        </div>

        {/* 3 Shortcut Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                onClick={() => {
                  if (onSelectSection) return onSelectSection(card.id);
                  router.push(card.id === 'safemode' ? '/safe-mode' : `/${card.id}`);
                }}
                className={`group relative bg-white rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 cursor-pointer flex flex-col justify-between overflow-hidden transform hover:-translate-y-1 ${card.bgHover}`}
              >
                {/* Decorative Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-slate-900 to-amber-500 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 text-amber-400 flex items-center justify-center shadow-md group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300">
                      <Icon className="w-7 h-7" />
                    </div>

                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full border ${card.badgeColor}`}>
                      {card.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h4 className="text-xl font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs font-semibold text-slate-400 mt-0.5 mb-3">
                    {card.subtitle}
                  </p>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-2 mb-6 pt-2 border-t border-slate-100">
                    {card.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500 group-hover:text-slate-900 transition-colors">
                    {card.stats}
                  </span>
                  
                  <div className="w-9 h-9 rounded-xl bg-slate-100 text-slate-900 group-hover:bg-amber-500 group-hover:text-slate-950 flex items-center justify-center transition-all shadow-sm">
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
