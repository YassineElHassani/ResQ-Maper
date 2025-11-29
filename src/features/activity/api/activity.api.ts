import { httpClient } from '@/api/httpClient';
import type { Activity } from '../types/activity.types';

export const activityApi = {
  getAll: async (limit?: number): Promise<Activity[]> => {
    const response = await httpClient.get<Activity[]>('/activities', {
      params: {
        _sort: 'timestamp',
        _order: 'desc',
        ...(limit && { _limit: limit })
      }
    });
    return response.data;
  },

  create: async (activity: Omit<Activity, 'id' | 'timestamp'>): Promise<Activity> => {
    const newActivity = {
      ...activity,
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    const response = await httpClient.post<Activity>('/activities', newActivity);
    return response.data;
  }
};
