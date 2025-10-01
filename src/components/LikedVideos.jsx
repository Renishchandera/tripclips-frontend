import { useState, useEffect } from 'react';
import VideoItem from "./VideoItem";
// import { useLikes } from './hooks/useLikes'; // You'll need to create this hook

export default function LikedVideos({ userId = null }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // You'll need to create a useLikes hook or extend your userService
  // For now, using a placeholder - create this service based on your like routes

  useEffect(() => {
    loadLikedVideos();
  }, [userId]);

  const loadLikedVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // This would come from your likeService
      // const response = await likeService.getUserLikedVideos(userId);
      // setVideos(response.items || []);
      
      // Temporary: using sample data until you implement the service
      setVideos([]);
    } catch (err) {
      console.error('Error loading liked videos:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Sample liked videos for fallback
  const sampleLiked = [
    {
      _id: "like1",
      title: "Food Adventures in Thailand",
      uploadedBy: {
        _id: "trail456",
        username: "Foodie Trail",
        avatarUrl: "https://randomuser.me/api/portraits/men/65.jpg"
      },
      thumbnailUrl: "https://i.ytimg.com/vi/abc123/hq720.jpg",
      viewsCount: 5000,
      duration: "8:20",
      createdAt: new Date().toISOString()
    },
  ];

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-500">
        <p>Error loading liked videos: {error}</p>
        <button 
          onClick={loadLikedVideos}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Try Again
        </button>
      </div>
    );
  }

  const displayVideos = videos.length > 0 ? videos : sampleLiked;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          {userId ? "Liked Videos" : "My Liked Videos"}
        </h2>
        {videos.length === 0 && !loading && (
          <p className="text-gray-500 mt-2">
            {userId ? "This user hasn't liked any videos yet." : "You haven't liked any videos yet."}
          </p>
        )}
      </div>
      
      <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {displayVideos.map((video, i) => (
          <VideoItem key={video._id || i} videoItemData={formatVideoData(video)} />
        ))}
      </section>
    </div>
  );
}

// Reuse the same format function
function formatVideoData(video) {
  if (video.items && video.items.snippet) {
    return video;
  }
  
  return {
    items: {
      id: video._id,
      snippet: {
        title: video.title,
        channelId: video.uploadedBy?._id,
        channelTitle: video.uploadedBy?.username,
        thumbnails: {
          maxres: { url: video.thumbnailUrl },
          default: { url: video.uploadedBy?.avatarUrl },
        },
        publishedAt: video.createdAt
      },
      statistics: { 
        viewCount: video.viewsCount 
      },
      contentDetails: {
        duration: video.duration
      }
    }
  };
}