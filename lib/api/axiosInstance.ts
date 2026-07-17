import axios, { AxiosError } from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

export const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Custom error structure for frontend components
export interface ApiError {
  success: false;
  message: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors: any;
  status?: number;
}

// Request interceptor (can be used for adding auth tokens in future)
axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('userToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to extract the response data envelope directly and standardize error structure
axiosInstance.interceptors.response.use(
  (response) => {
    // Resolve directly to the api response body (contains success, message, data)
    return response.data;
  },
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (error: AxiosError<any>) => {
    const formattedError: ApiError = {
      success: false,
      message: error.response?.data?.message || error.message || 'An unexpected error occurred.',
      errors: error.response?.data?.errors || null,
      status: error.response?.status,
    };
    
    // Log error details for easier client-side debugging
    console.error('API Error:', {
      url: error.config?.url,
      status: formattedError.status,
      message: formattedError.message,
    });

    return Promise.reject(formattedError);
  }
);
