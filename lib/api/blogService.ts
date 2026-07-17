import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetBlogsParams, GetBlogsResponseData, GetBlogResponseData } from './types';

export const blogService = {
  /**
   * Get All Blogs
   * GET /blogs
   * Purpose: Fetch published blogs list with search and pagination.
   */
  getAllBlogs: async (params?: GetBlogsParams): Promise<ApiResponse<GetBlogsResponseData>> => {
    return axiosInstance.get('/api/v1/blogs', { params });
  },

  /**
   * Get Blog by Slug
   * GET /blogs/:slug
   * Purpose: Fetch single blog details.
   */
  getBlogBySlug: async (slug: string): Promise<ApiResponse<GetBlogResponseData>> => {
    return axiosInstance.get(`/api/v1/blogs/${slug}`);
  },
};

export default blogService;
