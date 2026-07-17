import { axiosInstance } from './axiosInstance';
import { HealthCheckResponse } from './types';

export const healthService = {
  /**
   * Health Check
   * GET http://localhost:5000/health
   * Purpose: Check if server is running.
   */
  checkHealth: async (): Promise<HealthCheckResponse> => {
    return axiosInstance.get('/health');
  },
};
export default healthService;
