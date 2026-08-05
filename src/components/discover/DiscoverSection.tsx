'use client';

import React, { useState, useEffect } from 'react';
import { Place, PlaceCategory } from '../../models/Place';
import { Search, MapPin, Clock, Star, Tag, Compass, X, MessageSquare, ThumbsUp, Send } from 'lucide-react';

interface DiscoverSectionProps {
  studentName?: string;
}

export const DiscoverSection: React.FC<DiscoverSectionProps> = ({ studentName = 'Estudiante' }) => {
  const [places, setPlaces] = useState<Place[]>([]);
  const [category, setCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Modal State for Place Detail & Map
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);

  // Review Form State
  const [newRating, setNewRating] = useState<number>(5);
  const [newComment, setNewComment] = useState<string>('');
  const [isSubmittingReview, setIsSubmittingReview] = useState<boolean>(false);

  const categories: { id: string; label: string }[] = [
    { id: 'all', label: 'Todos los Lugares' },
    { id: 'tourist', label: 'Atracciones' },
    { id: 'restaurant', label: 'Restaurantes' },
    { id: 'cafe', label: 'Cafés para Estudiar' },
    { id: 'museum', label: 'Museos' },
    { id: 'park', label: 'Parques' },
    { id: 'mall', label: 'Plazas Comerciales' },
  ];

  const fetchPlaces = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== 'all') params.append('category', category);
      if (searchQuery) params.append('q', searchQuery);

      const res = await fetch(`/api/places?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setPlaces(data.places);
      }
    } catch (e) {
      console.error('Error fetching places:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, [category, searchQuery]);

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
        fetchPlaces(); // Refresh global list
      }
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <section id="discover" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-600 text-xs font-black uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4" />
              <span>Explorador Curado</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Descubre Mérida
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Lugares turísticos, rincones gastronómicos, cafés climatizados y museos recomendados para estudiantes.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[280px]">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, comida o zona..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                category === cat.id
                  ? 'bg-slate-900 text-amber-400 shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Places Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 bg-slate-100 rounded-3xl" />
            ))}
          </div>
        ) : places.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <Compass className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-600 font-semibold">No se encontraron lugares en esta categoría.</p>
            <p className="text-slate-400 text-xs mt-1">Prueba cambiando los términos de búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {places.map((place) => (
              <div
                key={place.id}
                onClick={() => setSelectedPlace(place)}
                className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between transform hover:-translate-y-1"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
                    
                    {/* Category Pill */}
                    <span className="absolute top-3 left-3 bg-slate-900/90 text-amber-400 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full backdrop-blur-md border border-slate-700">
                      {place.category}
                    </span>

                    {/* Rating Badge */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-900 font-black text-xs px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-sm">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{place.rating}</span>
                    </div>

                    {/* Student Discount Banner if available */}
                    {place.studentDiscount?.available && (
                      <div className="absolute bottom-3 left-3 right-3 bg-amber-500/90 backdrop-blur-md text-slate-950 text-xs font-bold px-3 py-1 rounded-xl flex items-center gap-1.5 shadow-md">
                        <Tag className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{place.studentDiscount.details}</span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                      {place.name}
                    </h3>
                    
                    <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                      {place.description}
                    </p>

                    {/* Address & Hours */}
                    <div className="space-y-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                      <div className="flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span className="truncate">{place.address}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{place.openingHours}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between border-t border-slate-50 text-xs font-bold text-amber-600 group-hover:text-amber-700">
                  <span>Ver Mapa y Reseñas ({place.reviewsCount})</span>
                  <span className="text-slate-400 group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Place Detail & Map Modal */}
      {selectedPlace && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8">
            
            {/* Header Image */}
            <div className="relative h-64 w-full bg-slate-900">
              <img
                src={selectedPlace.image}
                alt={selectedPlace.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              
              <button
                onClick={() => setSelectedPlace(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900 transition-colors border border-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                  {selectedPlace.category}
                </span>
                <h2 className="text-2xl font-black mt-1">{selectedPlace.name}</h2>
                <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
                  <span className="flex items-center gap-1 font-bold text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> {selectedPlace.rating} ({selectedPlace.reviewsCount} reseñas)
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> Mérida, Yucatán
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
              {/* Description */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Descripción</h4>
                <p className="text-slate-700 text-sm leading-relaxed">{selectedPlace.description}</p>
              </div>

              {/* Address & Hours */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                <div>
                  <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <MapPin className="w-4 h-4 text-amber-500" /> Dirección Exácta
                  </h5>
                  <p className="text-slate-600 text-xs">{selectedPlace.address}</p>
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 mb-1">
                    <Clock className="w-4 h-4 text-amber-500" /> Horarios de Atención
                  </h5>
                  <p className="text-slate-600 text-xs">{selectedPlace.openingHours}</p>
                </div>
              </div>

              {/* Student Discount Alert if present */}
              {selectedPlace.studentDiscount?.available && (
                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
                  <Tag className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-bold text-amber-900">Beneficio Estudiantil Verificado</h5>
                    <p className="text-amber-800 text-xs mt-0.5">{selectedPlace.studentDiscount.details}</p>
                  </div>
                </div>
              )}

              {/* Location Map View */}
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Ubicación Geográfica</h4>
                <div className="bg-slate-100 rounded-2xl p-4 border border-slate-200 flex items-center justify-between">
                  <div className="text-xs text-slate-700 font-semibold">
                    Coordenadas GPS: <span className="text-slate-900">{selectedPlace.lat}, {selectedPlace.lng}</span>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selectedPlace.lat},${selectedPlace.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-slate-900 text-amber-400 hover:bg-slate-800 text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-sm transition-all"
                  >
                    <span>Abrir en Google Maps</span>
                    <MapPin className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Reviews Section */}
              <div className="pt-4 border-t border-slate-100 space-y-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center justify-between">
                  <span>Reseñas de Estudiantes</span>
                  <span className="text-slate-500 font-normal">({selectedPlace.reviews?.length || 0})</span>
                </h4>

                {/* Existing Reviews List */}
                <div className="space-y-3">
                  {selectedPlace.reviews && selectedPlace.reviews.length > 0 ? (
                    selectedPlace.reviews.map((rev) => (
                      <div key={rev.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900">{rev.userName}</span>
                          <div className="flex items-center gap-1 text-amber-500 font-bold">
                            <Star className="w-3 h-3 fill-amber-400" /> {rev.rating}
                          </div>
                        </div>
                        <p className="text-slate-600">{rev.comment}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-400 italic">Sé el primero en dejar una reseña sobre este lugar.</p>
                  )}
                </div>

                {/* Add Review Form */}
                <form onSubmit={handleAddReview} className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h5 className="text-xs font-bold text-slate-900">Escribir una Reseña</h5>
                  
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-medium text-slate-600">Calificación:</label>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="px-2.5 py-1 rounded-lg border text-xs font-bold bg-white text-slate-900"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5 - Excelente)</option>
                      <option value={4}>⭐⭐⭐⭐ (4 - Muy Bueno)</option>
                      <option value={3}>⭐⭐⭐ (3 - Aceptable)</option>
                      <option value={2}>⭐⭐ (2 - Regular)</option>
                      <option value={1}>⭐ (1 - Malo)</option>
                    </select>
                  </div>

                  <textarea
                    rows={2}
                    placeholder="Escribe tu opinión sobre el ambiente, precios o señal de internet..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="w-full p-2.5 text-xs text-slate-900 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                  />

                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isSubmittingReview || !newComment.trim()}
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition-all disabled:opacity-50"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Publicar Reseña</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
