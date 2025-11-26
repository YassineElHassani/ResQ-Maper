import type { AmbulanceStatus, AmbulanceType } from '@/config/constants';

export interface Position {
  lat: number;
  lng: number;
  heading: number;
  lastUpdate: string;
}

export interface Ambulance {
  id: string;
  callSign: string;
  status: AmbulanceStatus;
  type: AmbulanceType;
  position: Position;
  crew: string[];
  equipment: string[];
  baseStation: string;
  currentIncident?: string;
  mileage: number;
  condition: 'good' | 'fair' | 'poor' | 'maintenance';
  lastMaintenance: string;
  nextMaintenance: string;
}

export interface Crew {
  id: string;
  firstName: string;
  lastName: string;
  role: 'paramedic' | 'emt' | 'nurse' | 'driver';
  certification: string;
  certificationExpiry: string;
  phone: string;
  status: 'active' | 'inactive' | 'on_leave';
  hireDate: string;
}

export interface Equipment {
  id: string;
  name: string;
  category: string;
  status: 'operational' | 'maintenance' | 'out_of_service';
  required: boolean;
  lastInspection: string;
  nextInspection: string;
}
