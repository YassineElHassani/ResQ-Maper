import { useMutation, useQueryClient } from '@tanstack/react-query';
import { incidentsApi } from '../api/incidents.api';
import { useToast } from '@/hooks/useToast';

export const useDeleteIncident = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => incidentsApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incidents'] });
      toast({
        title: 'Success',
        description: 'Incident deleted successfully',
      });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete incident',
        variant: 'destructive',
      });
    },
  });
};
