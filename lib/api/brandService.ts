import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetBrandsParams, GetBrandsResponseData, GetBrandResponseData } from './types';

export const brandService = {
  /**
   * Get All Brands
   * GET /brands
   * Purpose: Fetch list of brands for listing page or filters.
   */
  getAllBrands: async (params?: GetBrandsParams): Promise<ApiResponse<GetBrandsResponseData>> => {
    return axiosInstance.get('/api/v1/brands', { params });
  },

  /**
   * Get Brand by Slug
   * GET /brands/:slug
   * Purpose: Fetch details of a single brand.
   */
  getBrandBySlug: async (slug: string): Promise<ApiResponse<GetBrandResponseData>> => {
    return axiosInstance.get(`/api/v1/brands/${slug}`);
  },
};

export default brandService;
