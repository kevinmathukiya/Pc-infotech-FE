import { axiosInstance } from './axiosInstance';
import { HealthCheckResponse } from './types';

export const healthService = {
  /**
   * Health Check
   * GET http://localhost:5000/health
   * Purpose: Check if server is running.
   */
  checkHealth: async (): Promise<HealthCheckResponse> => {
    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';
    return axiosInstance.get('/health', {
      baseURL: serverUrl,
    });
  },
};
export default healthService;
