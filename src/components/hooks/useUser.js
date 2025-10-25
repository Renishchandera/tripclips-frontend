// src/hooks/useUser.js - COMPLETE VERSION
import { useState, useEffect,useCallback } from 'react';
import { userService } from '../services/userService';
import { useAppDispatch, useAppSelector } from './redux';
import { updateUserData } from '@/store/slices/authSlice';

export function useUser() {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const dispatch = useAppDispatch();
    
    // Use Redux as source of truth, but keep local state for immediate updates
    const { user: reduxUser } = useAppSelector((state) => state.auth);
    const [localUser, setLocalUser] = useState(null);

    // State for videos and trail data
    const [uploadedVideos, setUploadedVideos] = useState([]);
    const [userVideos, setUserVideos] = useState([]);
    const [userTrail, setUserTrail] = useState(null);
    const [myTrail, setMyTrail] = useState(null);
    
    // Loading states for different operations
    const [videosLoading, setVideosLoading] = useState(false);
    const [trailLoading, setTrailLoading] = useState(false);

    // Sync local state with Redux
    useEffect(() => {
        if (reduxUser) {
            setLocalUser(reduxUser);
        }
    }, [reduxUser]);

    useEffect(() => {
        // Only fetch if user doesn't exist in Redux
        if (!reduxUser) {
            fetchUser();
        } else {
            setLoading(false);
        }
    }, [reduxUser]);

    const fetchUser = async () => {
        try {
            setLoading(true);
            setError(null);
            const userData = await userService.getCurrentUserInfo();
            // Update both Redux and local state
            dispatch(updateUserData(userData));
            setLocalUser(userData);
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
            // Update both Redux and local state
            dispatch(updateUserData(updatedUser));
            setLocalUser(updatedUser);
            return updatedUser;
        } catch (err) {
            console.error('Error updating user data:', err);
            throw err;
        }
    };

    // Image upload methods - AUTO SYNC WITH REDUX
    const uploadAvatar = async (imageFile) => {
        try {
            const result = await userService.uploadAvatar(imageFile);
            // 🔥 IMMEDIATELY update both states
            dispatch(updateUserData(result.user));
            setLocalUser(result.user);
            console.log("Avatar uploaded and synced:", result.user);
            return result;
        } catch (err) {
            console.error('Error uploading avatar:', err);
            throw err;
        }
    };

    const uploadBanner = async (imageFile) => {
        try {
            const result = await userService.uploadBanner(imageFile);
            // 🔥 IMMEDIATELY update both states
            dispatch(updateUserData(result.user));
            setLocalUser(result.user);
            console.log("Banner uploaded and synced:", result.user);
            return result;
        } catch (err) {
            console.error('Error uploading banner:', err);
            throw err;
        }
    };

    const removeAvatar = async () => {
        try {
            const result = await userService.removeAvatar();
            dispatch(updateUserData(result.user));
            setLocalUser(result.user);
            return result;
        } catch (err) {
            console.error('Error removing avatar:', err);
            throw err;
        }
    };

    const removeBanner = async () => {
        try {
            const result = await userService.removeBanner();
            dispatch(updateUserData(result.user));
            setLocalUser(result.user);
            return result;
        } catch (err) {
            console.error('Error removing banner:', err);
            throw err;
        }
    };
    //Social Links
    const updateSocialLinks = async (newLinks) => {
         try {
            const updatedUser = await userService.updateSocialLinks(newLinks);
            // Update both Redux and local state
            dispatch(updateUserData(updatedUser));
            setLocalUser(updatedUser);
            return updatedUser;
        } catch (err) {
            console.error('Error updating Links', err);
            throw err;
        }
    }

    // ✅ COMPLETED: Video methods with proper state management
     // 🔥 FIX: Use useCallback to stabilize the video methods
    const getMyUploadedVideos = useCallback(async (page = 1, limit = 12) => {
        try {
            setVideosLoading(true);
            const data = await userService.getMyUploadedVideos(page, limit);
            setUploadedVideos(data.items || data);
            console.log("My uploaded videos fetched:", data);
            return data;
        } catch (err) {
            console.error('Error fetching uploaded videos:', err);
            setError(err.message);
            throw err;
        } finally {
            setVideosLoading(false);
        }
    }, []); // Empty dependencies since we're using userService directly

    const getUserUploadedVideos = useCallback(async (userId, page = 1, limit = 12) => {
        try {
            setVideosLoading(true);
            const data = await userService.getUserUploadedVideos(userId, page, limit);
            const videos = data.items || data;
            setUserVideos(videos);
            console.log("User uploaded videos fetched:", data);
            return videos;
        } catch (err) {
            console.error('Error fetching user videos:', err);
            setError(err.message);
            throw err;
        } finally {
            setVideosLoading(false);
        }
    }, []); // Empty dependencies since we're using userService directly

    const getUserTrail = async (identifier) => {
        try {
            setTrailLoading(true);
            const data = await userService.getUserTrail(identifier);
            setUserTrail(data);
            console.log("User trail fetched:", data);
            return data;
        } catch (err) {
            console.error('Error fetching user trail:', err);
            setError(err.message);
            throw err;
        } finally {
            setTrailLoading(false);
        }
    };

    const getMyTrail = async () => {
        try {
            setTrailLoading(true);
            const data = await userService.getMyTrail();
            setMyTrail(data);
            console.log("My trail fetched:", data);
            return data;
        } catch (err) {
            console.error('Error fetching my trail:', err);
            setError(err.message);
            throw err;
        } finally {
            setTrailLoading(false);
        }
    };

    // Clear methods for state management
    const clearUploadedVideos = () => {
        setUploadedVideos([]);
    };

    const clearUserVideos = () => {
        setUserVideos([]);
    };

    const clearUserTrail = () => {
        setUserTrail(null);
    };

    const clearMyTrail = () => {
        setMyTrail(null);
    };

    // Clear all video and trail data
    const clearAllVideoData = () => {
        setUploadedVideos([]);
        setUserVideos([]);
        setUserTrail(null);
        setMyTrail(null);
    };

    // Use localUser for immediate UI updates, but it's synced with Redux
    return { 
        // User data
        user: localUser || reduxUser,
        loading, 
        error, 
        
        // User profile methods
        updateUser,
        uploadAvatar,
        uploadBanner,
        removeAvatar,
        removeBanner,
        refreshUser: fetchUser,

        // Video data state
        uploadedVideos,
        userVideos,
        userTrail,
        myTrail,
        
        // Loading states
        videosLoading,
        trailLoading,
        
        // Video methods
        getMyUploadedVideos,
        getUserUploadedVideos,
        getUserTrail,
        getMyTrail,

        //Social Links
        updateSocialLinks,
        
        // Clear methods
        clearUploadedVideos,
        clearUserVideos,
        clearUserTrail,
        clearMyTrail,
        clearAllVideoData,

        // Direct service methods (for components that want to handle state themselves)
        service: userService
    };
}