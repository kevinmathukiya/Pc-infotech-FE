import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetCmsResponseData } from './types';

export const cmsService = {
  /**
   * Get CMS Content
   * GET /cms
   * Purpose: Fetch hero slider, featured products, sections, and choose us options.
   */
  getCms: async (): Promise<ApiResponse<GetCmsResponseData>> => {
    return axiosInstance.get('/api/v1/cms');
  },
};

export default cmsService;
