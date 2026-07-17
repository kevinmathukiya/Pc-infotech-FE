import { axiosInstance } from './axiosInstance';
import { ApiResponse, GetFeedbacksResponseData, IFeedback, SubmitFeedbackPayload } from './types';

export const feedbackService = {
  /**
   * Get Approved Feedbacks
   * GET /feedbacks
   * Purpose: Fetch client feedbacks (approved only).
   */
  getFeedbacks: async (page = 1, limit = 10): Promise<ApiResponse<GetFeedbacksResponseData>> => {
    return axiosInstance.get(`/feedbacks?page=${page}&limit=${limit}`);
  },

  /**
   * Submit Feedback
   * POST /feedbacks
   * Purpose: Let clients submit review/feedback.
   */
  submitFeedback: async (payload: SubmitFeedbackPayload): Promise<ApiResponse<{ feedback: IFeedback }>> => {
    return axiosInstance.post('/feedbacks', payload);
  },
};

export default feedbackService;
