// services/subscriptionService.js
import axiosInstance from "../utils/axiosInstance";

export const subscriptionService = {
  // Get current user's subscribed channels
  async getSubscribedTrails() {
    try {
      const response = await axiosInstance.get('/subscriptions/my-subscriptions');
      return response.data;
    } catch (error) {
      console.error('Error fetching subscriptions:', error);
      throw error;
    }
  },

  // Get latest videos from channels the current user is subscribed to
  async getSubscribedVideos(page = 1, limit = 20) {
    try {
      const response = await axiosInstance.get('/subscriptions/my-subscriptions/videos', {
        params: { page, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching subscribed videos:', error);
      throw error;
    }
  },

  // Subscribe to a channel
  async subscribeToChannel(channelId) {
    try {
      const response = await axiosInstance.post(`/subscriptions/${channelId}/subscribe`);
      return response.data;
    } catch (error) {
      console.error('Error subscribing:', error);
      throw error;
    }
  },

  // Unsubscribe from a channel
  async unsubscribeFromChannel(channelId) {
    try {
      const response = await axiosInstance.delete(`/subscriptions/${channelId}/unsubscribe`);
      return response.data;
    } catch (error) {
      console.error('Error unsubscribing:', error);
      throw error;
    }
  },

  // Check if current user is subscribed to a channel
  async checkSubscription(channelId) {
    try {
      const response = await axiosInstance.get(`/subscriptions/check/${channelId}`);
      return response.data;
    } catch (error) {
      console.error('Error checking subscription:', error);
      throw error;
    }
  }
};