import { useState, useEffect } from 'react';
import VideoItem from "./VideoItem";
import { useUser } from './hooks/useUser'; // Adjust path as needed
import { Button } from './ui/button';
import { Link } from 'react-router';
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

  const displayVideos = videos.length > 0 ? videos : [];
  console.log('Displaying videos:', displayVideos);
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          {userId ? "Uploaded Videos" : "My Uploaded Videos"}
        </h2>
        {videos.length === 0 && !loading && (
         
          <NoVideosPlaceholder isCurrentUser={!userId} />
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


function NoVideosPlaceholder({ isCurrentUser }) {
  return (
    <div className="text-center py-16 text-muted-foreground">
      <h3 className="text-xl font-semibold mb-2">
        {isCurrentUser ? "You haven't uploaded any videos yet." : "This user hasn't uploaded any videos yet."}
      </h3>
      {isCurrentUser && (
        <Button asChild className="bg-primary text-primary-foreground hover:brightness-105 mt-4">
              <Link to="/upload">Upload New Video</Link>
        </Button>
      )}
    </div>
  );
}