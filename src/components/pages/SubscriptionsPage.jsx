import { useState, useEffect } from "react";
import SubscriptionTrailCard from "../SubscriptionTrailCard";
import VideoItem from "../VideoItem";
import { Button } from "../ui/button";
import { useSubscriptions } from "../hooks/useSubscriptions";
import { Loader2, RefreshCw, AlertCircle } from "lucide-react";

export default function SubscriptionsPage() {
  const categories = ["All", "New", "Popular"];
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Use the custom hook to manage subscriptions data
  const { 
    subscribedTrails, 
    latestVideos, 
    loading, 
    error, 
    refreshData 
  } = useSubscriptions();
  console.log(subscribedTrails);
  // Filter videos based on category
  const filteredVideos = filterVideosByCategory(latestVideos, activeCategory);

  function filterVideosByCategory(videos, category) {
    if (category === "All") return videos;
    
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    return videos.filter(video => {
      if (category === "New") {
        return new Date(video.createdAt) > oneWeekAgo;
      }
      if (category === "Popular") {
        return video.viewsCount > 10000; // Adjust threshold as needed
      }
      return true;
    });
  }

  if (loading) {
    return (
      <main className="w-full h-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading your subscriptions...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full h-full overflow-y-auto px-1 sm:px-4 py-6">
      {/* Header */}
      <header className="mb-1">
        <div className="flex justify-between items-center">
          {/* <div>
            <h1 className="text-xl md:text-3xl font-bold text-foreground">
              Subscriptions
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              {subscribedTrails.length > 0 
                ? `Catch up with ${subscribedTrails.length} trails you follow`
                : "You're not following any trails yet"
              }
            </p>
          </div> */}
          
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </Button>
        </div>
      </header>

      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-6 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-destructive" />
          <div>
            <p className="text-destructive text-sm font-medium">
              Couldn't load latest data
            </p>
            <p className="text-destructive/70 text-xs">
              Showing sample data for demonstration
            </p>
          </div>
        </div>
      )}

      {/* Subscribed Trails - Only show if user has subscriptions */}
      {subscribedTrails.length > 0 && (
        <section className="mb-2">
          <h2 className="text-lg font-semibold mb-2 text-foreground">
            Your Subscriptions ({subscribedTrails.length})
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
            {subscribedTrails.map((trail) => (
            trail &&
              <SubscriptionTrailCard 
                key={trail?._id || trail?.createdAt} 
                trail={trail} 
                onSubscriptionChange={refreshData}
              />
              
            ))}
          </div>
        </section>
      )}
      <h3 className="text-foreground mb-2 text-sm sm:text-lg font-semibold">Videos</h3>
      {/* Categories filter */}
      <div className="flex gap-2 mb-2 overflow-x-auto pb-2 no-scrollbar">
        
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className="rounded-full px-4 py-1 text-sm whitespace-nowrap transition-colors"
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
            {/* {cat === "New" && filteredVideos.length > 0 && (
              <span className="ml-1 text-xs">({filteredVideos.length})</span>
            )} */}
          </Button>
        ))}
      </div>

      {/* Videos Grid */}
      {filteredVideos.length > 0 ? (
        <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredVideos.map((video) => (
            <VideoItem key={video._id} video={video} />
          ))}
        </section>
      ) : (
        <div className="text-center py-12">
          <div className="text-muted-foreground">
            {latestVideos.length === 0 ? (
              <>
                <p className="text-lg font-medium mb-2">No videos from your subscriptions</p>
                <p className="text-sm">Videos from trails you follow will appear here</p>
              </>
            ) : (
              <>
                <p className="text-lg font-medium mb-2">No videos match your filter</p>
                <p className="text-sm">Try selecting a different category</p>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}