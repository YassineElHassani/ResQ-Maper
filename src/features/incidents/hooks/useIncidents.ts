import { useQuery } from '@tanstack/react-query';
import { incidentsApi } from '../api/incidents.api';
import type { IncidentStatus } from '@/config/constants';
import { REFRESH_INTERVALS } from '@/config/constants';

export const useIncidents = (status?: IncidentStatus) => {
  return useQuery({
    queryKey: ['incidents', status],
    queryFn: () => incidentsApi.getAll(status ? { status } : undefined),
    refetchInterval: REFRESH_INTERVALS.INCIDENTS,
    staleTime: 3000
  });
};

export const useIncident = (id: string) => {
  return useQuery({
    queryKey: ['incidents', id],
    queryFn: () => incidentsApi.getById(id),
    enabled: !!id
  });
};
