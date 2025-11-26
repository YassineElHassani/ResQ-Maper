import { httpClient } from '@/api/httpClient';
import type { Ambulance, Crew, Equipment } from '../types/ambulance.types';
import type { AmbulanceStatus } from '@/config/constants';

export const ambulancesApi = {
  getAll: async (): Promise<Ambulance[]> => {
    const response = await httpClient.get<Ambulance[]>('/ambulances');
    return response.data;
  },

  getById: async (id: string): Promise<Ambulance> => {
    const response = await httpClient.get<Ambulance>(`/ambulances/${id}`);
    return response.data;
  },

  updateStatus: async (id: string, status: AmbulanceStatus): Promise<Ambulance> => {
    const response = await httpClient.patch<Ambulance>(`/ambulances/${id}`, { status });
    return response.data;
  },

  update: async (id: string, data: Partial<Ambulance>): Promise<Ambulance> => {
    const response = await httpClient.patch<Ambulance>(`/ambulances/${id}`, data);
    return response.data;
  },

  create: async (ambulance: Omit<Ambulance, 'id'>): Promise<Ambulance> => {
    const response = await httpClient.post<Ambulance>('/ambulances', ambulance);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await httpClient.delete(`/ambulances/${id}`);
  },

  // Crew endpoints
  getAllCrew: async (): Promise<Crew[]> => {
    const response = await httpClient.get<Crew[]>('/crews');
    return response.data;
  },

  getCrewById: async (id: string): Promise<Crew> => {
    const response = await httpClient.get<Crew>(`/crews/${id}`);
    return response.data;
  },

  createCrew: async (crew: Omit<Crew, 'id'>): Promise<Crew> => {
    const response = await httpClient.post<Crew>('/crews', crew);
    return response.data;
  },

  updateCrew: async (id: string, data: Partial<Crew>): Promise<Crew> => {
    const response = await httpClient.patch<Crew>(`/crews/${id}`, data);
    return response.data;
  },

  deleteCrew: async (id: string): Promise<void> => {
    await httpClient.delete(`/crews/${id}`);
  },

  // Equipment endpoints
  getAllEquipment: async (): Promise<Equipment[]> => {
    const response = await httpClient.get<Equipment[]>('/equipment');
    return response.data;
  },

  getEquipmentById: async (id: string): Promise<Equipment> => {
    const response = await httpClient.get<Equipment>(`/equipment/${id}`);
    return response.data;
  },

  createEquipment: async (equipment: Omit<Equipment, 'id'>): Promise<Equipment> => {
    const response = await httpClient.post<Equipment>('/equipment', equipment);
    return response.data;
  },

  updateEquipment: async (id: string, data: Partial<Equipment>): Promise<Equipment> => {
    const response = await httpClient.patch<Equipment>(`/equipment/${id}`, data);
    return response.data;
  },

  deleteEquipment: async (id: string): Promise<void> => {
    await httpClient.delete(`/equipment/${id}`);
  },
};
