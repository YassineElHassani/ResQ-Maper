import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useUpdateIncident } from '../hooks/useUpdateIncident';
import type { Incident } from '../types/incidents.types';

const incidentEditSchema = z.object({
  type: z.enum(['cardiac_arrest', 'traffic_accident', 'respiratory_distress', 'chest_pain', 'fall', 'stroke', 'trauma', 'poisoning', 'burn', 'other']),
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  location: z.object({
    address: z.string().min(5, 'Address must be at least 5 characters'),
    landmark: z.string().optional(),
    lat: z.number(),
    lng: z.number(),
  }),
  patient: z.object({
    age: z.number().min(0).max(150),
    gender: z.enum(['male', 'female', 'other']),
    condition: z.string().min(3, 'Condition description required'),
    consciousness: z.enum(['conscious', 'unconscious', 'altered']),
  }),
  caller: z.object({
    name: z.string().min(2, 'Caller name required'),
    phone: z.string().min(10, 'Valid phone number required'),
    relation: z.enum(['patient', 'family', 'bystander', 'authority', 'spouse']),
  }),
  notes: z.string().optional(),
});

type IncidentEditFormData = z.infer<typeof incidentEditSchema>;

interface IncidentEditModalProps {
  incident: Incident | null;
  open: boolean;
  onClose: () => void;
}

export const IncidentEditModal = ({ incident, open, onClose }: IncidentEditModalProps) => {
  const updateIncident = useUpdateIncident();

  const form = useForm<IncidentEditFormData>({
    resolver: zodResolver(incidentEditSchema),
    defaultValues: incident ? {
      type: incident.type,
      severity: incident.severity,
      location: {
        address: incident.location.address,
        landmark: incident.location.landmark,
        lat: incident.location.lat,
        lng: incident.location.lng,
      },
      patient: incident.patient,
      caller: incident.caller,
      notes: incident.notes || '',
    } : undefined,
  });

  // Update form when incident changes
  useEffect(() => {
    if (incident && open) {
      form.reset({
        type: incident.type,
        severity: incident.severity,
        location: {
          address: incident.location.address,
          landmark: incident.location.landmark,
          lat: incident.location.lat,
          lng: incident.location.lng,
        },
        patient: incident.patient,
        caller: incident.caller,
        notes: incident.notes || '',
      });
    }
  }, [incident, open, form]);

  const onSubmit = async (data: IncidentEditFormData) => {
    if (!incident) return;

    // Transform form data to match API structure
    const updateData = {
      ...data,
      location: {
        address: data.location.address,
        lat: data.location.lat,
        lng: data.location.lng,
        landmark: data.location.landmark,
      },
    };

    await updateIncident.mutateAsync({
      id: incident.id,
      data: updateData,
    });
    
    onClose();
    form.reset();
  };

  const handleClose = () => {
    onClose();
    form.reset();
  };

  if (!incident) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Incident</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Incident Details */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Incident Details</h3>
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
                          <SelectItem value="cardiac_arrest">Cardiac Arrest</SelectItem>
                          <SelectItem value="traffic_accident">Traffic Accident</SelectItem>
                          <SelectItem value="respiratory_distress">Respiratory Distress</SelectItem>
                          <SelectItem value="chest_pain">Chest Pain</SelectItem>
                          <SelectItem value="fall">Fall</SelectItem>
                          <SelectItem value="stroke">Stroke</SelectItem>
                          <SelectItem value="trauma">Trauma</SelectItem>
                          <SelectItem value="poisoning">Poisoning</SelectItem>
                          <SelectItem value="burn">Burn</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="severity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Severity</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select severity" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="critical">Critical</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Location</h3>
              <FormField
                control={form.control}
                name="location.address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Address</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter address" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="location.landmark"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Landmark (Optional)</FormLabel>
                    <FormControl>
                      <Input placeholder="Nearby landmark" {...field} value={field.value || ''} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="location.lat"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Latitude</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          step="any"
                          placeholder="Latitude" 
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
                  name="location.lng"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Longitude</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          step="any"
                          placeholder="Longitude" 
                          {...field}
                          onChange={(e) => field.onChange(parseFloat(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Patient Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Patient Information</h3>
              <div className="grid grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="patient.age"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="Age" 
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="patient.gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Gender</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="patient.consciousness"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Consciousness</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select consciousness" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="conscious">Conscious</SelectItem>
                          <SelectItem value="unconscious">Unconscious</SelectItem>
                          <SelectItem value="altered">Altered</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="patient.condition"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Condition</FormLabel>
                    <FormControl>
                      <Input placeholder="Patient condition" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Caller Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold">Caller Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="caller.name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Caller name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="caller.phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input placeholder="Phone number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="caller.relation"
                  render={({ field }) => (
                    <FormItem className="col-span-2">
                      <FormLabel>Relation to Patient</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select relation" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="patient">Patient</SelectItem>
                          <SelectItem value="family">Family</SelectItem>
                          <SelectItem value="bystander">Bystander</SelectItem>
                          <SelectItem value="authority">Authority</SelectItem>
                          <SelectItem value="spouse">Spouse</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Notes */}
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Additional notes" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={updateIncident.isPending}>
                {updateIncident.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};
