import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { login as loginAction, logout as logoutAction, clearError } from '../state/authSlice';
import { selectAuth, selectIsAuthenticated, selectUser } from '../state/authSelectors';
import type { LoginCredentials } from '../types/auth.types';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector(selectAuth);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectUser);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const result = await dispatch(loginAction(credentials));
    if (loginAction.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  }, [dispatch, navigate]);

  const logout = useCallback(async () => {
    await dispatch(logoutAction());
    navigate('/login');
  }, [dispatch, navigate]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    user,
    isAuthenticated,
    isLoading: auth.isLoading,
    error: auth.error,
    login,
    logout,
    clearError: clearAuthError
  };
};
