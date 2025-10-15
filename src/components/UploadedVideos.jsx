// src/components/VideosGrid.jsx
import VideoItem from "./VideoItem";
import { Video, Upload, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router";

// No Videos Placeholder Component
function NoVideosPlaceholder({ isCurrentUser = false, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
        <Video className="h-12 w-12 text-muted-foreground" />
      </div>
      
      <h3 className="text-2xl font-bold text-foreground mb-3">
        No Videos Yet
      </h3>
      
      <p className="text-muted-foreground max-w-md mb-6">
        {isCurrentUser 
          ? "Start your journey by uploading your first travel video and share your adventures with the world!"
          : "This creator hasn't uploaded any videos yet. Check back later for amazing travel content!"
        }
      </p>

      <div className="flex gap-3">
        {isCurrentUser && (
          <Button asChild className="flex items-center gap-2">
            <Link to="/upload">
              <Upload className="h-4 w-4" />
              Upload Your First Video
            </Link>
          </Button>
        )}
        {onRetry && (
          <Button variant="outline" onClick={onRetry} className="flex items-center gap-2">
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
}

// Loading Skeleton Component
function VideoGridSkeleton({ count = 8 }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4 md:px-8">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="aspect-video bg-muted rounded-lg mb-3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-3 bg-muted rounded w-1/2"></div>
            <div className="h-3 bg-muted rounded w-1/4"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Error State Component
function VideosErrorState({ error, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
        <Video className="h-12 w-12 text-destructive" />
      </div>
      
      <h3 className="text-2xl font-bold text-foreground mb-3">
        Failed to Load Videos
      </h3>
      
      <p className="text-muted-foreground max-w-md mb-6">
        {error || "Something went wrong while loading the videos."}
      </p>

      {onRetry && (
        <Button variant="outline" onClick={onRetry} className="flex items-center gap-2">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      )}
    </div>
  );
}

export default function UploadedVideos({ 
  videos = [],
  loading = false,
  error = null,
  isCurrentUser = false,
  title = "Videos",
  showHeader = true,
  showUploadButton = true,
  onRetry,
  skeletonCount = 8
}) {
  console.log("VideosGrid received:", { videos, loading, error, isCurrentUser });

  // Show loading skeleton
  if (loading) {
    return <VideoGridSkeleton count={skeletonCount} />;
  }

  // Show error state
  if (error) {
    return <VideosErrorState error={error} onRetry={onRetry} />;
  }

  // Handle empty videos array
  if (!videos || videos.length === 0) {
    return <NoVideosPlaceholder isCurrentUser={isCurrentUser} onRetry={onRetry} />;
  }

  // Process videos to ensure consistent structure
  const processedVideos = videos.map((video, index) => {
    // If video is already in the expected format, return as is
    if (video._id || video.id) {
      return video;
    }
    
    // Fallback for demo data or inconsistent structures
    return {
      _id: video.id || `fallback-${index}`,
      title: video.snippet?.title || video.title || `Travel Video ${index + 1}`,
      description: video.snippet?.description || video.description || "",
      thumbnail: video.snippet?.thumbnails?.maxres?.url || 
                video.snippet?.thumbnails?.default?.url || 
                video.thumbnail ||
                "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg",
      channelId: video.snippet?.channelId || video.channelId || "unknown",
      channelTitle: video.snippet?.channelTitle || video.channelTitle || "Travel Creator",
      viewCount: video.statistics?.viewCount || video.viewCount || Math.floor(Math.random() * 50000),
      duration: video.duration || "10:30",
      publishedAt: video.snippet?.publishedAt || video.createdAt || new Date().toISOString(),
      // Add any other necessary fields
      ...video
    };
  });

  return (
    <div className="space-y-6">
      {/* Videos Count Header */}
      {showHeader && (
        <div className="px-4 md:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="h-5 w-5 text-muted-foreground" />
              <span className="text-lg font-semibold text-foreground">
                {title} ({processedVideos.length})
              </span>
            </div>
            
            {showUploadButton && isCurrentUser && processedVideos.length > 0 && (
              <Button asChild variant="outline" size="sm">
                <Link to="/upload" className="flex items-center gap-2">
                  <Upload className="h-4 w-4" />
                  Upload New Video
                </Link>
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Videos Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4 md:px-8">
        {processedVideos.map((video) => (
          <VideoItem 
            key={video._id || video.id} 
            video={video} 
          />
        ))}
      </div>

      {/* Load More Section (if needed) */}
      {processedVideos.length >= 12 && (
        <div className="flex justify-center px-4 md:px-8 pt-4">
          <Button variant="outline" className="min-w-32">
            Load More
          </Button>
        </div>
      )}
    </div>
  );
}