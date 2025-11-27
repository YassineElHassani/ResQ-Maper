import { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import type { Incident } from '../types/incidents.types';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { SEVERITY_COLORS, STATUS_COLORS } from '@/config/constants';
import { MapPin, User, Phone, Clock, Ambulance, Edit, Trash2, AlertCircle } from 'lucide-react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { hasPermission } from '@/lib/permissions';
import { useDeleteIncident } from '../hooks/useDeleteIncident';

interface IncidentActionsCardProps {
  incident: Incident;
  onEdit?: (incident: Incident) => void;
}

export const IncidentActionsCard = ({ incident, onEdit }: IncidentActionsCardProps) => {
  const { user } = useAuth();
  const canEdit = hasPermission(user?.role, 'canCreateIncidents'); // Dispatchers can edit
  const deleteIncident = useDeleteIncident();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const getSeverityColor = (severity: string) => {
    return SEVERITY_COLORS[severity as keyof typeof SEVERITY_COLORS] || SEVERITY_COLORS.medium;
  };

  const getStatusColor = (status: string) => {
    return STATUS_COLORS[status as keyof typeof STATUS_COLORS] || STATUS_COLORS.pending;
  };

  const handleDelete = async () => {
    await deleteIncident.mutateAsync(incident.id);
    setShowDeleteDialog(false);
  };

  return (
    <>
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
            <div className="flex items-center gap-2">
              <div className="text-right text-sm text-muted-foreground">
                <Clock className="h-4 w-4 inline mr-1" />
                {formatDistanceToNow(new Date(incident.reportedAt), { addSuffix: true })}
              </div>
              {canEdit && incident.status === 'pending' && (
                <div className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit?.(incident)}
                    title="Edit incident"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDeleteDialog(true)}
                    title="Delete incident"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground mt-1 shrink-0" />
              <div>
                <p className="text-sm font-medium">{incident.location.address}</p>
                {incident.location.landmark && (
                  <p className="text-xs text-muted-foreground">{incident.location.landmark}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2">
              <User className="h-4 w-4 text-muted-foreground mt-1 shrink-0" />
              <div>
                <p className="text-sm font-medium">
                  {incident.patient.gender}, {incident.patient.age} years
                </p>
                <p className="text-xs text-muted-foreground">{incident.patient.condition}</p>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <Phone className="h-4 w-4 text-muted-foreground mt-1 shrink-0" />
              <div>
                <p className="text-sm font-medium">{incident.caller.name}</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {incident.caller.relation} • {incident.caller.phone}
                </p>
              </div>
            </div>

            {incident.assignedAmbulance && (
              <div className="flex items-start gap-2">
                <Ambulance className="h-4 w-4 text-blue-600 mt-1 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-blue-600">{incident.assignedAmbulance}</p>
                  <p className="text-xs text-muted-foreground">Assigned</p>
                </div>
              </div>
            )}
          </div>

          {incident.notes && (
            <div className="pt-2 border-t">
              <p className="text-sm text-muted-foreground">{incident.notes}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              Delete Incident
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this incident? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg space-y-2">
              <p className="text-sm"><strong>Type:</strong> {incident.type.replace('_', ' ')}</p>
              <p className="text-sm"><strong>Location:</strong> {incident.location.address}</p>
              <p className="text-sm"><strong>Reported:</strong> {formatDistanceToNow(new Date(incident.reportedAt), { addSuffix: true })}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDelete}
              disabled={deleteIncident.isPending}
            >
              {deleteIncident.isPending ? 'Deleting...' : 'Delete Incident'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
