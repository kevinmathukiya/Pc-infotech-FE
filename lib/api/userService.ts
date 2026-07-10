import { axiosInstance } from './axiosInstance';
import { ApiResponse, UserAuthResponseData, IUser } from './types';

export const userService = {
  /**
   * User Signup
   * POST /users/signup
   */
  signup: async (data: any): Promise<ApiResponse<UserAuthResponseData>> => {
    return axiosInstance.post('/api/v1/users/signup', data);
  },

  /**
   * User Login
   * POST /users/login
   */
  login: async (credentials: any): Promise<ApiResponse<UserAuthResponseData>> => {
    return axiosInstance.post('/api/v1/users/login', credentials);
  },

  /**
   * Get Logged In User Profile
   * GET /users/me
   */
  getMe: async (): Promise<ApiResponse<{ user: IUser }>> => {
    return axiosInstance.get('/api/v1/users/me');
  },
};

export default userService;
