import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetCategoriesParams, GetCategoriesResponseData } from './types';

export const categoryService = {
  /**
   * Get All Categories
   * GET /categories
   * Purpose: Fetch list of categories, optionally filtered by brand ID.
   */
  getAllCategories: async (params?: GetCategoriesParams): Promise<ApiResponse<GetCategoriesResponseData>> => {
    return axiosInstance.get('/api/v1/categories', { params });
  },
};

export default categoryService;
