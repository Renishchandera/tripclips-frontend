// // services/placeService.js
// import axiosInstance from "../utils/axiosInstance";

// export const placeService = {
//   // Get single place by ID
//   async getPlaceById(placeId) {
//     try {
//       const response = await axiosInstance.get(`/places/${placeId}`);
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching place:', error);
//       throw error;
//     }
//   },

//   // Get nearby places
//   async getNearbyPlaces(longitude, latitude, maxDistance = 5000) {
//     try {
//       const response = await axiosInstance.get('/places/nearby', {
//         params: { longitude, latitude, maxDistance }
//       });
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching nearby places:', error);
//       throw error;
//     }
//   },

//   // Add review to place
//   async addReview(placeId, reviewData) {
//     try {
//       const response = await axiosInstance.post(`/places/${placeId}/reviews`, reviewData);
//       return response.data;
//     } catch (error) {
//       console.error('Error adding review:', error);
//       throw error;
//     }
//   },

//   // Get trending places
//   async getTrendingPlaces(limit = 10) {
//     try {
//       const response = await axiosInstance.get('/places/trending', {
//         params: { limit }
//       });
//       return response.data;
//     } catch (error) {
//       console.error('Error fetching trending places:', error);
//       throw error;
//     }
//   },

//   // Search places
//   async searchPlaces(query, page = 1, limit = 20) {
//     try {
//       const response = await axiosInstance.get('/places/search', {
//         params: { query, page, limit }
//       });
//       return response.data;
//     } catch (error) {
//       console.error('Error searching places:', error);
//       throw error;
//     }
//   }
// };

// src/services/placeService.js
// src/services/placeService.js
// src/services/placeService.js
import axios from 'axios';
import axiosInstance from '../utils/axiosInstance';

export const placeService = {
  async getPlaces(params = {}) {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(v => queryParams.append(key, v));
      } else if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, value);
      }
    });

    const response = await axiosInstance.get(`/places?${queryParams}`);
    return response.data;
  },
   // Search places for autocomplete
  async searchPlacesAutocomplete(query, limit = 10) {
    try {
      const response = await axiosInstance.get('/places/search/autocomplete', {
        params: { query, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching places for autocomplete:', error);
      throw error;
    }
  },
  
  async getPlaceById(id) {
    const response = await axiosInstance.get(`/places/${id}`);
    return response.data;
  },

  async getNearbyPlaces(latitude, longitude, maxDistance = 5000) {
    const response = await axiosInstance.get('/places/nearby', {
      params: { latitude, longitude, maxDistance }
    });
    return response.data;
  },

  // Add vibe-specific methods
  async getPlacesByVibe(vibeType, minScore = 70, page = 1, limit = 12) {
    const response = await axiosInstance.get('/places/vibe', {
      params: { vibeType, minScore, page, limit }
    });
    return response.data;
  },

  async toggleFeatured(placeId) {
    const response = await axiosInstance.patch(`/places/${placeId}/featured`);
    return response.data;
  }
,
  async getPlaceComments(placeId, page = 1, limit = 10) {
    const response = await axiosInstance.get(`/places/${placeId}/comments`, {
      params: { page, limit }
    });
    return response.data;
  },

  async getPlaceVibeRatings(placeId, page = 1, limit = 10) {
    const response = await axiosInstance.get(`/places/${placeId}/vibe-ratings`, {
      params: { page, limit }
    });
    return response.data;
  },

  async createPlace(place){
    if(place)
    {
      const response = await axiosInstance.post(`/places/`, 
        place
      ) 
      return response.data;
    }
  },

  async updatePlace(id, updatePayload){
    if(id){
      const response = await axiosInstance.put(`/places/${id}`, updatePayload)

      return response;
    }
  }

};