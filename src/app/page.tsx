'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/layout/Navbar';
import { RegistrationWizard } from '../components/auth/RegistrationWizard';
import { PersonalizedHero } from '../components/home/PersonalizedHero';
import { ShortcutCards } from '../components/home/ShortcutCards';
import { DiscoverSection } from '../components/discover/DiscoverSection';
import { SafeModeSection } from '../components/safemode/SafeModeSection';
import { CommunitySection } from '../components/community/CommunitySection';
import { AlertsSection } from '../components/alerts/AlertsSection';
import { OutofTownGuideSection } from '../components/guides/OutofTownGuideSection';
import { Student } from '../models/Student';
import { WeatherData } from '../services/WeatherService';
import { MapPin, Heart, Shield, Sparkles } from 'lucide-react';

export default function Home() {
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isRegisterOpen, setIsRegisterOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  // Load weather and active student profile on mount
  useEffect(() => {
    const fetchInitialData = async () => {
      // 1. Fetch Weather
      try {
        const resW = await fetch('/api/weather');
        const dataW = await resW.json();
        if (dataW.success) {
          setWeather(dataW.weather);
        }
      } catch (e) {
        console.error('Error fetching weather:', e);
      }

      // 2. Fetch Active Student
      try {
        const resS = await fetch('/api/auth/me');
        const dataS = await resS.json();
        if (dataS.success && dataS.student) {
          setCurrentStudent(dataS.student);
        } else {
          // If no student registered yet, open registration wizard automatically on first visit!
          setIsRegisterOpen(true);
        }
      } catch (e) {
        console.error('Error fetching student:', e);
      }
    };

    fetchInitialData();
  }, []);

  const handleRegistrationComplete = (student: Student) => {
    setCurrentStudent(student);
    setIsRegisterOpen(false);
    // Smooth scroll to top of main hero to display personalized welcome message!
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const elem = document.getElementById(sectionId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* Navigation Header */}
      <Navbar
        currentStudent={currentStudent}
        weather={weather}
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenRegister={() => setIsRegisterOpen(true)}
      />

      {/* 2-Screen Registration Modal Wizard */}
      <RegistrationWizard
        isOpen={isRegisterOpen}
        onComplete={handleRegistrationComplete}
        onClose={() => setIsRegisterOpen(false)}
      />

      <main>
        {/* Hero Banner with Personalized Welcome */}
        <PersonalizedHero
          student={currentStudent}
          weather={weather}
          onOpenRegister={() => setIsRegisterOpen(true)}
        />

        {/* 3 Main Key Shortcut Cards */}
        <ShortcutCards onSelectSection={handleSelectSection} />

        {/* Section 1: Discover Mérida */}
        <DiscoverSection studentName={currentStudent?.firstName || 'Estudiante'} />

        {/* Section 2: Safe Mode & Mobility */}
        <SafeModeSection />

        {/* Section 3: Student Community */}
        <CommunitySection
          studentName={currentStudent ? `${currentStudent.firstName} ${currentStudent.lastName}` : 'Estudiante'}
          studentUniversity={currentStudent?.university || 'Universidad Autónoma de Yucatán (UADY)'}
        />

        {/* Section 4: Alerts & Notifications */}
        <AlertsSection />

        {/* Section 5: Out-of-Town Student Guides */}
        <OutofTownGuideSection />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center">
                N
              </div>
              <div>
                <p className="font-extrabold text-white text-sm">NIDUS MÉRIDA</p>
                <p className="text-xs text-slate-500">Plataforma de Adaptación & Comunidad Estudiantil</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-amber-500" /> Mérida, Yucatán, México
              </span>
              <span>•</span>
              <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-slate-300">
                Desplegado en Vercel ✓
              </span>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-slate-900 text-center text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© 2026 Nidus Mérida. Todos los derechos reservados.</p>
            <p className="flex items-center justify-center gap-1">
              Desarrollado con <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> para estudiantes foráneos en Yucatán.
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
