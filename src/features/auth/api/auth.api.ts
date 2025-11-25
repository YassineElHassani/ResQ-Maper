import { httpClient } from '@/api/httpClient';
import type { LoginCredentials, AuthResponse, User } from '../types/auth.types';
import { STORAGE_KEYS } from '@/config/constants';

// Simulate authentication since json-server doesn't have auth
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    // Get users from json-server
    const response = await httpClient.get<User[]>('/users', {
      params: {
        username: credentials.username
      }
    });

    const user = response.data[0];

    if (!user || credentials.password !== 'password123') {
      throw new Error('Invalid credentials');
    }

    // Generate a simple token (in production, this would come from backend)
    const token = btoa(`${user.id}:${user.username}:${Date.now()}`);

    return {
      user,
      token
    };
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
  },

  getCurrentUser: async (): Promise<User | null> => {
    const userData = localStorage.getItem(STORAGE_KEYS.USER_DATA);
    if (!userData) return null;
    
    try {
      return JSON.parse(userData);
    } catch {
      return null;
    }
  }
};
