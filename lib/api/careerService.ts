import { axiosInstance } from './axiosInstance';
import { ApiResponse, IAsset } from './types';

export interface ICareer {
  _id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  experienceLevel: string;
  salaryRange?: string;
  description: string;
  requirements: string[];
  benefits?: string[];
  image?: IAsset;
  status: 'active' | 'inactive';
}

export interface GetCareersResponseData {
  careers: ICareer[];
  total: number;
}

export const careerService = {
  getAllCareers: async (params?: Record<string, unknown>): Promise<ApiResponse<GetCareersResponseData>> => {
    return axiosInstance.get('/careers', { params });
  },

  getCareerById: async (id: string): Promise<ApiResponse<{ career: ICareer }>> => {
    return axiosInstance.get(`/careers/${id}`);
  },
};

export default careerService;
