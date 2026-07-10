import { axiosInstance } from './axiosInstance';
import { ApiResponse } from './types';

export const authService = {
  /**
   * Send OTP code to user email
   * POST /auth/forgot-password
   */
  forgotPassword: async (email: string): Promise<ApiResponse<any>> => {
    return axiosInstance.post('/api/v1/auth/forgot-password', { email });
  },

  /**
   * Verify OTP and retrieve a short-lived reset token
   * POST /auth/verify-otp
   */
  verifyOtp: async (email: string, otp: string): Promise<ApiResponse<{ resetToken: string }>> => {
    return axiosInstance.post('/api/v1/auth/verify-otp', { email, otp });
  },

  /**
   * Reset Password using retrieved resetToken
   * POST /auth/reset-password
   */
  resetPassword: async (data: { token: string; password: string }): Promise<ApiResponse<any>> => {
    return axiosInstance.post('/api/v1/auth/reset-password', data);
  },
};

export default authService;
