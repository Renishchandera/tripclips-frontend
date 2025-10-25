// src/components/pages/TrailPage.jsx
import { useParams } from "react-router";
import { useTrail } from "../hooks/useTrail";
import TrailHeader from "../TrailHeader";
import TrailNavTabs from "../TrailNavTabs";
import VideosGrid from "../UploadedVideos";
import { Loader2 } from "lucide-react";
import { useUser } from "../hooks/useUser";
import { useEffect, useState, useCallback } from "react";

export default function TrailPage() {
  const { trailId } = useParams();
  
  const { trailData, loading, error, isCurrentUser } = useTrail(trailId);
  const { userVideos, videosLoading, getUserUploadedVideos } = useUser();

  // Memoize the fetchVideos function to prevent infinite re-renders
  const fetchVideos = useCallback(async () => {
    if (trailData?._id) {
      await getUserUploadedVideos(trailData._id);
    }
  }, [trailData?._id, getUserUploadedVideos]);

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
      />

      {/* Tabs */}
      <TrailNavTabs tabs={["Videos"]} />

      {/* Content: Videos Grid */}
      <VideosGrid 
        videos={userVideos}
        loading={videosLoading}
        isCurrentUser={isCurrentUser}
        title={`${trailData.username}'s Videos`}
        onRetry={fetchVideos}
      />
    </main>
  );
}