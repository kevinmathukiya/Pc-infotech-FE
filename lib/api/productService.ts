import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetProductsParams, GetProductsResponseData, GetProductResponseData } from './types';

export const productService = {
  /**
   * Get All Products
   * GET /products
   * Purpose: Fetch and filter products list with pagination.
   */
  getAllProducts: async (params?: GetProductsParams): Promise<ApiResponse<GetProductsResponseData>> => {
    return axiosInstance.get('/api/v1/products', { params });
  },

  /**
   * Get Product by Slug
   * GET /products/:slug
   * Purpose: Fetch detailed information of a single product.
   */
  getProductBySlug: async (slug: string): Promise<ApiResponse<GetProductResponseData>> => {
    return axiosInstance.get(`/api/v1/products/${slug}`);
  },
};

export default productService;
