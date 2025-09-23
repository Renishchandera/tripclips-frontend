// hooks/useSubscriptions.js
import { useState, useEffect } from 'react';
import { subscriptionService } from '../services/subscriptionService';

export function useSubscriptions() {
  const [subscribedTrails, setSubscribedTrails] = useState([]);
  const [latestVideos, setLatestVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch both subscriptions and videos in parallel
        const [trailsResponse, videosResponse] = await Promise.all([
          subscriptionService.getSubscribedTrails(),
          subscriptionService.getSubscribedVideos()
        ]);

        // Fix: Extract channels from subscriptions
        const channels = trailsResponse.subscriptions?.map(sub => sub.channel) || [];
        setSubscribedTrails(channels);
        
        setLatestVideos(videosResponse.videos || []);
      } catch (err) {
        console.error('Error fetching subscriptions data:', err);
        setError(err.message);
        // Keep sample data as fallback
        setSubscribedTrails(getSampleTrails());
        setLatestVideos(getSampleVideos());
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const refreshData = async () => {
    try {
      const [trailsResponse, videosResponse] = await Promise.all([
        subscriptionService.getSubscribedTrails(),
        subscriptionService.getSubscribedVideos()
      ]);
      
      const channels = trailsResponse.subscriptions?.map(sub => sub.channel) || [];
      setSubscribedTrails(channels);
      setLatestVideos(videosResponse.videos || []);
    } catch (err) {
      console.error('Error refreshing data:', err);
    }
  };

  return {
    subscribedTrails,
    latestVideos,
    loading,
    error,
    refreshData
  };
}

// Sample data fallback - fix structure to match what SubscriptionTrailCard expects
function getSampleTrails() {
  return [
    { 
      _id: "user1",
      username: "TravelWithAlex", 
      avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg", 
      subscribersCount: 12400 
    },
    { 
      _id: "user2",
      username: "Mountain Explorer", 
      avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg", 
      subscribersCount: 8750 
    },
  ];
}

function getSampleVideos() {
  return [
    {
      _id: "video1",
      title: "Exploring the Streets of Tokyo at Night 🌆",
      uploadedBy: {
        _id: "user1",
        username: "TravelWithAlex",
        avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      thumbnailUrl: "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg",
      viewsCount: 20300,
      duration: 854,
      createdAt: new Date().toISOString()
    },
    {
      _id: "video2",
      title: "Hiking the Alps 🏔️ | Switzerland Travel Vlog",
      uploadedBy: {
        _id: "user2",
        username: "Mountain Explorer",
        avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg"
      },
      thumbnailUrl: "https://i.ytimg.com/vi/E6EgT2x8xHc/hq720.jpg",
      viewsCount: 58210,
      duration: 1245,
      createdAt: new Date().toISOString()
    },
  ];
}