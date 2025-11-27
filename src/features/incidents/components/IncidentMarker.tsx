import { Marker, Popup } from 'react-leaflet';
import type { Incident } from '../types/incidents.types';
import { SEVERITY_COLORS } from '@/config/constants';
import L from 'leaflet';

interface IncidentMarkerProps {
  incident: Incident;
  onClick?: () => void;
}

export const IncidentMarker = ({ incident, onClick }: IncidentMarkerProps) => {
  const color = SEVERITY_COLORS[incident.severity];

  const icon = L.divIcon({
    html: `
      <div style="
        width: 40px;
        height: 40px;
        background-color: ${color};
        border: 4px solid white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 8px rgba(0,0,0,0.3);
        animation: pulse 2s infinite;
      ">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M13.5 2c0 0.828-0.672 1.5-1.5 1.5s-1.5-0.672-1.5-1.5 0.672-1.5 1.5-1.5 1.5 0.672 1.5 1.5zM13 8v-2h3l3 8h-2l-1.5-5h-0.5v13h-2v-7h-2v7h-2v-13h-0.5l-1.5 5h-2l3-8h3v2h2z"/>
        </svg>
      </div>
      <style>
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
      </style>
    `,
    className: '',
    iconSize: [40, 40],
    iconAnchor: [20, 20]
  });

  return (
    <Marker
      position={[incident.location.lat, incident.location.lng]}
      icon={icon}
      eventHandlers={{
        click: onClick
      }}
    >
      <Popup>
        <div className="p-2">
          <h3 className="font-bold text-lg capitalize">
            {incident.severity} - {incident.type.replace('_', ' ')}
          </h3>
          <p className="text-sm mt-1">{incident.location.address}</p>
          <p className="text-sm">Patient: {incident.patient.gender}, {incident.patient.age} years</p>
          <p className="text-sm">{incident.patient.condition}</p>
          <p className="text-sm capitalize mt-2">Status: {incident.status.replace('_', ' ')}</p>
        </div>
      </Popup>
    </Marker>
  );
};
