import { configureStore } from '@reduxjs/toolkit';
import authReducer from '@/features/auth/state/authSlice';
import incidentFiltersReducer from '@/features/incidents/state/incidentFiltersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    incidentFilters: incidentFiltersReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false
    })
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
