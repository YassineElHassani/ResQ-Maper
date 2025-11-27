import type { IncidentStatus, IncidentSeverity, IncidentType } from '@/config/constants';

export interface Location {
  lat: number;
  lng: number;
  address: string;
  landmark?: string;
}

export interface Patient {
  age: number;
  gender: 'male' | 'female' | 'other';
  condition: string;
  consciousness: 'conscious' | 'unconscious' | 'altered';
}

export interface Caller {
  name: string;
  phone: string;
  relation: 'patient' | 'family' | 'bystander' | 'authority' | 'spouse';
}

export interface Incident {
  id: string;
  status: IncidentStatus;
  severity: IncidentSeverity;
  type: IncidentType;
  location: Location;
  patient: Patient;
  caller: Caller;
  reportedAt: string;
  dispatchedAt?: string;
  arrivedAt?: string;
  completedAt?: string;
  createdBy: string;
  assignedAmbulance?: string | null;
  responseTime?: number;
  hospitalArrival?: string;
  hospital?: string;
  outcome?: string;
  notes?: string;
}

export interface CreateIncidentInput {
  severity: IncidentSeverity;
  type: IncidentType;
  location: Location;
  patient: Patient;
  caller: Caller;
  notes?: string;
}

export interface AssignAmbulanceInput {
  incidentId: string;
  ambulanceId: string;
}
