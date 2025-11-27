import { useMutation, useQueryClient } from '@tanstack/react-query';
import { incidentsApi } from '../api/incidents.api';
import type { CreateIncidentInput } from '../types/incidents.types';
import { useAppSelector } from '@/app/hooks';
import { selectUser } from '@/features/auth/state/authSelectors';

export const useCreateIncident = () => {
  const queryClient = useQueryClient();
  const user = useAppSelector(selectUser);

  return useMutation({
    mutationFn: (data: CreateIncidentInput) => {
      if (!user) throw new Error('User not authenticated');
      return incidentsApi.create(data, user.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incidents'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    }
  });
};
