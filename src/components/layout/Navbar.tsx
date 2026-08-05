'use client';

import React from 'react';
import { Compass, ShieldAlert, Users, Bell, BookOpen, User, Sun, UserPlus, MapPin } from 'lucide-react';
import { Student } from '../../models/Student';
import { WeatherData } from '../../services/WeatherService';

interface NavbarProps {
  currentStudent: Student | null;
  weather: WeatherData | null;
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
  onOpenRegister: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentStudent,
  weather,
  activeSection,
  onSelectSection,
  onOpenRegister,
}) => {
  const navItems = [
    { id: 'discover', label: 'Descubre Mérida', icon: Compass },
    { id: 'safemode', label: 'Modo Seguro', icon: ShieldAlert },
    { id: 'community', label: 'Comunidad', icon: Users },
    { id: 'alerts', label: 'Alertas', icon: Bell },
    { id: 'guides', label: 'Guía Foránea', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectSection('home')}>
            <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-amber-400 font-black shadow-md border border-slate-800 transform hover:scale-105 transition-all">
              <span className="text-xl">N</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-lg sm:text-xl tracking-tight text-slate-900">
                  NIDUS <span className="text-amber-500">MÉRIDA</span>
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 bg-amber-100 text-amber-800 text-[10px] font-bold rounded-full uppercase tracking-wider">
                  Estudiantil
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">Portal de Adaptación & Comunidad</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectSection(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-slate-900 text-amber-400 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Header Actions: Weather & Profile */}
          <div className="flex items-center gap-3">
            {/* Live Weather Pill */}
            {weather && (
              <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200/80 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>{weather.city}:</span>
                <span className="text-slate-900 font-bold">{weather.temperature}°C</span>
                <Sun className="w-3.5 h-3.5 text-amber-500 animate-spin-slow" />
              </div>
            )}

            {/* Profile User Badge or Register Button */}
            {currentStudent ? (
              <div className="flex items-center gap-2 bg-slate-900 text-white pl-2 pr-3 py-1.5 rounded-xl shadow-sm text-xs font-medium border border-slate-800">
                <div className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-bold text-xs">
                  {currentStudent.firstName.charAt(0)}
                </div>
                <div className="text-left hidden md:block">
                  <p className="font-bold text-white text-[11px] leading-none">{currentStudent.firstName} {currentStudent.lastName}</p>
                  <p className="text-[10px] text-amber-400 leading-none mt-0.5 truncate max-w-[100px]">{currentStudent.university.split(' ')[0]}</p>
                </div>
              </div>
            ) : (
              <button
                onClick={onOpenRegister}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-all"
              >
                <UserPlus className="w-4 h-4" />
                <span>Registrarme</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex lg:hidden overflow-x-auto py-2 gap-1 border-t border-slate-100 scrollbar-none">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectSection(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-slate-900 text-amber-400'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
