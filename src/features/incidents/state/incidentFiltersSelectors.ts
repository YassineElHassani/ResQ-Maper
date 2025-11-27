import type { RootState } from '@/app/store';

export const selectIncidentFilters = (state: RootState) => state.incidentFilters;
export const selectStatusFilter = (state: RootState) => state.incidentFilters.status;
export const selectSeverityFilter = (state: RootState) => state.incidentFilters.severity;
export const selectSearchTerm = (state: RootState) => state.incidentFilters.searchTerm;
