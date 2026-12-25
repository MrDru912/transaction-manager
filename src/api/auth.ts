import { apiClient } from './client';
import { RegisterRequest } from '../types/dto/RegisterRequest';
import { LoginRequest } from '../types/dto/LoginRequest';
import { AuthResponse } from '../types/dto/AuthResponse';

export const authApi = {
    
  // POST /api/auth/login
  login: async (loginRequest: LoginRequest): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('auth/login', loginRequest);
    return data;
  },

  // POST /api/auth/register
  register: async (registerRequest: RegisterRequest): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('auth/register', registerRequest);
    return data;
  },

  // POST /api/auth/refresh
  refresh: async (): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('auth/refresh');
    return data;
  },

    // POST /api/auth/logout
  logout: async (): Promise<void> => {
    await apiClient.post<void>('auth/logout');
    localStorage.setItem('access_token', String(null))
    localStorage.setItem('refresh_token', String(null))
  },
} 