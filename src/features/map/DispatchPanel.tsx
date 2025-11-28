import { useState } from 'react';
import type { Incident } from '@/features/incidents/types/incidents.types';
import type { Ambulance } from '@/features/ambulances/types/ambulance.types';
import { useAssignAmbulance } from '@/features/incidents/hooks/useAssignAmbulance';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Truck, MapPin, User, Phone } from 'lucide-react';
import { SEVERITY_COLORS, AMBULANCE_STATUS } from '@/config/constants';
import { calculateDistance } from '@/lib/haversine';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { hasPermission } from '@/lib/permissions';

interface DispatchPanelProps {
  incident: Incident;
  ambulances: Ambulance[];
  onClose: () => void;
}

export const DispatchPanel = ({ incident, ambulances, onClose }: DispatchPanelProps) => {
  const [selectedAmbulance, setSelectedAmbulance] = useState<string | null>(null);
  const assignAmbulance = useAssignAmbulance();
  const { user } = useAuth();
  const canAssign = hasPermission(user?.role, 'canAssignAmbulances');

  const availableAmbulances = ambulances
    .filter(amb => amb.status === AMBULANCE_STATUS.AVAILABLE)
    .map(amb => ({
      ...amb,
      distance: calculateDistance(
        incident.location.lat,
        incident.location.lng,
        amb.position.lat,
        amb.position.lng
      )
    }))
    .sort((a, b) => a.distance - b.distance);

  const handleAssign = async () => {
    if (!selectedAmbulance) return;

    await assignAmbulance.mutateAsync({
      incidentId: incident.id,
      ambulanceId: selectedAmbulance
    });

    onClose();
  };

  return (
    <Card className="h-full rounded-none border-0 shadow-xl">
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <CardTitle>Dispatch Ambulance</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6 overflow-y-auto h-[calc(100%-80px)]">
        {/* Incident Details */}
        <div className="space-y-4 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Incident Details</h3>
            <div className="space-y-2">
              <Badge
                style={{ backgroundColor: SEVERITY_COLORS[incident.severity] }}
                className="text-white capitalize"
              >
                {incident.severity}
              </Badge>
              <p className="text-sm capitalize">{incident.type.replace('_', ' ')}</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground mt-1" />
              <div>
                <p className="text-sm font-medium">{incident.location.address}</p>
                {incident.location.landmark && (
                  <p className="text-xs text-muted-foreground">{incident.location.landmark}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2">
              <User className="h-4 w-4 text-muted-foreground mt-1" />
              <div>
                <p className="text-sm">
                  {incident.patient.gender}, {incident.patient.age} years
                </p>
                <p className="text-xs text-muted-foreground">{incident.patient.condition}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Phone className="h-4 w-4 text-muted-foreground mt-1" />
              <div>
                <p className="text-sm">{incident.caller.name}</p>
                <p className="text-xs text-muted-foreground">{incident.caller.phone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Available Ambulances */}
        <div>
          <h3 className="font-semibold mb-3">Available Ambulances</h3>
          {availableAmbulances.length > 0 ? (
            <div className="space-y-2">
              {availableAmbulances.map((ambulance) => (
                <div
                  key={ambulance.id}
                  className={`p-3 border rounded-lg ${
                    canAssign ? 'cursor-pointer' : 'cursor-default'
                  } transition-colors ${
                    selectedAmbulance === ambulance.id && canAssign
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                      : 'hover:border-gray-400'
                  }`}
                  onClick={() => canAssign && setSelectedAmbulance(ambulance.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Truck className="h-4 w-4" />
                      <span className="font-medium">{ambulance.callSign}</span>
                    </div>
                    <Badge variant="outline">{ambulance.type}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p>Distance: {ambulance.distance.toFixed(2)} km</p>
                    <p>ETA: ~{Math.ceil(ambulance.distance * 2)} min</p>
                    <p>Crew: {ambulance.crew.length} members</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Truck className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No ambulances available</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {availableAmbulances.length > 0 && (
          <div className="mt-6 space-y-2">
            {canAssign ? (
              <Button
                className="w-full"
                onClick={handleAssign}
                disabled={!selectedAmbulance || assignAmbulance.isPending}
              >
                {assignAmbulance.isPending ? 'Dispatching...' : 'Dispatch Selected Ambulance'}
              </Button>
            ) : (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
                You don't have permission to dispatch ambulances. Only dispatchers can assign ambulances to incidents.
              </div>
            )}
            <Button
              variant="outline"
              className="w-full"
              onClick={onClose}
            >
              {canAssign ? 'Cancel' : 'Close'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
