'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, Bus, DollarSign, Utensils, Heart, ChevronRight, CheckCircle2, Calculator, Sparkles, Lightbulb } from 'lucide-react';
import { GuideItem } from '../../models/Guide';
import { formatCurrency } from '../../utils/formatters';

export const OutofTownGuideSection: React.FC = () => {
  const [guides, setGuides] = useState<GuideItem[]>([]);
  const [selectedGuide, setSelectedGuide] = useState<GuideItem | null>(null);

  // Interactive Cost Estimator State
  const [rent, setRent] = useState<number>(4500);
  const [utilities, setUtilities] = useState<number>(800);
  const [food, setFood] = useState<number>(3000);
  const [transport, setTransport] = useState<number>(500);
  const [leisure, setLeisure] = useState<number>(1200);

  useEffect(() => {
    const fetchGuides = async () => {
      try {
        const res = await fetch('/api/guides');
        const data = await res.json();
        if (data.success) {
          setGuides(data.guides);
          setSelectedGuide(data.guides[0] || null);
        }
      } catch (e) {
        console.error('Error fetching guides:', e);
      }
    };
    fetchGuides();
  }, []);

  const totalMonthlyBudget = rent + utilities + food + transport + leisure;

  return (
    <section id="guides" className="py-12 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-black uppercase tracking-wider mb-1">
              <BookOpen className="w-4 h-4" />
              <span>Guía de Adaptación & Bienvenida</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Manual para Estudiantes Foráneos
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Todo lo que necesitas saber sobre el transporte Va-y-Ven, gastos mensuales, fondas económicas y modismos yucatecos.
            </p>
          </div>
        </div>

        {/* Guides Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left Column: Guides Navigation Cards */}
          <div className="lg:col-span-5 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Artículos de Orientación</h3>

            {guides.map((guide) => {
              const isSelected = selectedGuide?.id === guide.id;
              return (
                <div
                  key={guide.id}
                  onClick={() => setSelectedGuide(guide)}
                  className={`p-5 rounded-3xl border transition-all duration-300 cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-xl'
                      : 'bg-slate-800/80 text-white border-slate-700/80 hover:bg-slate-800'
                  }`}
                >
                  <div className="space-y-1">
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-slate-950 text-amber-400' : 'bg-slate-900 text-slate-400'
                    }`}>
                      {guide.readTime}
                    </span>
                    <h4 className="font-extrabold text-sm leading-snug">{guide.title}</h4>
                    <p className={`text-xs line-clamp-1 ${isSelected ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
                      {guide.summary}
                    </p>
                  </div>

                  <ChevronRight className={`w-5 h-5 shrink-0 ml-2 ${isSelected ? 'text-slate-950' : 'text-slate-500'}`} />
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Guide Reader View */}
          <div className="lg:col-span-7 bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-700 flex flex-col justify-between">
            {selectedGuide ? (
              <div className="space-y-6">
                <div>
                  <span className="bg-amber-400/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full uppercase border border-amber-400/30">
                    {selectedGuide.category}
                  </span>
                  <h3 className="text-2xl font-black text-white mt-2 leading-tight">{selectedGuide.title}</h3>
                </div>

                {/* Highlights List */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {selectedGuide.highlights.map((h, i) => (
                    <span key={i} className="inline-flex items-center gap-1 bg-slate-900 text-amber-400 text-xs font-semibold px-3 py-1 rounded-xl border border-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>

                {/* Body Content */}
                <div className="prose prose-invert max-w-none text-slate-300 text-xs sm:text-sm leading-relaxed space-y-3 whitespace-pre-line">
                  {selectedGuide.content}
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-slate-400">
                <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p>Selecciona una guía de la lista para leer el contenido.</p>
              </div>
            )}
          </div>

        </div>

        {/* Interactive Cost of Living Estimator Box */}
        <div className="bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-700 shadow-2xl">
          <div className="flex items-center justify-between border-b border-slate-700 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                <Calculator className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Calculadora interactiva de Costo de Vida Estudiantil</h3>
                <p className="text-xs text-slate-400">Ajusta tus gastos mensuales estimados para planificar tu presupuesto en Mérida.</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-semibold text-slate-400 block uppercase">Presupuesto Estimado</span>
              <span className="text-2xl sm:text-3xl font-black text-amber-400">{formatCurrency(totalMonthlyBudget)}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Rent Slider */}
            <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-700 space-y-2">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>Renta (Roomie):</span>
                <span className="text-amber-400 font-extrabold">{formatCurrency(rent)}</span>
              </label>
              <input
                type="range"
                min="2000"
                max="9000"
                step="250"
                value={rent}
                onChange={(e) => setRent(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            {/* Utilities Slider */}
            <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-700 space-y-2">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>Luz/AC + Internet:</span>
                <span className="text-amber-400 font-extrabold">{formatCurrency(utilities)}</span>
              </label>
              <input
                type="range"
                min="400"
                max="2500"
                step="100"
                value={utilities}
                onChange={(e) => setUtilities(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            {/* Food Slider */}
            <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-700 space-y-2">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>Alimentación:</span>
                <span className="text-amber-400 font-extrabold">{formatCurrency(food)}</span>
              </label>
              <input
                type="range"
                min="1500"
                max="6000"
                step="200"
                value={food}
                onChange={(e) => setFood(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            {/* Transport Slider */}
            <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-700 space-y-2">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>Transporte Va-y-Ven:</span>
                <span className="text-amber-400 font-extrabold">{formatCurrency(transport)}</span>
              </label>
              <input
                type="range"
                min="200"
                max="1500"
                step="50"
                value={transport}
                onChange={(e) => setTransport(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

            {/* Leisure Slider */}
            <div className="p-3.5 bg-slate-900 rounded-2xl border border-slate-700 space-y-2">
              <label className="text-xs font-bold text-slate-300 flex justify-between">
                <span>Entretenimiento:</span>
                <span className="text-amber-400 font-extrabold">{formatCurrency(leisure)}</span>
              </label>
              <input
                type="range"
                min="400"
                max="3500"
                step="100"
                value={leisure}
                onChange={(e) => setLeisure(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
