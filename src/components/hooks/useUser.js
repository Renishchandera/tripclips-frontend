// src/hooks/useUser.js
import { useState, useEffect } from 'react';
import { userService } from '../services/userService';

export function useUser() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            setLoading(true);
            setError(null);
            const userData = await userService.getCurrentUserInfo();
            setUser(userData);
        } catch (err) {
            console.error('Error fetching user data:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const updateUser = async (updatedData) => {
        try {
            const updatedUser = await userService.updateCurrentUserInfo(updatedData);
            setUser(updatedUser);
            return updatedUser;
        } catch (err) {
            console.error('Error updating user data:', err);
            throw err;
        }
    };

    // Image upload methods
    const uploadAvatar = async (imageFile) => {
        try {
            const result = await userService.uploadAvatar(imageFile);
            setUser(result.user);
            return result;
        } catch (err) {
            console.error('Error uploading avatar:', err);
            throw err;
        }
    };

    const uploadBanner = async (imageFile) => {
        try {
            const result = await userService.uploadBanner(imageFile);
            setUser(result.user);
            return result;
        } catch (err) {
            console.error('Error uploading banner:', err);
            throw err;
        }
    };

    const removeAvatar = async () => {
        try {
            const result = await userService.removeAvatar();
            setUser(result.user);
            return result;
        } catch (err) {
            console.error('Error removing avatar:', err);
            throw err;
        }
    };

    const removeBanner = async () => {
        try {
            const result = await userService.removeBanner();
            setUser(result.user);
            return result;
        } catch (err) {
            console.error('Error removing banner:', err);
            throw err;
        }
    };

    // ✅ NEW: Add video methods to the hook
    const getMyUploadedVideos = async (page = 1, limit = 12) => {
        try {
            return await userService.getMyUploadedVideos(page, limit);
        } catch (err) {
            console.error('Error fetching uploaded videos:', err);
            throw err;
        }
    };

    const getUserUploadedVideos = async (userId, page = 1, limit = 12) => {
        try {
            const data = await userService.getUserUploadedVideos(userId, page, limit);
            console.log("Fetched user videos:", data);
            return data.items;
        } catch (err) {
            console.error('Error fetching user videos:', err);
            throw err;
        }
    };

    const getUserTrail = async (identifier) => {
        try {
            return await userService.getUserTrail(identifier);
        } catch (err) {
            console.error('Error fetching user trail:', err);
            throw err;
        }
    };

    const getMyTrail = async () => {
        try {
            return await userService.getMyTrail();
        } catch (err) {
            console.error('Error fetching my trail:', err);
            throw err;
        }
    };

    return { 
        user, 
        loading, 
        error, 
        updateUser,
        uploadAvatar,
        uploadBanner,
        removeAvatar,
        removeBanner,
        getMyUploadedVideos, // ✅ Export new methods
        getUserUploadedVideos,
        getUserTrail,
        getMyTrail,
        refreshUser: fetchUser
    };
}