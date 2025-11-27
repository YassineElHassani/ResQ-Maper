import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCreateIncident } from '../hooks/useCreateIncident';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2 } from 'lucide-react';
import { INCIDENT_SEVERITY, INCIDENT_TYPE } from '@/config/constants';
import type { CreateIncidentInput } from '../types/incidents.types';

const incidentSchema = z.object({
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  type: z.string().min(1, 'Incident type is required'),
  address: z.string().min(1, 'Address is required'),
  landmark: z.string().optional(),
  lat: z.number(),
  lng: z.number(),
  patientAge: z.number().min(0).max(150),
  patientGender: z.enum(['male', 'female', 'other']),
  patientCondition: z.string().min(1, 'Patient condition is required'),
  consciousness: z.enum(['conscious', 'unconscious', 'altered']),
  callerName: z.string().min(1, 'Caller name is required'),
  callerPhone: z.string().min(1, 'Caller phone is required'),
  callerRelation: z.string().min(1, 'Caller relation is required'),
  notes: z.string().optional()
});

type IncidentFormData = z.infer<typeof incidentSchema>;

interface IncidentFormProps {
  onSuccess?: () => void;
}

export const IncidentForm = ({ onSuccess }: IncidentFormProps) => {
  const createIncident = useCreateIncident();
  
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<IncidentFormData>({
    resolver: zodResolver(incidentSchema),
    defaultValues: {
      lat: 33.5731,
      lng: -7.5898,
      consciousness: 'conscious'
    }
  });

  const onSubmit = async (data: IncidentFormData) => {
    const input: CreateIncidentInput = {
      severity: data.severity,
      type: data.type as any,
      location: {
        lat: data.lat,
        lng: data.lng,
        address: data.address,
        landmark: data.landmark
      },
      patient: {
        age: data.patientAge,
        gender: data.patientGender,
        condition: data.patientCondition,
        consciousness: data.consciousness
      },
      caller: {
        name: data.callerName,
        phone: data.callerPhone,
        relation: data.callerRelation as any
      },
      notes: data.notes
    };

    await createIncident.mutateAsync(input);
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Incident Details */}
      <div className="space-y-4">
        <h3 className="font-semibold">Incident Details</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Severity</Label>
            <Select onValueChange={(value) => setValue('severity', value as any)}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={INCIDENT_SEVERITY.CRITICAL}>Critical</SelectItem>
                <SelectItem value={INCIDENT_SEVERITY.HIGH}>High</SelectItem>
                <SelectItem value={INCIDENT_SEVERITY.MEDIUM}>Medium</SelectItem>
                <SelectItem value={INCIDENT_SEVERITY.LOW}>Low</SelectItem>
              </SelectContent>
            </Select>
            {errors.severity && <p className="text-sm text-destructive mt-1">{errors.severity.message}</p>}
          </div>

          <div>
            <Label>Type</Label>
            <Select onValueChange={(value) => setValue('type', value)}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={INCIDENT_TYPE.CARDIAC_ARREST}>Cardiac Arrest</SelectItem>
                <SelectItem value={INCIDENT_TYPE.TRAFFIC_ACCIDENT}>Traffic Accident</SelectItem>
                <SelectItem value={INCIDENT_TYPE.RESPIRATORY_DISTRESS}>Respiratory Distress</SelectItem>
                <SelectItem value={INCIDENT_TYPE.CHEST_PAIN}>Chest Pain</SelectItem>
                <SelectItem value={INCIDENT_TYPE.FALL}>Fall</SelectItem>
                <SelectItem value={INCIDENT_TYPE.STROKE}>Stroke</SelectItem>
                <SelectItem value={INCIDENT_TYPE.TRAUMA}>Trauma</SelectItem>
                <SelectItem value={INCIDENT_TYPE.OTHER}>Other</SelectItem>
              </SelectContent>
            </Select>
            {errors.type && <p className="text-sm text-destructive mt-1">{errors.type.message}</p>}
          </div>
        </div>

        <div>
          <Label>Address</Label>
          <Input {...register('address')} placeholder="Full address" className="mt-1" />
          {errors.address && <p className="text-sm text-destructive mt-1">{errors.address.message}</p>}
        </div>

        <div>
          <Label>Landmark (Optional)</Label>
          <Input {...register('landmark')} placeholder="Nearby landmark" className="mt-1" />
        </div>
      </div>

      {/* Patient Information */}
      <div className="space-y-4">
        <h3 className="font-semibold">Patient Information</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Age</Label>
            <Input type="number" {...register('patientAge', { valueAsNumber: true })} className="mt-1" />
            {errors.patientAge && <p className="text-sm text-destructive mt-1">{errors.patientAge.message}</p>}
          </div>

          <div>
            <Label>Gender</Label>
            <Select onValueChange={(value) => setValue('patientGender', value as any)}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label>Condition</Label>
          <Input {...register('patientCondition')} placeholder="Describe patient condition" className="mt-1" />
          {errors.patientCondition && <p className="text-sm text-destructive mt-1">{errors.patientCondition.message}</p>}
        </div>

        <div>
          <Label>Consciousness</Label>
          <Select onValueChange={(value) => setValue('consciousness', value as any)} defaultValue="conscious">
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="conscious">Conscious</SelectItem>
              <SelectItem value="unconscious">Unconscious</SelectItem>
              <SelectItem value="altered">Altered</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Caller Information */}
      <div className="space-y-4">
        <h3 className="font-semibold">Caller Information</h3>
        
        <div>
          <Label>Name</Label>
          <Input {...register('callerName')} placeholder="Caller name" className="mt-1" />
          {errors.callerName && <p className="text-sm text-destructive mt-1">{errors.callerName.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Phone</Label>
            <Input {...register('callerPhone')} placeholder="Phone number" className="mt-1" />
            {errors.callerPhone && <p className="text-sm text-destructive mt-1">{errors.callerPhone.message}</p>}
          </div>

          <div>
            <Label>Relation</Label>
            <Select onValueChange={(value) => setValue('callerRelation', value)}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select relation" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="patient">Patient</SelectItem>
                <SelectItem value="family">Family</SelectItem>
                <SelectItem value="bystander">Bystander</SelectItem>
                <SelectItem value="authority">Authority</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Notes */}
      <div>
        <Label>Additional Notes (Optional)</Label>
        <Input {...register('notes')} placeholder="Any additional information" className="mt-1" />
      </div>

      <Button type="submit" className="w-full" disabled={createIncident.isPending}>
        {createIncident.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Create Incident
      </Button>
    </form>
  );
};
