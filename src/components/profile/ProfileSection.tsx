'use client';

import React, { useState } from 'react';
import { Student } from '@/models/Student';
import { User, Mail, GraduationCap, MapPin, Calendar, Heart, Shield, CheckCircle2, Edit3, Save } from 'lucide-react';

interface ProfileSectionProps {
  student: Student;
}

export const ProfileSection: React.FC<ProfileSectionProps> = ({ student: initialStudent }) => {
  const [student, setStudent] = useState<Student>(initialStudent);
  const [isEditing, setIsEditing] = useState<boolean>(false);

  // Form edit fields
  const [firstName, setFirstName] = useState(student.firstName);
  const [lastName, setLastName] = useState(student.lastName);
  const [cityOfOrigin, setCityOfOrigin] = useState(student.cityOfOrigin);
  const [university, setUniversity] = useState(student.university);
  const [degree, setDegree] = useState(student.degree);
  const [interestsText, setInterestsText] = useState(student.interests ? student.interests.join(', ') : '');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const interests = interestsText.split(',').map(s => s.trim()).filter(Boolean);
      const res = await fetch('/api/student/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName,
          lastName,
          cityOfOrigin,
          university,
          degree,
          interests
        }),
      });
      const data = await res.json();
      if (data.success && data.student) {
        setStudent(data.student);
        setIsEditing(false);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (e) {
      console.error('Error saving profile:', e);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section className="space-y-8 animate-fade-in">
      {/* Top Banner Card */}
      <div className="rounded-3xl bg-gradient-to-r from-[#1b2a4a] via-[#16233d] to-[#0f172a] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-[#f5b800]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-3xl bg-[#f5b800] text-[#1b2a4a] font-black text-4xl shadow-lg border-4 border-white/20">
            {student.firstName.charAt(0)}
          </div>

          <div className="space-y-1.5 text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-[#f5b800] text-xs font-bold border border-amber-500/30">
              <span>Perfil Estudiantil Nidus</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              {student.firstName} {student.lastName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              {student.degree} • <strong className="text-[#f5b800]">{student.university}</strong>
            </p>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs hover:bg-white/20 transition-all border border-white/20"
          >
            <Edit3 className="h-4 w-4 text-[#f5b800]" />
            <span>{isEditing ? 'Cancelar Edición' : 'Editar Perfil'}</span>
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-800 font-bold flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Perfil actualizado correctamente.</span>
        </div>
      )}

      {/* Main Grid Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Personal Information & Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <User className="h-5 w-5 text-[#f5b800]" />
                <span>Información Personal</span>
              </h2>
              {isEditing && <span className="text-xs text-amber-600 font-bold">Modo Edición</span>}
            </div>

            {isEditing ? (
              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Nombre</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Apellido</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Ciudad de Origen</label>
                  <input
                    type="text"
                    value={cityOfOrigin}
                    onChange={(e) => setCityOfOrigin(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Universidad</label>
                  <input
                    type="text"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Carrera / Licenciatura</label>
                  <input
                    type="text"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Intereses (separados por coma)</label>
                  <input
                    type="text"
                    value={interestsText}
                    onChange={(e) => setInterestsText(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex items-center gap-2 px-5 py-2 rounded-xl bg-[#1b2a4a] text-[#f5b800] font-black shadow hover:bg-slate-800 disabled:opacity-50"
                  >
                    <Save className="h-4 w-4" />
                    <span>{isSaving ? 'Guardando...' : 'Guardar Cambios'}</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Correo Institucional</span>
                  <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-amber-500" />
                    <span>{student.email}</span>
                  </p>
                </div>

                <div className="space-y-1 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Ciudad de Origen</span>
                  <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-amber-500" />
                    <span>{student.cityOfOrigin}</span>
                  </p>
                </div>

                <div className="space-y-1 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Universidad</span>
                  <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-amber-500" />
                    <span>{student.university}</span>
                  </p>
                </div>

                <div className="space-y-1 p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Edad</span>
                  <p className="font-extrabold text-slate-900 flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-amber-500" />
                    <span>{student.age} años</span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Interests Chips */}
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Heart className="h-4 w-4 text-rose-500" />
              <span>Mis Intereses Universitarios</span>
            </h3>

            <div className="flex flex-wrap gap-2 pt-1">
              {student.interests && student.interests.length > 0 ? (
                student.interests.map((int, idx) => (
                  <span key={idx} className="rounded-xl bg-amber-50 text-amber-950 border border-amber-200/70 px-3.5 py-1.5 text-xs font-extrabold">
                    ✨ {int}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400">Sin intereses registrados.</span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Safety Status & Emergency Contacts */}
        <div className="space-y-6">
          <div className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-emerald-800 font-extrabold text-sm border-b border-slate-100 pb-3">
              <Shield className="h-5 w-5 text-emerald-600" />
              <span>Estado Modo Seguro</span>
            </div>

            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-xs space-y-2">
              <div className="flex items-center justify-between font-bold text-emerald-950">
                <span>Perfil Verificado</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-900 text-[10px]">ACTIVO</span>
              </div>
              <p className="text-emerald-800 leading-relaxed text-[11px]">
                Tu cuenta está vinculada a la red de protección universitaria Nidus en Mérida.
              </p>
            </div>

            <div className="space-y-2 pt-2 text-xs">
              <span className="font-bold text-slate-700 block">Contactos de Confianza</span>
              <div className="space-y-1.5">
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-slate-800 font-semibold">
                  <span>Familia Directa</span>
                  <span className="text-[10px] text-slate-500">+52 999 123 4567</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-slate-800 font-semibold">
                  <span>Seguridad UADY</span>
                  <span className="text-[10px] text-slate-500">999 930 0000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
