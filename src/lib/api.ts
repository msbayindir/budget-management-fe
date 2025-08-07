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

// Track refresh attempts to prevent multiple simultaneous requests
let isRefreshing = false;
let failedQueue: Array<{resolve: Function, reject: Function}> = [];

const processQueue = (error: any, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  
  failedQueue = [];
};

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

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // If refresh is already in progress, queue this request
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(token => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        }).catch(err => {
          return Promise.reject(err);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Track userData cookie during refresh
        console.log('UserData cookie before refresh:', Cookies.get('userData'));
        
        // Use a new axios instance to avoid interceptor loop
        // Backend will automatically read refresh token from HttpOnly cookie
        const refreshResponse = await axios.post(`${API_BASE_URL}/api/auth/refresh`, {}, {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true, // Include cookies in the request
        });

        if (refreshResponse.data?.success && refreshResponse.data?.data?.accessToken) {
          const { accessToken } = refreshResponse.data.data;
          
          // Update access token cookie
          // Refresh token is automatically updated by backend as HttpOnly cookie
          Cookies.set('accessToken', accessToken);
          
          console.log('UserData cookie after refresh:', Cookies.get('userData'));
          
          // Trigger AuthContext to re-check user state
          // Force a re-render by updating a timestamp in userData cookie
          const userData = Cookies.get('userData');
          if (userData) {
            try {
              const userObj = JSON.parse(userData);
              userObj._refreshed = Date.now(); // Add timestamp to force re-render
              Cookies.set('userData', JSON.stringify(userObj));
              
              // Dispatch a custom event to notify AuthContext
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new CustomEvent('tokenRefreshed', { detail: { user: userObj } }));
              }
            } catch (error) {
              console.error('Error updating userData after refresh:', error);
            }
          }
          
          // Update the original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          
          // Process queued requests
          processQueue(null, accessToken);
          
          const retryResponse = await api(originalRequest);
          return retryResponse;
        } else {
          throw new Error('Invalid refresh response');
        }
      } catch (refreshError) {
        console.log('Refresh failed - refresh token expired');
        console.log('UserData cookie before cleanup:', Cookies.get('userData'));
        
        // Process queued requests with error
        processQueue(refreshError, null);
        
        // Refresh failed, redirect to login
        Cookies.remove('accessToken');
        Cookies.remove('userData');
        
        // Only redirect if we're not already on login page
        if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
          // Save current URL to return after login
          const currentUrl = window.location.pathname + window.location.search;
          sessionStorage.setItem('redirectAfterLogin', currentUrl);
          window.location.href = '/login';
        }
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api;
