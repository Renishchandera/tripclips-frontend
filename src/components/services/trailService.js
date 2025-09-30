// src/services/trailService.js
import axiosInstance from "../utils/axiosInstance";

export const trailService = {
  async getTrailByUsername(username) {
    const response = await axiosInstance.get(`/users/trail/${username}`);
    return response.data;
  }
};