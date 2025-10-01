// src/services/vibeRatingService.js
import axiosInstance from '../utils/axiosInstance';

export const vibeRatingService = {
  // Add or update vibe rating for a place
  async addVibeRating(placeId, ratingData) {
    try {
      const response = await axiosInstance.post(`/places/${placeId}/vibe-ratings`, ratingData);
      return response.data;
    } catch (error) {
      console.error('Error adding vibe rating:', error);
      throw error;
    }
  },

  // Update existing vibe rating
  async updateVibeRating(placeId, ratingData) {
    try {
      const response = await axiosInstance.put(`/places/${placeId}/vibe-ratings`, ratingData);
      return response.data;
    } catch (error) {
      console.error('Error updating vibe rating:', error);
      throw error;
    }
  },

  // Delete vibe rating
  async deleteVibeRating(placeId) {
    try {
      const response = await axiosInstance.delete(`/places/${placeId}/vibe-ratings`);
      return response.data;
    } catch (error) {
      console.error('Error deleting vibe rating:', error);
      throw error;
    }
  },

  // Get user's vibe rating for a place
  async getUserVibeRating(placeId) {
    try {
      const response = await axiosInstance.get(`/places/${placeId}/my-vibe-rating`);
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null; // No rating exists
      }
      console.error('Error fetching user vibe rating:', error);
      throw error;
    }
  }
};