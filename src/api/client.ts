import axios from 'axios';

export const apiClient = axios.create({
  // baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
    baseURL: 'http://localhost:8080/api',
    headers: {
      'Content-Type': 'application/json',
    },
    withCredentials: true, // sending requests with HttpOnly cookie with refresh token
});

apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
