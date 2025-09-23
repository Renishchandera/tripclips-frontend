// services/placeService.js
import axiosInstance from "../utils/axiosInstance";

export const placeService = {
  // Get single place by ID
  async getPlaceById(placeId) {
    try {
      const response = await axiosInstance.get(`/places/${placeId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching place:', error);
      throw error;
    }
  },

  // Get nearby places
  async getNearbyPlaces(longitude, latitude, maxDistance = 5000) {
    try {
      const response = await axiosInstance.get('/places/nearby', {
        params: { longitude, latitude, maxDistance }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching nearby places:', error);
      throw error;
    }
  },

  // Add review to place
  async addReview(placeId, reviewData) {
    try {
      const response = await axiosInstance.post(`/places/${placeId}/reviews`, reviewData);
      return response.data;
    } catch (error) {
      console.error('Error adding review:', error);
      throw error;
    }
  },

  // Get trending places
  async getTrendingPlaces(limit = 10) {
    try {
      const response = await axiosInstance.get('/places/trending', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching trending places:', error);
      throw error;
    }
  },

  // Search places
  async searchPlaces(query, page = 1, limit = 20) {
    try {
      const response = await axiosInstance.get('/places/search', {
        params: { query, page, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching places:', error);
      throw error;
    }
  }
};