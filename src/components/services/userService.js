// src/services/userService.js
import axiosInstance from "../utils/axiosInstance";

export const userService = {
    async getCurrentUserInfo() {
        const response = await axiosInstance.get("/users/profile");
        return response.data;
    },

    async updateCurrentUserInfo(updateData) {
        const response = await axiosInstance.put("/users/profile", updateData);
        return response.data;
    },

    async getMyTrail() {
        const response = await axiosInstance.get("/users/my-trail");
        return response.data;
    }
};