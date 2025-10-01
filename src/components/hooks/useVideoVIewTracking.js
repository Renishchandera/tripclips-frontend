// hooks/useVideoViewTracking.js
import { useRef, useEffect } from 'react';
import api from '../utils/axiosInstance';

export function useVideoViewTracking(videoId) {
  const viewIdRef = useRef(null);
  const watchStartTimeRef = useRef(null);
  const watchTimerRef = useRef(null);

  const recordView = async () => {
    if (!videoId || viewIdRef.current) return;
    
    try {
      const response = await api.post(`/videos/${videoId}/view`);
      if (response.data.counted && response.data.viewId) {
        viewIdRef.current = response.data.viewId;
        console.log("✅ View recorded:", viewIdRef.current);
      }
    } catch (error) {
      console.error("❌ Failed to record view:", error);
    }
  };

  const updateWatchDuration = async (duration, completed = false) => {
    if (!viewIdRef.current) return;
    
    try {
      await api.put(`/views/${viewIdRef.current}/duration`, {
        duration: Math.floor(duration),
        completed: completed
      });
    } catch (error) {
      console.error("Failed to update watch duration:", error);
    }
  };

  const startTracking = () => {
    if (watchTimerRef.current) return;
    
    watchStartTimeRef.current = Date.now();
    
    // Record view when tracking starts
    recordView();
    
    // Update every 15 seconds
    watchTimerRef.current = setInterval(() => {
      if (watchStartTimeRef.current) {
        const watchTime = Math.floor((Date.now() - watchStartTimeRef.current) / 1000);
        updateWatchDuration(watchTime);
      }
    }, 15000);
  };

  const stopTracking = (completed = false) => {
    if (watchTimerRef.current) {
      clearInterval(watchTimerRef.current);
      watchTimerRef.current = null;
      
      if (watchStartTimeRef.current) {
        const finalWatchTime = Math.floor((Date.now() - watchStartTimeRef.current) / 1000);
        updateWatchDuration(finalWatchTime, completed || finalWatchTime > 30);
        watchStartTimeRef.current = null;
      }
    }
  };

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stopTracking(true);
    };
  }, []);

  return {
    startTracking,
    stopTracking,
    recordView
  };
}