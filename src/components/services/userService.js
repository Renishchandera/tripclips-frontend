// services/userService.js
import api from "../utils/axiosInstance";

export const userService = {
    async getCurrentUserInfo() {
        const response = await api.get("/users/profile");
        return response.data;
    },

    async updateCurrentUserInfo(userData) {
        const response = await api.put("/users/profile", userData);
        return response.data;
    },

    // New image upload methods
    async uploadAvatar(imageFile) {
        const formData = new FormData();
        formData.append('avatar', imageFile);

        const response = await api.post("/users/upload-avatar", formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    async uploadBanner(imageFile) {
        const formData = new FormData();
        formData.append('banner', imageFile);

        const response = await api.post("/users/upload-banner", formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    async removeAvatar() {
        const response = await api.delete("/users/avatar");
        return response.data;
    },

    async removeBanner() {
        const response = await api.delete("/users/banner");
        return response.data;
    },
   //  NEW: Add user video methods
  async getMyUploadedVideos(page = 1, limit = 12) {
        const response = await api.get(`/users/uploaded-videos/my-videos?page=${page}&limit=${limit}`);
        console.log('My uploaded videos response:', response);
        return response.data;
    },

    async getUserUploadedVideos(userId, page = 1, limit = 12) {
        const response = await api.get(`/users/${userId}/uploaded-videos?page=${page}&limit=${limit}`);
        return response.data;
    },

    async getUserTrail(identifier) {
        const response = await api.get(`/users/trail/${identifier}`);
        return response.data;
    },

    async getMyTrail() {
        const response = await api.get("/users/my-trail");
        return response.data;
    },
    async getSocialLinks() {
        const response = await api.get("/users/social-links");
        return response.data;
    },

    async updateSocialLinks(linksData) {
        const response = await api.put("/users/social-links", linksData);
        return response.data;
    },

    async addCustomLink(linkData) {
        const response = await api.post("/users/custom-link", linkData);
        return response.data;
    },

    async removeCustomLink(linkIndex) {
        const response = await api.delete(`/users/custom-link/${linkIndex}`);
        return response.data;
    },

    // Convenience method to update website only
    async updateWebsite(websiteUrl) {
        const response = await api.put("/users/social-links", {
            website: websiteUrl
        });
        return response.data;
    },

    // Convenience method to update specific social platform
    async updateSocialPlatform(platform, url) {
        const response = await api.put("/users/social-links", {
            socialLinks: {
                [platform]: url
            }
        });
        return response.data;
    },

    // Bulk update method for multiple platforms
    async updateMultipleSocialLinks(platforms) {
        const response = await api.put("/users/social-links", {
            socialLinks: platforms
        });
        return response.data;
    },

    // Method to clear all social links
    async clearAllSocialLinks() {
        const response = await api.put("/users/social-links", {
            website: "",
            socialLinks: {
                youtube: "",
                twitter: "",
                instagram: "",
                facebook: "",
                tiktok: "",
                linkedin: "",
                github: "",
                twitch: "",
                discord: "",
                customLinks: []
            }
        });
        return response.data;
    },

    //Users Search Auto Complete
  async searchUsersAutoComplete(query, limit = 10) {
    try {
      const response = await api.get('/users/search/autocomplete', {
        params: { query, limit }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching users for autocomplete:', error);
      throw error;
    }
  },
};