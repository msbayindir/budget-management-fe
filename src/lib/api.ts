import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Include cookies in all requests
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    console.log('API Error:', error.response?.status, error.response?.data);

    if (error.response?.status === 401 && !originalRequest._retry) {
      console.log('401 detected, attempting token refresh...');
      originalRequest._retry = true;

      try {
        const refreshToken = Cookies.get('refreshToken');
        console.log('Refresh token found:', !!refreshToken);
        
        // Backend expects refresh token as HttpOnly cookie, not in body
        console.log('Sending refresh request to:', `${API_BASE_URL}/api/auth/refresh`);
        
        // Use a new axios instance to avoid interceptor loop
        const refreshResponse = await axios.post(`${API_BASE_URL}/api/auth/refresh`, {}, {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true, // Include cookies in the request
        });

        console.log('Refresh response:', refreshResponse.data);

        if (refreshResponse.data?.success && refreshResponse.data?.data?.accessToken) {
          const { accessToken } = refreshResponse.data.data;
          
          // Update access token cookie
          // Refresh token is automatically updated by backend as HttpOnly cookie
          Cookies.set('accessToken', accessToken);

          console.log('Tokens updated, retrying original request');
          
          // Update the original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        } else {
          throw new Error('Invalid refresh response');
        }
      } catch (refreshError) {
        console.error('Refresh failed:', refreshError);
        // Refresh failed, redirect to login
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        
        // Only redirect if we're not already on login page
        if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
          window.location.href = '/login';
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
