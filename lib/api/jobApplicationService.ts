import { axiosInstance } from './axiosInstance';
import { ApiResponse } from './types';

export const jobApplicationService = {
  submitApplication: async (formData: FormData): Promise<ApiResponse<{ application: any }>> => {
    return axiosInstance.post('/job-applications', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default jobApplicationService;
