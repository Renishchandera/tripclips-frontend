// src/components/pages/TrailPage.jsx
import { useParams } from "react-router";
import { useTrail } from "../hooks/useTrail";
import TrailHeader from "../TrailHeader";
import TrailNavTabs from "../TrailNavTabs";
import TrailVideosGrid from "../TrailVideosGrid";
import { Loader2 } from "lucide-react";

export default function TrailPage() {
  const { trailId } = useParams(); // trailId can be username or user ID
  const { trailData, loading, error, isCurrentUser, subscribe, unsubscribe } = useTrail(trailId);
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
      <TrailNavTabs tabs={["Videos", "About"]} />

      {/* Content: For now, only Videos */}
      <TrailVideosGrid videos={trailData?.videos || []} />
    </main>
  );
}