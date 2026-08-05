'use client';

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default Leaflet icon paths in Next.js
const customMarkerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

interface PointOfInterest {
  id: string;
  name: string;
  type: 'campus' | 'vayvencard' | 'safezone' | 'noctambus';
  lat: number;
  lng: number;
  description: string;
}

const points: PointOfInterest[] = [
  {
    id: 'm1',
    name: 'Campus UADY Ciencias Sociales y Humanidades',
    type: 'campus',
    lat: 20.9780,
    lng: -89.6200,
    description: 'Facultad de Derecho, Educación y Psicología. Conexión directa Va-y-Ven Ruta Periférico.'
  },
  {
    id: 'm2',
    name: 'Universidad Anáhuac Mayab',
    type: 'campus',
    lat: 21.0820,
    lng: -89.6230,
    description: 'Carretera Mérida-Progreso. Parada de transporte colectivo y servicio exprés para estudiantes.'
  },
  {
    id: 'm3',
    name: 'Universidad Marista de Mérida',
    type: 'campus',
    lat: 21.0360,
    lng: -89.6380,
    description: 'Periférico Norte. Acceso con tarjeta estudiante Va-y-Ven.'
  },
  {
    id: 'm4',
    name: 'Instituto Tecnológico de Mérida (ITM)',
    type: 'campus',
    lat: 20.9980,
    lng: -89.6260,
    description: 'Av. Tecnológico. Conexión directa con ruta Circuito Metropolitano.'
  },
  {
    id: 'm5',
    name: 'Módulo Va-y-Ven (Paseo Montejo)',
    type: 'vayvencard',
    lat: 20.9860,
    lng: -89.6170,
    description: 'Trámite de credencial estudiantil inteligente ($5 MXN por viaje).'
  },
  {
    id: 'm6',
    name: 'Zona Segura & Estación Noctambus Centro',
    type: 'noctambus',
    lat: 20.9670,
    lng: -89.6230,
    description: 'Estación Central de autobuses nocturnos con vigilancia de la Policía Municipal.'
  }
];

// Sample Va-y-Ven Periférico Polyline Route coordinates
const periféricoRoute: [number, number][] = [
  [20.9500, -89.6300],
  [20.9700, -89.6500],
  [21.0100, -89.6400],
  [21.0400, -89.6200],
  [21.0200, -89.5800],
  [20.9700, -89.5700],
  [20.9500, -89.6300],
];

export const MobilityMapInner: React.FC = () => {
  return (
    <div className="w-full h-[450px] rounded-3xl overflow-hidden shadow-inner border border-slate-200 z-0">
      <MapContainer
        center={[20.9750, -89.6242]}
        zoom={12}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Route Polyline for Va-y-Ven Periférico */}
        <Polyline
          positions={periféricoRoute}
          pathOptions={{ color: '#F59E0B', weight: 5, opacity: 0.8, dashArray: '8, 8' }}
        />

        {/* Markers */}
        {points.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]} icon={customMarkerIcon}>
            <Popup>
              <div className="p-1 space-y-1">
                <span className="bg-slate-900 text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  {p.type}
                </span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">{p.name}</h4>
                <p className="text-xs text-slate-600 leading-snug">{p.description}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MobilityMapInner;
