import { useState, useEffect } from "react";
import VideoItem from "../VideoItem";
import { Button } from "../ui/button";

export default function SavedVideosPage() {
  const [savedVideos, setSavedVideos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const categories = [
    "All",
    "Solo Travel",
    "Adventure",
    "Food",
    "Beaches",
    "Mountains",
    "City Life",
    "Culture",
    "Hidden Gems",
    "Luxury",
    "Budget",
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    // Simulate fetching saved videos
    setTimeout(() => {
      const fetchedVideos = [
        {
          id: 123456789,
          title: "Exploring Hidden Cafes in Paris",
          description: "Description",
          tags: ["Solo", "Cafe", "Paris"],
          categories: ["Solo Travel", "Backpacking", "Cinematic Journey"],
          thumbnailUrl: "https://randomuser.me/api/portraits/men/12.jpg",
          viewsCount: 5045658,
          uploadedBy: { id: 1232345, avatarUrl: "https://randomuser.me/api/portraits/men/12.jpg"}
        },
         {
          id: 123456784534,
          title: "Exploring Hidden Cafes in Paris",
          description: "Description",
          tags: ["Solo", "Cafe", "Paris"],
          categories: ["Solo Travel", "Backpacking", "Cinematic Journey"],
          thumbnailUrl: "https://randomuser.me/api/portraits/men/12.jpg",
          viewsCount: 5045658,
          uploadedBy: { id: 1232345, avatarUrl: "https://randomuser.me/api/portraits/men/12.jpg"}
        },
         {
          id: 123456783,
          title: "Exploring Hidden Cafes in Paris",
          description: "Description",
          tags: ["Solo", "Cafe", "Paris"],
          categories: ["Solo Travel", "Backpacking", "Cinematic Journey"],
          thumbnailUrl: "https://randomuser.me/api/portraits/men/12.jpg",
          viewsCount: 5045658,
          uploadedBy: { id: 1232345, avatarUrl: "https://randomuser.me/api/portraits/men/12.jpg"}
        },
      ];
      setSavedVideos(fetchedVideos);
      setIsLoading(false);
    }, 800);
  }, []);

  // Filter by category if tags exist (placeholder)
  const filteredVideos =
    activeCategory === "All"
      ? savedVideos
      : savedVideos
        console.log(filteredVideos);
  return (
    <section className="w-full h-full overflow-y-auto px-4 py-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
        Saved Videos 💾
      </h1>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className="rounded-full px-4 py-1 text-sm whitespace-nowrap"
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Loading Skeleton */}
      {isLoading && (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-muted-foreground h-52 rounded-lg"
            ></div>
          ))}
        </div>
      )}

      {/* Grid of saved videos */}
      {!isLoading && filteredVideos.length === 0 && (
        <p className="text-center text-muted-foreground mt-8">
          No saved videos yet. Start exploring and save your favorites!
        </p>
      )}

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {!isLoading &&
          filteredVideos.map((video) => {
            console.log("Inside map");
            console.log(video)
          return <VideoItem key={video.id} video={video} />
          // return <h1>Saved Video Item</h1>
          })}
      </div>
    </section>
  );
}
