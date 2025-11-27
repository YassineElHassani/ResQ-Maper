import { useState } from 'react';
import { useIncidents } from '@/features/incidents/hooks/useIncidents';
import { IncidentList } from '@/features/incidents/components/IncidentList';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { IncidentForm } from '@/features/incidents/components/IncidentForm';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { hasPermission } from '@/lib/permissions';

export const IncidentsPage = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { data: incidents, isLoading } = useIncidents();
  const { user } = useAuth();
  const canCreateIncidents = hasPermission(user?.role, 'canCreateIncidents');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Incident History</h1>
          <p className="text-muted-foreground mt-1">View and manage all emergency incidents</p>
        </div>
        {canCreateIncidents && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                New Incident
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Incident</DialogTitle>
              </DialogHeader>
              <IncidentForm onSuccess={() => setIsDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        )}
      </div>

      <IncidentList incidents={incidents} isLoading={isLoading} />
    </div>
  );
};
