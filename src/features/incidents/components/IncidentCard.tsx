import { formatDistanceToNow } from 'date-fns';
import type { Incident } from '../types/incidents.types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SEVERITY_COLORS, STATUS_COLORS } from '@/config/constants';
import { MapPin, User, Phone, Clock, Ambulance } from 'lucide-react';

interface IncidentCardProps {
  incident: Incident;
}

export const IncidentCard = ({ incident }: IncidentCardProps) => {
  const getSeverityColor = (severity: string) => {
    return SEVERITY_COLORS[severity as keyof typeof SEVERITY_COLORS] || SEVERITY_COLORS.medium;
  };

  const getStatusColor = (status: string) => {
    return STATUS_COLORS[status as keyof typeof STATUS_COLORS] || STATUS_COLORS.pending;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge 
                style={{ backgroundColor: getSeverityColor(incident.severity) }}
                className="text-white capitalize"
              >
                {incident.severity}
              </Badge>
              <Badge 
                style={{ backgroundColor: getStatusColor(incident.status) }}
                className="text-white capitalize"
              >
                {incident.status.replace('_', ' ')}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground capitalize">
              {incident.type.replace('_', ' ')}
            </p>
          </div>
          <div className="text-right text-sm text-muted-foreground">
            <Clock className="h-4 w-4 inline mr-1" />
            {formatDistanceToNow(new Date(incident.reportedAt), { addSuffix: true })}
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-start gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">{incident.location.address}</p>
              {incident.location.landmark && (
                <p className="text-xs text-muted-foreground">{incident.location.landmark}</p>
              )}
            </div>
          </div>

          <div className="flex items-start gap-2">
            <User className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">
                {incident.patient.gender}, {incident.patient.age} years
              </p>
              <p className="text-xs text-muted-foreground">{incident.patient.condition}</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Phone className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">{incident.caller.name}</p>
              <p className="text-xs text-muted-foreground capitalize">
                {incident.caller.relation} • {incident.caller.phone}
              </p>
            </div>
          </div>

          {incident.assignedAmbulance && (
            <div className="flex items-start gap-2">
              <Ambulance className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium">Assigned Ambulance</p>
                <p className="text-xs text-muted-foreground">{incident.assignedAmbulance}</p>
              </div>
            </div>
          )}
        </div>

        {incident.notes && (
          <div className="pt-2 border-t">
            <p className="text-sm text-muted-foreground">{incident.notes}</p>
          </div>
        )}

        {incident.responseTime && (
          <div className="pt-2 border-t">
            <p className="text-sm">
              <span className="font-medium">Response Time:</span> {incident.responseTime} minutes
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
