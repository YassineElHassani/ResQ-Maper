import { MapContainer } from '@/features/map/MapContainer';

export const MapPage = () => {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-3xl font-bold">Live Dispatch Map</h1>
        <p className="text-muted-foreground mt-1">Real-time view of ambulances and incidents</p>
      </div>

      <div className="h-[calc(100vh-200px)] rounded-lg overflow-hidden border">
        <MapContainer />
      </div>
    </div>
  );
};
