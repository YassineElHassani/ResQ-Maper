import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ambulancesApi } from '../api/ambulances.api';
import type { Ambulance, Crew, Equipment } from '../types/ambulance.types';
import { useToast } from '@/hooks/useToast';

// Ambulance CRUD hooks
export const useCreateAmbulance = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (ambulance: Omit<Ambulance, 'id'>) =>
      ambulancesApi.create(ambulance),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
      toast({
        title: 'Success',
        description: 'Ambulance created successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create ambulance',
        variant: 'destructive',
      });
    },
  });
};

export const useUpdateAmbulance = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Ambulance> }) =>
      ambulancesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
      toast({
        title: 'Success',
        description: 'Ambulance updated successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update ambulance',
        variant: 'destructive',
      });
    },
  });
};

export const useDeleteAmbulance = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => ambulancesApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
      toast({
        title: 'Success',
        description: 'Ambulance deleted successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete ambulance',
        variant: 'destructive',
      });
    },
  });
};

// Crew CRUD hooks
export const useCreateCrew = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (crew: Omit<Crew, 'id'>) =>
      ambulancesApi.createCrew(crew),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crews'] });
      toast({
        title: 'Success',
        description: 'Crew member added successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add crew member',
        variant: 'destructive',
      });
    },
  });
};

export const useUpdateCrew = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Crew> }) =>
      ambulancesApi.updateCrew(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crews'] });
      toast({
        title: 'Success',
        description: 'Crew member updated successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update crew member',
        variant: 'destructive',
      });
    },
  });
};

export const useDeleteCrew = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => ambulancesApi.deleteCrew(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crews'] });
      toast({
        title: 'Success',
        description: 'Crew member removed successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to remove crew member',
        variant: 'destructive',
      });
    },
  });
};

// Equipment CRUD hooks
export const useCreateEquipment = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (equipment: Omit<Equipment, 'id'>) =>
      ambulancesApi.createEquipment(equipment),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment'] });
      toast({
        title: 'Success',
        description: 'Equipment added successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add equipment',
        variant: 'destructive',
      });
    },
  });
};

export const useUpdateEquipment = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Equipment> }) =>
      ambulancesApi.updateEquipment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment'] });
      toast({
        title: 'Success',
        description: 'Equipment updated successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update equipment',
        variant: 'destructive',
      });
    },
  });
};

export const useDeleteEquipment = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => ambulancesApi.deleteEquipment(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['equipment'] });
      toast({
        title: 'Success',
        description: 'Equipment removed successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to remove equipment',
        variant: 'destructive',
      });
    },
  });
};

// Export all hooks as a single object for convenience
export const useFleetCRUD = () => ({
  createAmbulance: useCreateAmbulance(),
  updateAmbulance: useUpdateAmbulance(),
  deleteAmbulance: useDeleteAmbulance(),
  createCrew: useCreateCrew(),
  updateCrew: useUpdateCrew(),
  deleteCrew: useDeleteCrew(),
  createEquipment: useCreateEquipment(),
  updateEquipment: useUpdateEquipment(),
  deleteEquipment: useDeleteEquipment(),
});
