import { axiosInstance } from './axiosInstance';
import { ApiResponse, UserAuthResponseData, IUser } from './types';

export const userService = {
  /**
   * User Signup
   * POST /users/signup
   */
  signup: async (data: Record<string, unknown>): Promise<ApiResponse<UserAuthResponseData>> => {
    return axiosInstance.post('/users/signup', data);
  },

  /**
   * User Login
   * POST /users/login
   */
  login: async (credentials: Record<string, unknown>): Promise<ApiResponse<UserAuthResponseData>> => {
    return axiosInstance.post('/users/login', credentials);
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
