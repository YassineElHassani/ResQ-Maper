import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { useFleetCRUD } from '../hooks/useFleetCRUD';
import { ambulancesApi } from '../api/ambulances.api';
import type { Ambulance } from '../types/ambulance.types';

const ambulanceFormSchema = z.object({
  callSign: z.string().min(2, 'Call sign required'),
  type: z.enum(['ALS', 'BLS', 'NEONATAL', 'BARIATRIC']),
  status: z.enum(['available', 'on_mission', 'break', 'maintenance', 'out_of_service']),
  baseStation: z.string().min(2, 'Base station required'),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
  mileage: z.number().min(0),
  condition: z.enum(['good', 'fair', 'poor', 'maintenance']),
  lastMaintenance: z.string(),
  nextMaintenance: z.string(),
  crew: z.array(z.string()),
});

type AmbulanceFormData = z.infer<typeof ambulanceFormSchema>;

interface AmbulanceFormModalProps {
  ambulance: Ambulance | null;
  open: boolean;
  onClose: () => void;
}

export const AmbulanceFormModal = ({ ambulance, open, onClose }: AmbulanceFormModalProps) => {
  const { createAmbulance, updateAmbulance } = useFleetCRUD();
  const isEditMode = !!ambulance;
  const [selectedCrew, setSelectedCrew] = useState<string>('');

  // Fetch all crew members
  const { data: allCrew = [] } = useQuery({
    queryKey: ['crews'],
    queryFn: ambulancesApi.getAllCrew,
  });

  const form = useForm<AmbulanceFormData>({
    resolver: zodResolver(ambulanceFormSchema),
    defaultValues: ambulance ? {
      callSign: ambulance.callSign,
      type: ambulance.type,
      status: ambulance.status,
      baseStation: ambulance.baseStation,
      lat: ambulance.position.lat,
      lng: ambulance.position.lng,
      mileage: ambulance.mileage,
      condition: ambulance.condition,
      lastMaintenance: ambulance.lastMaintenance.split('T')[0],
      nextMaintenance: ambulance.nextMaintenance.split('T')[0],
      crew: ambulance.crew || [],
    } : {
      callSign: '',
      type: 'ALS',
      status: 'available',
      baseStation: '',
      lat: 33.5731,
      lng: -7.5898,
      mileage: 0,
      condition: 'good',
      lastMaintenance: new Date().toISOString().split('T')[0],
      nextMaintenance: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      crew: [],
    },
  });

  // Update form when ambulance changes
  useEffect(() => {
    if (ambulance && open) {
      form.reset({
        callSign: ambulance.callSign,
        type: ambulance.type,
        status: ambulance.status,
        baseStation: ambulance.baseStation,
        lat: ambulance.position.lat,
        lng: ambulance.position.lng,
        mileage: ambulance.mileage,
        condition: ambulance.condition,
        lastMaintenance: ambulance.lastMaintenance.split('T')[0],
        nextMaintenance: ambulance.nextMaintenance.split('T')[0],
        crew: ambulance.crew || [],
      });
    }
  }, [ambulance, open, form]);

  const onSubmit = async (data: AmbulanceFormData) => {
    const { lat, lng, lastMaintenance, nextMaintenance, crew, ...rest } = data;
    
    if (isEditMode && ambulance) {
      await updateAmbulance.mutateAsync({
        id: ambulance.id,
        data: {
          ...rest,
          crew,
          position: {
            ...ambulance.position,
            lat,
            lng,
            lastUpdate: new Date().toISOString(),
          },
          lastMaintenance: new Date(lastMaintenance).toISOString(),
          nextMaintenance: new Date(nextMaintenance).toISOString(),
        },
      });
    } else {
      const newAmbulance = {
        ...rest,
        crew,
        position: { 
          lat, 
          lng, 
          heading: 0, 
          lastUpdate: new Date().toISOString() 
        },
        equipment: [],
        lastMaintenance: new Date(lastMaintenance).toISOString(),
        nextMaintenance: new Date(nextMaintenance).toISOString(),
      };
      await createAmbulance.mutateAsync(newAmbulance);
    }
    
    handleClose();
  };

  const handleClose = () => {
    onClose();
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Ambulance' : 'Add New Ambulance'}</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="callSign"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Call Sign</FormLabel>
                  <FormControl>
                    <Input placeholder="AMB-001" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ALS">ALS (Advanced)</SelectItem>
                        <SelectItem value="BLS">BLS (Basic)</SelectItem>
                        <SelectItem value="NEONATAL">Neonatal</SelectItem>
                        <SelectItem value="BARIATRIC">Bariatric</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="on_mission">On Mission</SelectItem>
                        <SelectItem value="break">Break</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                        <SelectItem value="out_of_service">Out of Service</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="baseStation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Base Station</FormLabel>
                  <FormControl>
                    <Input placeholder="Central Station" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="lat"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Latitude</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.0001"
                        placeholder="33.5731" 
                        {...field}
                        onChange={(e) => field.onChange(parseFloat(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lng"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Longitude</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        step="0.0001"
                        placeholder="-7.5898" 
                        {...field}
                        onChange={(e) => field.onChange(parseFloat(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="mileage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mileage (km)</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        placeholder="0" 
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Condition</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select condition" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="good">Good</SelectItem>
                        <SelectItem value="fair">Fair</SelectItem>
                        <SelectItem value="poor">Poor</SelectItem>
                        <SelectItem value="maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="lastMaintenance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Maintenance</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nextMaintenance"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Next Maintenance</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Crew Assignment */}
            <FormField
              control={form.control}
              name="crew"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Crew Members</FormLabel>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Select
                        value={selectedCrew}
                        onValueChange={(value) => {
                          if (value && !field.value.includes(value)) {
                            field.onChange([...field.value, value]);
                            setSelectedCrew('');
                          }
                        }}
                      >
                        <SelectTrigger className="flex-1">
                          <SelectValue placeholder="Select crew member" />
                        </SelectTrigger>
                        <SelectContent>
                          {allCrew
                            .filter(crew => crew.status === 'active' && !field.value.includes(crew.id))
                            .map((crew) => (
                              <SelectItem key={crew.id} value={crew.id}>
                                {crew.firstName} {crew.lastName} ({crew.role})
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    {/* Selected crew members */}
                    {field.value.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {field.value.map((crewId) => {
                          const crew = allCrew.find(c => c.id === crewId);
                          return crew ? (
                            <Badge key={crewId} variant="secondary" className="px-3 py-1">
                              {crew.firstName} {crew.lastName} - {crew.role}
                              <button
                                type="button"
                                onClick={() => {
                                  field.onChange(field.value.filter(id => id !== crewId));
                                }}
                                className="ml-2 hover:text-destructive"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </Badge>
                          ) : null;
                        })}
                      </div>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={createAmbulance.isPending || updateAmbulance.isPending}
              >
                {createAmbulance.isPending || updateAmbulance.isPending 
                  ? 'Saving...' 
                  : isEditMode ? 'Update Ambulance' : 'Create Ambulance'
                }
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
