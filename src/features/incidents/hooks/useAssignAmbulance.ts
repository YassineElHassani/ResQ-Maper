import { useMutation, useQueryClient } from '@tanstack/react-query';
import { incidentsApi } from '../api/incidents.api';
import { ambulancesApi } from '@/features/ambulances/api/ambulances.api';
import type { AssignAmbulanceInput } from '../types/incidents.types';

export const useAssignAmbulance = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: AssignAmbulanceInput) => {
      // Update incident
      const incident = await incidentsApi.assignAmbulance(input);
      
      // Update ambulance status
      await ambulancesApi.update(input.ambulanceId, {
        status: 'on_mission',
        currentIncident: input.incidentId
      });
      
      return incident;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incidents'] });
      queryClient.invalidateQueries({ queryKey: ['ambulances'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    }
  });
};
