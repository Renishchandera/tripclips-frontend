import { useState, useEffect } from 'react';
import VideoItem from "./VideoItem";
import { useUser } from './hooks/useUser'; // Adjust path as needed

export default function UploadedVideos({ userId = null }) {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { getMyUploadedVideos, getUserUploadedVideos } = useUser();
  useEffect(() => {
    loadVideos();
  }, [userId]);

  const loadVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      
      let response;
      if (userId) {
        // Fetch specific user's uploaded videos
        response = await getUserUploadedVideos(userId);
      } else {
        // Fetch current user's uploaded videos
        response = await getMyUploadedVideos();
      }
      
      setVideos(response.items || []);
      console.log('Loaded videos:', response.items || []);
    } catch (err) {
      console.error('Error loading videos:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Sample videos for fallback (optional)
  const sampleVideos = [
    {
      _id: "vid1",
      title: "Exploring Bali Beaches",
      uploadedBy: {
        _id: "user123",
        username: "My Trail",
        avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg"
      },
      thumbnailUrl: "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg",
      viewsCount: 1200,
      duration: "10:30",
      createdAt: new Date().toISOString()
    },
    {
      _id: "vid2",
      title: "Solo Travel in Japan",
      uploadedBy: {
        _id: "user123",
        username: "My Trail",
        avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg"
      },
      thumbnailUrl: "https://i.ytimg.com/vi/E6EgT2x8xHc/hq720.jpg",
      viewsCount: 3000,
      duration: "15:45",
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
        <p>Error loading videos: {error}</p>
        <button 
          onClick={loadVideos}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Try Again
        </button>
      </div>
    );
  }

  const displayVideos = videos.length > 0 ? videos : sampleVideos;
  console.log('Displaying videos:', displayVideos);
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          {userId ? "Uploaded Videos" : "My Uploaded Videos"}
        </h2>
        {videos.length === 0 && !loading && (
          <p className="text-gray-500 mt-2">
            {userId ? "This user hasn't uploaded any videos yet." : "You haven't uploaded any videos yet."}
          </p>
        )}
      </div>
      
      <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {displayVideos.map((video, i) => (
          <VideoItem key={video._id || i} video={video} />
        ))}
      </section>
    </div>
  );
}

// Helper function to format video data for VideoItem component
function formatVideoData(video) {
  // Check if it's already in the YouTube API format
  if (video.items && video.items.snippet) {
    return video;
  }
  
  // Convert from our database format to YouTube API-like format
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