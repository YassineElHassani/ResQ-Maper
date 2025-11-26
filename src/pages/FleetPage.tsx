import { useState } from 'react';
import { useAmbulances, useCrew, useEquipment } from '@/features/ambulances/hooks/useAmbulances';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Truck, Package, Plus, Edit, Trash2, Users } from 'lucide-react';
import { AMBULANCE_STATUS } from '@/config/constants';
import type { Ambulance } from '@/features/ambulances/types/ambulance.types';
import { useUpdateAmbulanceStatus } from '@/features/ambulances/hooks/useAmbulances';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { hasPermission } from '@/lib/permissions';
import { AmbulanceFormModal } from '@/features/ambulances/components/AmbulanceFormModal';
import { CrewFormModal } from '@/features/ambulances/components/CrewFormModal';
import { EquipmentFormModal } from '@/features/ambulances/components/EquipmentFormModal';
import { useFleetCRUD } from '@/features/ambulances/hooks/useFleetCRUD';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { AlertCircle } from 'lucide-react';

export const FleetPage = () => {
  const { data: ambulances, isLoading } = useAmbulances();
  const { data: crews } = useCrew();
  const { data: equipment } = useEquipment();
  const { user } = useAuth();
  const canChangeStatus = hasPermission(user?.role, 'canChangeAmbulanceStatus');
  const isFleetManager = user?.role === 'fleet_manager';

  // Modal states
  const [ambulanceFormOpen, setAmbulanceFormOpen] = useState(false);
  const [crewFormOpen, setCrewFormOpen] = useState(false);
  const [equipmentFormOpen, setEquipmentFormOpen] = useState(false);
  
  // Edit states
  const [editingAmbulance, setEditingAmbulance] = useState<Ambulance | null>(null);
  const [editingCrew, setEditingCrew] = useState<any>(null);
  const [editingEquipment, setEditingEquipment] = useState<any>(null);

  // Delete states
  const [deletingAmbulance, setDeletingAmbulance] = useState<Ambulance | null>(null);
  const [deletingCrew, setDeletingCrew] = useState<any>(null);
  const [deletingEquipment, setDeletingEquipment] = useState<any>(null);

  const { deleteAmbulance, deleteCrew, deleteEquipment } = useFleetCRUD();

  const handleEditAmbulance = (ambulance: Ambulance) => {
    setEditingAmbulance(ambulance);
    setAmbulanceFormOpen(true);
  };

  const handleEditCrew = (crew: any) => {
    setEditingCrew(crew);
    setCrewFormOpen(true);
  };

  const handleEditEquipment = (equip: any) => {
    setEditingEquipment(equip);
    setEquipmentFormOpen(true);
  };

  const handleDeleteAmbulance = async () => {
    if (deletingAmbulance) {
      await deleteAmbulance.mutateAsync(deletingAmbulance.id);
      setDeletingAmbulance(null);
    }
  };

  const handleDeleteCrew = async () => {
    if (deletingCrew) {
      await deleteCrew.mutateAsync(deletingCrew.id);
      setDeletingCrew(null);
    }
  };

  const handleDeleteEquipment = async () => {
    if (deletingEquipment) {
      await deleteEquipment.mutateAsync(deletingEquipment.id);
      setDeletingEquipment(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Fleet Management</h1>
          <p className="text-muted-foreground mt-1">Manage ambulances, crews, and equipment</p>
        </div>
      </div>

      {/* Ambulances Grid */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Ambulances</h2>
          {isFleetManager && (
            <Button onClick={() => { setEditingAmbulance(null); setAmbulanceFormOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" />
              Add Ambulance
            </Button>
          )}
        </div>
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-20 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : ambulances && ambulances.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ambulances.map((ambulance) => (
              <AmbulanceCard 
                key={ambulance.id} 
                ambulance={ambulance} 
                canChangeStatus={canChangeStatus}
                isFleetManager={isFleetManager}
                onEdit={handleEditAmbulance}
                onDelete={setDeletingAmbulance}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Truck className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No ambulances found</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Crews Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Crew Members</h2>
          {isFleetManager && (
            <Button onClick={() => { setEditingCrew(null); setCrewFormOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" />
              Add Crew Member
            </Button>
          )}
        </div>
        <Card>
          <CardContent className="pt-6">
            {crews && crews.length > 0 ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4 border-b">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600">{crews.length}</div>
                    <div className="text-sm text-muted-foreground">Total Crew</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600">
                      {crews.filter(c => c.role === 'paramedic').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Paramedics</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600">
                      {crews.filter(c => c.role === 'emt').length}
                    </div>
                    <div className="text-sm text-muted-foreground">EMTs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600">
                      {crews.filter(c => c.role === 'driver').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Drivers</div>
                  </div>
                </div>
                
                {isFleetManager && (
                  <div className="space-y-2">
                    {crews.map((crew) => (
                      <div key={crew.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                        <div className="flex items-center gap-3">
                          <Users className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium">{crew.firstName} {crew.lastName}</p>
                            <p className="text-xs text-muted-foreground capitalize">{crew.role} • {crew.certification}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEditCrew(crew)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => setDeletingCrew(crew)} className="text-red-600 hover:text-red-700">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">No crew members found</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Equipment Section */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Equipment</h2>
          {isFleetManager && (
            <Button onClick={() => { setEditingEquipment(null); setEquipmentFormOpen(true); }}>
              <Plus className="h-4 w-4 mr-2" />
              Add Equipment
            </Button>
          )}
        </div>
        <Card>
          <CardContent className="pt-6">
            {equipment && equipment.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {equipment.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-3">
                      <Package className="h-6 w-6 text-blue-600" />
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground capitalize">{item.category}</p>
                      </div>
                    </div>
                    {isFleetManager && (
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleEditEquipment(item)}>
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => setDeletingEquipment(item)} className="text-red-600 hover:text-red-700">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground">No equipment found</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <AmbulanceFormModal 
        ambulance={editingAmbulance} 
        open={ambulanceFormOpen} 
        onClose={() => { setAmbulanceFormOpen(false); setEditingAmbulance(null); }} 
      />
      <CrewFormModal 
        crew={editingCrew} 
        open={crewFormOpen} 
        onClose={() => { setCrewFormOpen(false); setEditingCrew(null); }} 
      />
      <EquipmentFormModal 
        equipment={editingEquipment} 
        open={equipmentFormOpen} 
        onClose={() => { setEquipmentFormOpen(false); setEditingEquipment(null); }} 
      />

      {/* Delete Confirmation Dialogs */}
      <Dialog open={!!deletingAmbulance} onOpenChange={() => setDeletingAmbulance(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              Delete Ambulance
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete ambulance {deletingAmbulance?.callSign}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingAmbulance(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteAmbulance} disabled={deleteAmbulance.isPending}>
              {deleteAmbulance.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deletingCrew} onOpenChange={() => setDeletingCrew(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              Delete Crew Member
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {deletingCrew?.name}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingCrew(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteCrew} disabled={deleteCrew.isPending}>
              {deleteCrew.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deletingEquipment} onOpenChange={() => setDeletingEquipment(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-600" />
              Delete Equipment
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {deletingEquipment?.name}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingEquipment(null)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDeleteEquipment} disabled={deleteEquipment.isPending}>
              {deleteEquipment.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

interface AmbulanceCardProps {
  ambulance: Ambulance;
  canChangeStatus: boolean;
  isFleetManager: boolean;
  onEdit: (ambulance: Ambulance) => void;
  onDelete: (ambulance: Ambulance) => void;
}

const AmbulanceCard = ({ ambulance, canChangeStatus, isFleetManager, onEdit, onDelete }: AmbulanceCardProps) => {
  const updateStatus = useUpdateAmbulanceStatus();

  const handleStatusChange = (status: string) => {
    if (!canChangeStatus) return;
    updateStatus.mutate({ id: ambulance.id, status: status as typeof AMBULANCE_STATUS[keyof typeof AMBULANCE_STATUS] });
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{ambulance.callSign}</CardTitle>
            <Badge variant="outline" className="capitalize mt-1">
              {ambulance.type}
            </Badge>
          </div>
          {isFleetManager && (
            <div className="flex gap-1">
              <Button variant="ghost" size="sm" onClick={() => onEdit(ambulance)}>
                <Edit className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={() => onDelete(ambulance)} className="text-red-600 hover:text-red-700">
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium">Status</label>
          {canChangeStatus ? (
            <Select value={ambulance.status} onValueChange={handleStatusChange}>
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={AMBULANCE_STATUS.AVAILABLE}>Available</SelectItem>
                <SelectItem value={AMBULANCE_STATUS.ON_MISSION}>On Mission</SelectItem>
                <SelectItem value={AMBULANCE_STATUS.BREAK}>Break</SelectItem>
                <SelectItem value={AMBULANCE_STATUS.MAINTENANCE}>Maintenance</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <div className="mt-1 px-3 py-2 border rounded-md bg-gray-50">
              <Badge variant="outline" className="capitalize">
                {ambulance.status.replace('_', ' ')}
              </Badge>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-muted-foreground">Base</p>
            <p className="font-medium">{ambulance.baseStation}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Crew</p>
            <p className="font-medium">{ambulance.crew.length} members</p>
          </div>
          <div>
            <p className="text-muted-foreground">Mileage</p>
            <p className="font-medium">{ambulance.mileage.toLocaleString()} km</p>
          </div>
          <div>
            <p className="text-muted-foreground">Condition</p>
            <p className="font-medium capitalize">{ambulance.condition}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

