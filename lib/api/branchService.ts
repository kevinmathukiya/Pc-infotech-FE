import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetBranchesResponseData } from './types';

export const branchService = {
  /**
   * Get All Branches
   * GET /branches
   * Purpose: Fetch address, map, and contact details of all branches.
   */
  getAllBranches: async (): Promise<ApiResponse<GetBranchesResponseData>> => {
    return axiosInstance.get('/api/v1/branches');
  },
};

export default branchService;
