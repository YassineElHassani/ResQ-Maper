import { useState } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup } from 'react-leaflet';
import { useAmbulances } from '@/features/ambulances/hooks/useAmbulances';
import { useIncidents } from '@/features/incidents/hooks/useIncidents';
import { IncidentMarker } from '@/features/incidents/components/IncidentMarker';
import { DispatchPanel } from './DispatchPanel';
import { AmbulanceFilter } from './AmbulanceFilter';
import { MAP_CONFIG, AMBULANCE_STATUS } from '@/config/constants';
import type { Incident } from '@/features/incidents/types/incidents.types';
import type { Ambulance } from '@/features/ambulances/types/ambulance.types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

export const MapContainer = () => {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const { data: ambulances } = useAmbulances();
  const { data: incidents } = useIncidents();

  const filteredAmbulances = ambulances?.filter(amb => 
    statusFilter === 'all' || amb.status === statusFilter
  );

  const activeIncidents = incidents?.filter(inc => 
    inc.status === 'pending' || inc.status === 'in_progress'
  );

  const createAmbulanceIcon = (ambulance: Ambulance) => {
    const color = ambulance.status === AMBULANCE_STATUS.AVAILABLE ? '#22c55e' :
                  ambulance.status === AMBULANCE_STATUS.ON_MISSION ? '#3b82f6' :
                  ambulance.status === AMBULANCE_STATUS.BREAK ? '#eab308' : '#6b7280';
    
    return L.divIcon({
      html: `
        <div style="
          width: 30px;
          height: 30px;
          background-color: ${color};
          border: 3px solid white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);
          transform: rotate(${ambulance.position.heading}deg);
        ">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M18 18.5C18 19.328 17.328 20 16.5 20C15.672 20 15 19.328 15 18.5C15 17.672 15.672 17 16.5 17C17.328 17 18 17.672 18 18.5ZM7.5 17C6.672 17 6 17.672 6 18.5C6 19.328 6.672 20 7.5 20C8.328 20 9 19.328 9 18.5C9 17.672 8.328 17 7.5 17ZM20 8H17V4H3C1.9 4 1 4.9 1 6V17H3C3 18.66 4.34 20 6 20C7.66 20 9 18.66 9 17H15C15 18.66 16.34 20 18 20C19.66 20 21 18.66 21 17H23V12L20 8ZM19.5 9.5L21.46 12H17V9.5H19.5ZM11 10.5H8V8.5H11V10.5Z"/>
          </svg>
        </div>
      `,
      className: '',
      iconSize: [30, 30],
      iconAnchor: [15, 15]
    });
  };

  return (
    <div className="relative w-full h-full">
      <LeafletMap
        center={[MAP_CONFIG.DEFAULT_CENTER.lat, MAP_CONFIG.DEFAULT_CENTER.lng]}
        zoom={MAP_CONFIG.DEFAULT_ZOOM}
        style={{ width: '100%', height: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution={MAP_CONFIG.ATTRIBUTION}
          url={MAP_CONFIG.TILE_LAYER}
        />

        {/* Ambulance Markers */}
        {filteredAmbulances?.map((ambulance) => (
          <Marker
            key={ambulance.id}
            position={[ambulance.position.lat, ambulance.position.lng]}
            icon={createAmbulanceIcon(ambulance)}
          >
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg">{ambulance.callSign}</h3>
                <p className="text-sm capitalize">Status: {ambulance.status.replace('_', ' ')}</p>
                <p className="text-sm">Type: {ambulance.type}</p>
                <p className="text-sm">Base: {ambulance.baseStation}</p>
                <p className="text-sm">Crew: {ambulance.crew.length} members</p>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Incident Markers */}
        {activeIncidents?.map((incident) => (
          <IncidentMarker
            key={incident.id}
            incident={incident}
            onClick={() => setSelectedIncident(incident)}
          />
        ))}
      </LeafletMap>

      {/* Filter Controls */}
      <div className="absolute top-4 right-4 z-1000">
        <AmbulanceFilter value={statusFilter} onChange={setStatusFilter} />
      </div>

      {/* Dispatch Panel */}
      {selectedIncident && (
        <div className="absolute top-0 right-0 h-full w-96 z-1000">
          <DispatchPanel
            incident={selectedIncident}
            ambulances={ambulances || []}
            onClose={() => setSelectedIncident(null)}
          />
        </div>
      )}
    </div>
  );
};
