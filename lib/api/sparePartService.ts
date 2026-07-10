import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetSparePartsParams, GetSparePartsResponseData, ISparePart } from './types';

export const sparePartService = {
  /**
   * Get All Spare Parts
   * GET /spare-parts
   * Purpose: Fetch and filter spare parts list with pagination.
   */
  getAllSpareParts: async (params?: GetSparePartsParams): Promise<ApiResponse<GetSparePartsResponseData>> => {
    const url = params?.search ? '/api/v1/spare-parts/search' : '/api/v1/spare-parts';
    return axiosInstance.get(url, { params });
  },

  /**
   * Get Spare Parts for a Specific Product
   * GET /products/:productId/spare-parts
   * Purpose: Fetch spare parts belonging to a parent product ID.
   */
  getSparePartsByProduct: async (productId: string): Promise<ApiResponse<{ spareParts: ISparePart[] }>> => {
    return axiosInstance.get(`/api/v1/products/${productId}/spare-parts`);
  },

  /**
   * Get Spare Part by ID or Slug
   * GET /spare-parts/:idOrSlug
   * Purpose: Fetch single spare part details.
   */
  getSparePartByIdOrSlug: async (idOrSlug: string): Promise<ApiResponse<{ sparePart: ISparePart }>> => {
    return axiosInstance.get(`/api/v1/spare-parts/${idOrSlug}`);
  },
};

export default sparePartService;
