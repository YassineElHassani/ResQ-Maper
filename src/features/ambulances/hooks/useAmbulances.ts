import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ambulancesApi } from '../api/ambulances.api';
import type { Ambulance } from '../types/ambulance.types';
import type { AmbulanceStatus } from '@/config/constants';
import { REFRESH_INTERVALS } from '@/config/constants';

export const useAmbulances = () => {
  return useQuery({
    queryKey: ['ambulances'],
    queryFn: ambulancesApi.getAll,
    refetchInterval: REFRESH_INTERVALS.FLEET,
    staleTime: 5000
  });
};

export const useAmbulance = (id: string) => {
  return useQuery({
    queryKey: ['ambulances', id],
    queryFn: () => ambulancesApi.getById(id),
    enabled: !!id
  });
};

export const useUpdateAmbulanceStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: AmbulanceStatus }) =>
      ambulancesApi.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    }
  });
};

export const useUpdateAmbulance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Ambulance> }) =>
      ambulancesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
    }
  });
};

export const useCreateAmbulance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ambulancesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
    }
  });
};

export const useDeleteAmbulance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ambulancesApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
    }
  });
};

export const useCrew = () => {
  return useQuery({
    queryKey: ['crew'],
    queryFn: ambulancesApi.getAllCrew
  });
};

export const useEquipment = () => {
  return useQuery({
    queryKey: ['equipment'],
    queryFn: ambulancesApi.getAllEquipment
  });
};
