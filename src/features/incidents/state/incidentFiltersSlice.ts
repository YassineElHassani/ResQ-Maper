import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { IncidentStatus, IncidentSeverity } from '@/config/constants';

export interface IncidentFilters {
  status: IncidentStatus | 'all';
  severity: IncidentSeverity | 'all';
  searchTerm: string;
}

const initialState: IncidentFilters = {
  status: 'all',
  severity: 'all',
  searchTerm: ''
};

const incidentFiltersSlice = createSlice({
  name: 'incidentFilters',
  initialState,
  reducers: {
    setStatusFilter: (state, action: PayloadAction<IncidentStatus | 'all'>) => {
      state.status = action.payload;
    },
    setSeverityFilter: (state, action: PayloadAction<IncidentSeverity | 'all'>) => {
      state.severity = action.payload;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    resetFilters: () => initialState
  }
});

export const { setStatusFilter, setSeverityFilter, setSearchTerm, resetFilters } = incidentFiltersSlice.actions;
export default incidentFiltersSlice.reducer;
