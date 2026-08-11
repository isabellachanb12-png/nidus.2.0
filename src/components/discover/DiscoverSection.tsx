'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Place } from '@/models/Place';
import { StudentActivity } from '@/models/Activity';
import {
  Compass,
  Search,
  MapPin,
  Star,
  Tag,
  Sparkles,
  Users,
  Calendar,
  Plus,
  CheckCircle2,
  X,
  MessageSquare,
  DollarSign,
  ShieldCheck,
  Percent,
} from 'lucide-react';

interface DiscoverSectionProps {
  studentName?: string;
}

export const DiscoverSection: React.FC<DiscoverSectionProps> = ({ studentName = 'Estudiante' }) => {
  const [activeTab, setActiveTab] = useState<'places' | 'activities'>('places');

  // Places State
  const [places, setPlaces] = useState<Place[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedInterest, setSelectedInterest] = useState<string>('all');
  const [selectedBudget, setSelectedBudget] = useState<string>('all');
  const [selectedSecurity, setSelectedSecurity] = useState<string>('all');
  const [discountOnly, setDiscountOnly] = useState<boolean>(false);
  const [isLoadingPlaces, setIsLoadingPlaces] = useState<boolean>(true);

  // Random Place Modal State
  const [randomModalPlace, setRandomModalPlace] = useState<Place | null>(null);
  const [isSpinningRandom, setIsSpinningRandom] = useState<boolean>(false);

  // Place Details & Review Modal State
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);

  // Activities State
  const [activities, setActivities] = useState<StudentActivity[]>([]);
  const [activityCategoryFilter, setActivityCategoryFilter] = useState<string>('all');
  const [isLoadingActivities, setIsLoadingActivities] = useState<boolean>(true);
  const [currentStudentId, setCurrentStudentId] = useState<string>('');

  // Create Activity Modal State
  const [showCreateActivityModal, setShowCreateActivityModal] = useState<boolean>(false);
  const [newActTitle, setNewActTitle] = useState<string>('');
  const [newActDescription, setNewActDescription] = useState<string>('');
  const [newActCategory, setNewActCategory] = useState<string>('deportes');
  const [newActDate, setNewActDate] = useState<string>('');
  const [newActTime, setNewActTime] = useState<string>('');
  const [newActLocation, setNewActLocation] = useState<string>('');
  const [newActMaxSpots, setNewActMaxSpots] = useState<number>(10);
  const [isSubmittingActivity, setIsSubmittingActivity] = useState<boolean>(false);

  // Interest options
  const interests = [
    { id: 'all', label: 'Todos los Intereses' },
    { id: 'food', label: 'Comida & Taquerías', icon: '🌮' },
    { id: 'nightlife', label: 'Vida Nocturna', icon: '🍹' },
    { id: 'culture', label: 'Cultura & Museos', icon: '🏛️' },
    { id: 'sports', label: 'Deportes & Cenotes', icon: '🏊' },
    { id: 'study', label: 'Cafés & Estudio', icon: '☕' },
    { id: 'nature', label: 'Naturaleza & Parques', icon: '🌳' },
    { id: 'shopping', label: 'Plazas & Compras', icon: '🛍️' },
  ];

  // Fetch Places
  const fetchPlaces = async () => {
    setIsLoadingPlaces(true);
    try {
      const params = new URLSearchParams();
      if (selectedInterest !== 'all') params.append('interest', selectedInterest);
      if (selectedBudget !== 'all') params.append('budget', selectedBudget);
      if (selectedSecurity !== 'all') params.append('security', selectedSecurity);
      if (discountOnly) params.append('discount', 'true');
      if (searchQuery) params.append('q', searchQuery);

      const res = await fetch(`/api/places?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setPlaces(data.places);
      }
    } catch (e) {
      console.error('Error fetching places:', e);
    } finally {
      setIsLoadingPlaces(false);
    }
  };

  // Fetch Activities
  const fetchActivities = async () => {
    setIsLoadingActivities(true);
    try {
      const params = new URLSearchParams();
      if (activityCategoryFilter !== 'all') params.append('category', activityCategoryFilter);

      const res = await fetch(`/api/activities?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setActivities(data.activities);
        if (data.currentStudentId) setCurrentStudentId(data.currentStudentId);
      }
    } catch (e) {
      console.error('Error fetching activities:', e);
    } finally {
      setIsLoadingActivities(false);
    }
  };

  useEffect(() => {
    const timer = window.setTimeout(() => void fetchPlaces(), 0);
    return () => window.clearTimeout(timer);
  // The filters, rather than the function identity, determine when to refetch.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedInterest, selectedBudget, selectedSecurity, discountOnly, searchQuery]);

  useEffect(() => {
    const timer = window.setTimeout(() => void fetchActivities(), 0);
    return () => window.clearTimeout(timer);
  // The category, rather than the function identity, determines when to refetch.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activityCategoryFilter]);

  // Handle Random Recommendation
  const handleRandomRecommendation = async () => {
    setIsSpinningRandom(true);
    try {
      const params = new URLSearchParams();
      params.append('random', 'true');
      if (selectedInterest !== 'all') params.append('interest', selectedInterest);
      if (selectedBudget !== 'all') params.append('budget', selectedBudget);
      if (selectedSecurity !== 'all') params.append('security', selectedSecurity);

      const res = await fetch(`/api/places?${params.toString()}`);
      const data = await res.json();
      if (data.success && data.place) {
        setRandomModalPlace(data.place);
      }
    } catch (e) {
      console.error('Error fetching random place:', e);
    } finally {
      setIsSpinningRandom(false);
    }
  };

  // Handle Add Review
  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlace || !newComment.trim()) return;

    setIsSubmittingReview(true);
    try {
      const res = await fetch('/api/places', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          placeId: selectedPlace.id,
          userName: studentName,
          rating: newRating,
          comment: newComment,
        }),
      });
      const data = await res.json();
      if (data.success && data.place) {
        setSelectedPlace(data.place);
        setNewComment('');
        fetchPlaces();
      }
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  // Handle Create Activity
  const handleCreateActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActTitle || !newActDescription || !newActDate || !newActTime || !newActLocation) return;

    setIsSubmittingActivity(true);
    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newActTitle,
          description: newActDescription,
          category: newActCategory,
          date: newActDate,
          time: newActTime,
          location: newActLocation,
          maxSpots: newActMaxSpots,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setShowCreateActivityModal(false);
        setNewActTitle('');
        setNewActDescription('');
        setNewActLocation('');
        fetchActivities();
      }
    } catch (err) {
      console.error('Error creating activity:', err);
    } finally {
      setIsSubmittingActivity(false);
    }
  };

  // Handle Join/Leave Activity
  const handleToggleJoinActivity = async (activityId: string) => {
    try {
      const res = await fetch(`/api/activities/${activityId}/join`, {
        method: 'POST',
      });
      const data = await res.json();
      if (data.success) {
        fetchActivities();
      }
    } catch (e) {
      console.error('Error toggling activity join:', e);
    }
  };

  return (
    <section className="space-y-8 animate-fade-in">
      {/* Top Banner Header */}
      <div className="rounded-3xl bg-gradient-to-br from-[#1b2a4a] via-[#111c33] to-[#0f172a] p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-64 h-64 bg-[#f5b800]/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-[#f5b800] text-xs font-bold border border-amber-500/30">
              <Compass className="h-3.5 w-3.5" />
              <span>Exploración Personalizada • Mérida</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Descubre Mérida
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Encuentra los mejores rincones universitarios, filtros por presupuesto e intereses, y participa en actividades organizadas por otros estudiantes.
            </p>
          </div>

          {/* Random Recommendation Trigger Button */}
          <div className="shrink-0">
            <button
              onClick={handleRandomRecommendation}
              disabled={isSpinningRandom}
              className="w-full md:w-auto flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#f5b800] to-amber-500 text-[#1b2a4a] font-black text-sm shadow-lg shadow-amber-500/25 hover:brightness-110 active:scale-95 transition-all disabled:opacity-50"
            >
              <Sparkles className={`h-5 w-5 ${isSpinningRandom ? 'animate-spin' : ''}`} />
              <span>{isSpinningRandom ? 'Buscando...' : '¡Recomendación Aleatoria!'}</span>
            </button>
          </div>
        </div>

        {/* Tab Selector */}
        <div className="mt-8 flex gap-3 border-t border-slate-700/60 pt-4">
          <button
            onClick={() => setActiveTab('places')}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'places'
                ? 'bg-white text-[#1b2a4a] shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <MapPin className="h-4 w-4" />
            <span>Lugares & Recomendaciones</span>
          </button>

          <button
            onClick={() => setActiveTab('activities')}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
              activeTab === 'activities'
                ? 'bg-[#f5b800] text-[#1b2a4a] shadow-md'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Actividades Estudiantiles ({activities.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: PLACES & FILTERS */}
      {activeTab === 'places' && (
        <div className="space-y-6">
          {/* Advanced Filter Bar */}
          <div className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Buscar lugares por nombre, zona o etiqueta..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#1b2a4a] focus:bg-white transition-all"
                />
              </div>

              {/* Filter Dropdowns */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Budget selector */}
                <div className="flex items-center gap-1 bg-slate-100 rounded-xl p-1 text-xs font-bold text-slate-700">
                  <DollarSign className="h-3.5 w-3.5 ml-1 text-slate-400" />
                  <button
                    onClick={() => setSelectedBudget('all')}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${selectedBudget === 'all' ? 'bg-white shadow text-[#1b2a4a]' : 'hover:text-slate-900'}`}
                  >
                    Cualquiera
                  </button>
                  <button
                    onClick={() => setSelectedBudget('low')}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${selectedBudget === 'low' ? 'bg-emerald-500 text-white shadow' : 'hover:text-slate-900'}`}
                  >
                    $ Económico
                  </button>
                  <button
                    onClick={() => setSelectedBudget('medium')}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${selectedBudget === 'medium' ? 'bg-blue-600 text-white shadow' : 'hover:text-slate-900'}`}
                  >
                    $$ Medio
                  </button>
                  <button
                    onClick={() => setSelectedBudget('high')}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${selectedBudget === 'high' ? 'bg-purple-600 text-white shadow' : 'hover:text-slate-900'}`}
                  >
                    $$$ Alto
                  </button>
                </div>

                {/* Security Selector */}
                <div className="flex items-center gap-1.5 bg-slate-100 rounded-xl px-3 py-1.5 text-xs font-semibold">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <select
                    value={selectedSecurity}
                    onChange={(e) => setSelectedSecurity(e.target.value)}
                    className="bg-transparent outline-none font-bold text-slate-700 cursor-pointer"
                  >
                    <option value="all">Seguridad: Todas</option>
                    <option value="high">Alta Seguridad</option>
                    <option value="medium">Seguridad Media</option>
                  </select>
                </div>

                {/* Discount Toggle */}
                <button
                  onClick={() => setDiscountOnly(!discountOnly)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                    discountOnly
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Percent className="h-3.5 w-3.5" />
                  <span>Descuento Estudiantil</span>
                </button>
              </div>
            </div>

            {/* Interest Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 pt-3">
              {interests.map((int) => (
                <button
                  key={int.id}
                  onClick={() => setSelectedInterest(int.id)}
                  className={`flex items-center gap-1.5 shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                    selectedInterest === int.id
                      ? 'bg-[#1b2a4a] text-[#f5b800] shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {int.icon && <span>{int.icon}</span>}
                  <span>{int.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Places Grid */}
          {isLoadingPlaces ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-72 rounded-2xl bg-slate-200/70 animate-pulse" />
              ))}
            </div>
          ) : places.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-3">
              <Compass className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="text-lg font-bold text-slate-800">No se encontraron lugares</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Prueba ajustando tus filtros de intereses, presupuesto o seguridad para explorar más recomendaciones.
              </p>
              <button
                onClick={() => {
                  setSelectedInterest('all');
                  setSelectedBudget('all');
                  setSelectedSecurity('all');
                  setDiscountOnly(false);
                  setSearchQuery('');
                }}
                className="mt-2 text-xs font-bold text-[#1b2a4a] hover:underline"
              >
                Limpiar todos los filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {places.map((place) => (
                <div
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  className="group rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
                >
                  {/* Image Container */}
                  <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={place.image}
                      alt={place.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Discount Badge */}
                    {place.studentDiscount?.available && (
                      <span className="absolute top-3 left-3 flex items-center gap-1 rounded-lg bg-amber-500 px-2.5 py-1 text-[11px] font-black text-slate-950 shadow-md">
                        <Tag className="h-3 w-3" />
                        <span>Descuento Estudiantil</span>
                      </span>
                    )}

                    {/* Rating Badge */}
                    <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-slate-900/80 backdrop-blur-md px-2.5 py-1 text-xs font-bold text-white shadow-md">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                      <span>{place.rating}</span>
                      <span className="text-slate-400 text-[10px]">({place.reviewsCount})</span>
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {place.budget && (
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                            place.budget === 'low' ? 'bg-emerald-100 text-emerald-800' :
                            place.budget === 'medium' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                          }`}>
                            {place.budget === 'low' ? '$ Económico' : place.budget === 'medium' ? '$$ Medio' : '$$$ Alto'}
                          </span>
                        )}
                        <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                          {place.category}
                        </span>
                      </div>

                      <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#1b2a4a] transition-colors line-clamp-1">
                        {place.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {place.description}
                      </p>
                    </div>

                    {/* Features Chips */}
                    <div className="space-y-2 border-t border-slate-100 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {place.features?.slice(0, 3).map((feat, idx) => (
                          <span key={idx} className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                            {feat}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                        <span className="flex items-center gap-1 truncate max-w-[180px]">
                          <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
                          <span className="truncate">{place.address.split(',')[0]}</span>
                        </span>
                        <span className="font-bold text-[#1b2a4a]">Ver más →</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ACTIVITIES AREA */}
      {activeTab === 'activities' && (
        <div className="space-y-6">
          {/* Header & Create Action */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-white border border-slate-200/80 p-5 shadow-sm">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Actividades Estudiantiles</h2>
              <p className="text-xs text-slate-500">Únete a eventos organizados por otros universitarios o crea tu propia reunión.</p>
            </div>

            <button
              onClick={() => setShowCreateActivityModal(true)}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1b2a4a] text-[#f5b800] font-bold text-xs sm:text-sm shadow-md hover:bg-slate-800 transition-all"
            >
              <Plus className="h-4 w-4" />
              <span>Crear Nueva Actividad</span>
            </button>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'Todas las Actividades' },
              { id: 'deportes', label: '⚽ Deportes' },
              { id: 'estudio', label: '📚 Asesorías & Estudio' },
              { id: 'cultural', label: '🎨 Cultural & Paseos' },
              { id: 'social', label: '🎮 Social & Juegos' },
              { id: 'fiesta', label: '🎉 Fiesta & Noche' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActivityCategoryFilter(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  activityCategoryFilter === cat.id
                    ? 'bg-[#1b2a4a] text-[#f5b800] shadow-sm'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Activities List */}
          {isLoadingActivities ? (
            <div className="space-y-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-40 rounded-2xl bg-slate-200 animate-pulse" />
              ))}
            </div>
          ) : activities.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center space-y-3">
              <Users className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="text-lg font-bold text-slate-800">No hay actividades en esta categoría</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                ¡Sé el primero en proponer una actividad para reunir a estudiantes en Mérida!
              </p>
              <button
                onClick={() => setShowCreateActivityModal(true)}
                className="mt-2 px-4 py-2 rounded-xl bg-[#f5b800] text-[#1b2a4a] text-xs font-bold"
              >
                Crear Actividad
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activities.map((act) => {
                const isJoined = act.joinedStudentIds.includes(currentStudentId);
                const isFull = act.joinedStudentIds.length >= act.maxSpots;
                const spotPercentage = Math.min(100, Math.round((act.joinedStudentIds.length / act.maxSpots) * 100));

                return (
                  <div key={act.id} className="rounded-2xl bg-white border border-slate-200/90 p-6 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-all">
                    <div className="space-y-3">
                      {/* Top Header */}
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-[11px] font-black text-amber-800 uppercase tracking-wider border border-amber-200/60">
                          {act.category}
                        </span>

                        <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          isFull
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}>
                          {isFull ? '¡Cupo Lleno!' : `${act.maxSpots - act.joinedStudentIds.length} lugares disponibles`}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <div>
                        <h3 className="text-lg font-extrabold text-slate-900">{act.title}</h3>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">{act.description}</p>
                      </div>

                      {/* Organizer & Meta Info */}
                      <div className="space-y-1.5 text-xs text-slate-500 border-t border-slate-100 pt-3">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          <span className="font-semibold text-slate-700">{act.date} a las {act.time} hrs</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          <span className="truncate">{act.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                          <span>Organizado por: <strong className="text-slate-800">{act.organizerName}</strong> ({act.organizerUniversity})</span>
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar & Join Button */}
                    <div className="border-t border-slate-100 pt-3 space-y-3">
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold text-slate-600">
                          <span>Inscritos: {act.joinedStudentIds.length}/{act.maxSpots}</span>
                          <span>{spotPercentage}% lleno</span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isFull ? 'bg-rose-500' : 'bg-[#f5b800]'
                            }`}
                            style={{ width: `${spotPercentage}%` }}
                          />
                        </div>
                      </div>

                      <button
                        onClick={() => handleToggleJoinActivity(act.id)}
                        disabled={isFull && !isJoined}
                        className={`w-full py-2.5 rounded-xl font-extrabold text-xs transition-all flex items-center justify-center gap-2 ${
                          isJoined
                            ? 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                            : isFull
                            ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            : 'bg-[#1b2a4a] text-[#f5b800] hover:bg-slate-800 shadow-sm'
                        }`}
                      >
                        {isJoined ? (
                          <>
                            <X className="h-3.5 w-3.5" />
                            <span>Salir de esta actividad</span>
                          </>
                        ) : isFull ? (
                          <span>Actividad Agotada</span>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Unirme a esta actividad</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* RANDOM RECOMMENDATION MODAL */}
      {randomModalPlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4 border border-amber-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-600 text-xs font-black uppercase tracking-wider">
                <Sparkles className="h-4 w-4" />
                <span>¡Tu Recomendación del Día!</span>
              </div>
              <button
                onClick={() => setRandomModalPlace(null)}
                className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-48 w-full rounded-2xl overflow-hidden">
              <Image src={randomModalPlace.image} alt={randomModalPlace.name} fill sizes="(max-width: 640px) 100vw, 512px" className="h-full w-full object-cover" />
              {randomModalPlace.studentDiscount?.available && (
                <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-xs px-3 py-1 rounded-lg shadow">
                  Descuento Estudiantil
                </span>
              )}
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900">{randomModalPlace.name}</h3>
              <p className="mt-1 text-xs text-slate-600">{randomModalPlace.description}</p>
            </div>

            <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-900 space-y-1">
              <p className="font-bold flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                <span>{randomModalPlace.address}</span>
              </p>
              {randomModalPlace.studentDiscount?.details && (
                <p className="text-[11px] text-amber-800">
                  🎁 {randomModalPlace.studentDiscount.details}
                </p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => handleRandomRecommendation()}
                className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-xs text-slate-700 hover:bg-slate-50"
              >
                Girar Otra Vez 🎲
              </button>
              <button
                onClick={() => {
                  setSelectedPlace(randomModalPlace);
                  setRandomModalPlace(null);
                }}
                className="flex-1 py-3 rounded-xl bg-[#1b2a4a] text-[#f5b800] font-black text-xs shadow"
              >
                Ver Detalles Completo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PLACE DETAIL & REVIEWS MODAL */}
      {selectedPlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl my-8 space-y-5 border border-slate-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                {selectedPlace.category} • Mérida
              </span>
              <button
                onClick={() => setSelectedPlace(null)}
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-56 w-full rounded-2xl overflow-hidden">
              <Image src={selectedPlace.image} alt={selectedPlace.name} fill sizes="(max-width: 640px) 100vw, 512px" className="h-full w-full object-cover" />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black text-slate-900">{selectedPlace.name}</h2>
                <div className="flex items-center gap-1 font-bold text-sm bg-amber-100 text-amber-900 px-3 py-1 rounded-xl">
                  <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
                  <span>{selectedPlace.rating}</span>
                </div>
              </div>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">{selectedPlace.description}</p>
            </div>

            {selectedPlace.studentDiscount?.available && (
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs">
                <p className="font-extrabold text-amber-950 flex items-center gap-1.5">
                  <Tag className="h-4 w-4 text-amber-600" />
                  <span>Beneficio Estudiantil Nidus</span>
                </p>
                <p className="mt-1 text-amber-900">{selectedPlace.studentDiscount.details}</p>
              </div>
            )}

            {/* Reviews Section */}
            <div className="border-t border-slate-100 pt-4 space-y-3">
              <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4 text-amber-500" />
                <span>Reseñas de Estudiantes ({selectedPlace.reviewsCount})</span>
              </h4>

              {/* Review Form */}
              <form onSubmit={handleAddReview} className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">Dejar una opinión</span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="p-0.5"
                      >
                        <Star className={`h-4 w-4 ${star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  placeholder="Escribe tu recomendación..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#1b2a4a]"
                />
                <button
                  type="submit"
                  disabled={isSubmittingReview || !newComment.trim()}
                  className="w-full py-2 rounded-lg bg-[#1b2a4a] text-[#f5b800] text-xs font-bold hover:bg-slate-800 disabled:opacity-50"
                >
                  {isSubmittingReview ? 'Publicando...' : 'Publicar Reseña'}
                </button>
              </form>

              {/* Reviews List */}
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {selectedPlace.reviews?.map((rev) => (
                  <div key={rev.id} className="rounded-xl bg-white p-3 border border-slate-100 text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">{rev.userName}</span>
                      <span className="text-[10px] text-[#f5b800] font-bold">★ {rev.rating}</span>
                    </div>
                    <p className="text-slate-600">{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CREATE ACTIVITY MODAL */}
      {showCreateActivityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-slate-900">Crear Actividad Estudiantil</h3>
              <button onClick={() => setShowCreateActivityModal(false)} className="rounded-full p-1 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCreateActivity} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Título de la actividad</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Torneo de Vóley en la Playa"
                  value={newActTitle}
                  onChange={(e) => setNewActTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Categoría</label>
                  <select
                    value={newActCategory}
                    onChange={(e) => setNewActCategory(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a] bg-white cursor-pointer"
                  >
                    <option value="deportes">Deportes</option>
                    <option value="estudio">Estudio & Asesoría</option>
                    <option value="cultural">Cultural & Paseo</option>
                    <option value="social">Social & Juegos</option>
                    <option value="fiesta">Fiesta & Noche</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Cupo Máximo</label>
                  <input
                    type="number"
                    min="2"
                    max="50"
                    value={newActMaxSpots}
                    onChange={(e) => setNewActMaxSpots(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Fecha</label>
                  <input
                    type="date"
                    required
                    value={newActDate}
                    onChange={(e) => setNewActDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Hora</label>
                  <input
                    type="time"
                    required
                    value={newActTime}
                    onChange={(e) => setNewActTime(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Lugar de encuentro</label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Canchas UADY / Parque Santa Lucía"
                  value={newActLocation}
                  onChange={(e) => setNewActLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Descripción</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Explica de qué trata la actividad, qué deben llevar, etc."
                  value={newActDescription}
                  onChange={(e) => setNewActDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#1b2a4a]"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateActivityModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingActivity}
                  className="flex-1 py-2.5 rounded-xl bg-[#1b2a4a] text-[#f5b800] font-black shadow hover:bg-slate-800 disabled:opacity-50"
                >
                  {isSubmittingActivity ? 'Creando...' : 'Publicar Actividad'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
