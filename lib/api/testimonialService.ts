import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetTestimonialsResponseData } from './types';

export const testimonialService = {
  /**
   * Get All Testimonials
   * GET /testimonials
   * Purpose: Fetch client testimonials.
   */
  getAllTestimonials: async (): Promise<ApiResponse<GetTestimonialsResponseData>> => {
    return axiosInstance.get('/api/v1/testimonials');
  },
};

export default testimonialService;
