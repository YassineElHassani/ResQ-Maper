import { useMutation, useQueryClient } from '@tanstack/react-query';
import { incidentsApi } from '../api/incidents.api';
import type { Incident } from '../types/incidents.types';
import { useToast } from '@/hooks/useToast';

export const useUpdateIncident = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Incident> }) =>
      incidentsApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incidents'] });
      toast({
        title: 'Success',
        description: 'Incident updated successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update incident',
        variant: 'destructive',
      });
    },
  });
};
