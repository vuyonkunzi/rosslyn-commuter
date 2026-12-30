'use client';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icon issue in Next.js
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

interface AreaMarker {
  name: string;
  lat: number;
  lng: number;
}

const AREAS: AreaMarker[] = [
  { name: 'Mabopane', lat: -25.5167, lng: 28.1 },
  { name: 'Soshanguve', lat: -25.5333, lng: 28.1 },
  { name: 'Ga-Rankuwa', lat: -25.6167, lng: 27.9833 },
  { name: 'Rosslyn', lat: -25.6333, lng: 28.0833 },
];

export default function RouteMap() {
  return (
    <div className="h-64 w-full rounded-lg overflow-hidden border">
      <MapContainer
        center={[-25.57, 28.06]}
        zoom={11}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {AREAS.map((area) => (
          <Marker key={area.name} position={[area.lat, area.lng]}>
            <Popup>{area.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}