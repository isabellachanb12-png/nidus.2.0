'use client';

import React from 'react';
import { MapPin, Sun, Sparkles, UserCheck, ShieldCheck, HeartHandshake } from 'lucide-react';
import { Student } from '../../models/Student';
import { WeatherData } from '../../services/WeatherService';

interface PersonalizedHeroProps {
  student: Student | null;
  weather: WeatherData | null;
  onOpenRegister?: () => void;
}

export const PersonalizedHero: React.FC<PersonalizedHeroProps> = ({
  student,
  weather,
  onOpenRegister,
}) => {
  return (
    <section className="relative overflow-hidden bg-white pt-8 pb-10 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Banner Card with Navy & White Contrast & Mustard Accents */}
        <div className="relative rounded-3xl bg-slate-900 text-white p-6 sm:p-10 md:p-12 shadow-2xl overflow-hidden border border-slate-800">
          
          {/* Subtle Background Pattern Elements */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 -mb-16 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-4">
              
              {/* City & Weather Badge */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                  <MapPin className="w-3.5 h-3.5" />
                  Mérida, Yucatán
                </span>

                {weather && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700">
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span>{weather.temperature}°C • {weather.condition}</span>
                  </span>
                )}
              </div>

              {/* Personalized Greeting */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
                {student ? (
                  <>
                    ¡Hola, <span className="text-amber-400">{student.firstName}</span>! <br className="hidden sm:inline" />
                    Te damos la bienvenida a tu nuevo hogar 🌴
                  </>
                ) : (
                  <>
                    Tu guía esencial para adaptar tu vida estudiantil en <span className="text-amber-400">Mérida</span> 🌴
                  </>
                )}
              </h1>

              {/* Subtitle / Personalized University Tag */}
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
                {student ? (
                  <>
                    Estudiante de <strong className="text-amber-300">{student.degree}</strong> en <strong className="text-white">{student.university}</strong>. Nidus te conecta con rutas de transporte seguras, lugares recomendados, descuentos y la comunidad universitaria local.
                  </>
                ) : (
                  <>
                    Diseñado especialmente para estudiantes foráneos. Encuentra lugares de interés, rutas de transporte seguro con tarifa con descuento, mentores locales y recomendaciones verificadas.
                  </>
                )}
              </p>

              {/* Registration Trigger CTA if not registered */}
              {!student && onOpenRegister && (
                <div className="pt-2">
                  <button
                    onClick={onOpenRegister}
                    className="px-6 py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black rounded-2xl shadow-xl shadow-amber-500/20 flex items-center gap-2 text-sm transition-all transform hover:-translate-y-0.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Completar Registro Estudiantil (2 Pasos)</span>
                  </button>
                </div>
              )}
            </div>

            {/* Right Card: Quick Belonging Highlights */}
            <div className="lg:col-span-4 bg-slate-800/80 backdrop-blur-md rounded-2xl p-5 border border-slate-700/80 space-y-3.5">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                <HeartHandshake className="w-4 h-4" />
                <span>Sentido de Pertenencia & Apoyo</span>
              </div>

              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Seguridad Garantizada:</strong> Mérida es calificada como la ciudad más segura de México.</span>
                </li>
                <li className="flex items-start gap-2">
                  <UserCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Comunidad Activa:</strong> Conéctate con mentores de semestres avanzados de tu misma universidad.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Sun className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Descuento Va-y-Ven:</strong> Pasaje a solo $5.00 MXN para universitarios.</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
