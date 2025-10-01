// src/components/pages/TrailPage.jsx
import { useParams } from "react-router";
import { useTrail } from "../hooks/useTrail";
import TrailHeader from "../TrailHeader";
import TrailNavTabs from "../TrailNavTabs";
import TrailVideosGrid from "../TrailVideosGrid";
import { Loader2 } from "lucide-react";
import { useUser } from "../hooks/useUser";
import { useEffect, useState, useCallback } from "react";

export default function TrailPage() {
  const { trailId } = useParams();
  const { trailData, loading, error, isCurrentUser, subscribe, unsubscribe } = useTrail(trailId);
  const { getUserUploadedVideos } = useUser();
  const [videos, setVideos] = useState([]);
  const [videosLoading, setVideosLoading] = useState(true);

  // Memoize the fetchVideos function to prevent infinite re-renders
  const fetchVideos = useCallback(async () => {
    if (trailData?._id) {
      try {
        setVideosLoading(true);
        const userVideos = await getUserUploadedVideos(trailData._id);
        console.log("Fetched videos for trail:", userVideos);
        setVideos(userVideos || []);
      } catch (err) {
        console.error("Failed to fetch videos:", err);
        setVideos([]);
      } finally {
        setVideosLoading(false);
      }
    } else {
      setVideosLoading(false);
    }
  }, [trailData?._id]);

  // Fetch videos when trailData is available
  useEffect(() => {
    fetchVideos();
  }, [fetchVideos]);

  // Throw error to trigger errorElement
  if (error) {
    throw new Error(`Failed to load trail: ${error}`);
  }

  if (loading) {
    return (
      <main className="w-full min-h-screen bg-background text-foreground pt-16 overflow-y-auto flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading trail...</p>
        </div>
      </main>
    );
  }

  if (!trailData) {
    throw new Error(`Trail not found: ${trailId}`);
  }

  return (
    <main className="w-full min-h-screen bg-background text-foreground pt-16 overflow-y-auto">
      {/* Header */}
      <TrailHeader
        trailData={trailData}
        isCurrentUser={isCurrentUser}
        onSubscribe={subscribe}
        onUnsubscribe={unsubscribe}
      />

      {/* Tabs */}
      <TrailNavTabs tabs={["Videos"]} />

      {/* Content: Videos Grid */}
      {videosLoading ? (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <span className="ml-2 text-muted-foreground">Loading videos...</span>
        </div>
      ) : (
        <TrailVideosGrid videos={videos} />
      )}
    </main>
  );
}