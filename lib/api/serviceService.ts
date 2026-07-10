import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetServicesParams, GetServicesResponseData, GetServiceResponseData } from './types';

export const serviceService = {
  /**
   * Get All Services
   * GET /services
   * Purpose: Fetch list of services with pagination.
   */
  getAllServices: async (params?: GetServicesParams): Promise<ApiResponse<GetServicesResponseData>> => {
    return axiosInstance.get('/api/v1/services', { params });
  },

  /**
   * Get Service by Slug
   * GET /services/:slug
   * Purpose: Fetch details of a single service.
   */
  getServiceBySlug: async (slug: string): Promise<ApiResponse<GetServiceResponseData>> => {
    return axiosInstance.get(`/api/v1/services/${slug}`);
  },
};

export default serviceService;
