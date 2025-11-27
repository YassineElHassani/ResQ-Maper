import { httpClient } from '@/api/httpClient';
import type { Incident, CreateIncidentInput, AssignAmbulanceInput } from '../types/incidents.types';
import type { IncidentStatus } from '@/config/constants';

export const incidentsApi = {
  getAll: async (params?: { status?: IncidentStatus }): Promise<Incident[]> => {
    const response = await httpClient.get<Incident[]>('/incidents', { params });
    return response.data;
  },

  getById: async (id: string): Promise<Incident> => {
    const response = await httpClient.get<Incident>(`/incidents/${id}`);
    return response.data;
  },

  create: async (incident: CreateIncidentInput, userId: string): Promise<Incident> => {
    const newIncident = {
      ...incident,
      status: 'pending' as const,
      reportedAt: new Date().toISOString(),
      createdBy: userId,
      id: `inc-${Date.now()}`
    };
    const response = await httpClient.post<Incident>('/incidents', newIncident);
    return response.data;
  },

  update: async (id: string, data: Partial<Incident>): Promise<Incident> => {
    const response = await httpClient.patch<Incident>(`/incidents/${id}`, data);
    return response.data;
  },

  assignAmbulance: async ({ incidentId, ambulanceId }: AssignAmbulanceInput): Promise<Incident> => {
    const response = await httpClient.patch<Incident>(`/incidents/${incidentId}`, {
      assignedAmbulance: ambulanceId,
      status: 'in_progress',
      dispatchedAt: new Date().toISOString()
    });
    return response.data;
  },

  updateStatus: async (id: string, status: IncidentStatus): Promise<Incident> => {
    const updateData: Partial<Incident> = { status };
    
    if (status === 'completed') {
      updateData.completedAt = new Date().toISOString();
    }
    
    const response = await httpClient.patch<Incident>(`/incidents/${id}`, updateData);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await httpClient.delete(`/incidents/${id}`);
  },
};
