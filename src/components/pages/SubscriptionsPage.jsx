import { useState } from "react";
import SubscriptionTrailCard from "../SubscriptionTrailCard";
import VideoItem from "../VideoItem";
import { Button } from "../ui/button";

export default function SubscriptionsPage({ loaderData }) {
  // dummy subscription trails
  const subscribedTrails = loaderData?.trails || [
    { _id: "trail1", name: "TravelWithAlex", avatar: "https://randomuser.me/api/portraits/men/32.jpg", followers: 12400 },
    { _id: "trail2", name: "Mountain Explorer", avatar: "https://randomuser.me/api/portraits/women/44.jpg", followers: 8750 },
    { _id: "trail3", name: "Foodie Travels", avatar: "https://randomuser.me/api/portraits/men/12.jpg", followers: 10200 },
  ];

  const latestVideos = loaderData?.videos || [
    // fallback sample videos
    {
      items: {
        id: "sample1",
        snippet: {
          title: "Exploring the Streets of Tokyo at Night 🌆",
          channelId: "trail1",
          channelTitle: "TravelWithAlex",
          thumbnails: { maxres: { url: "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg" }, default: { url: "https://randomuser.me/api/portraits/men/32.jpg" } },
        },
        statistics: { viewCount: "20300" },
      },
    },
    {
      items: {
        id: "sample2",
        snippet: {
          title: "Hiking the Alps 🏔️ | Switzerland Travel Vlog",
          channelId: "trail2",
          channelTitle: "Mountain Explorer",
          thumbnails: { maxres: { url: "https://i.ytimg.com/vi/E6EgT2x8xHc/hq720.jpg" }, default: { url: "https://randomuser.me/api/portraits/women/44.jpg" } },
        },
        statistics: { viewCount: "58210" },
      },
    },
  ];

  const categories = ["All", "New", "Popular"];

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVideos = activeCategory === "All" ? latestVideos : latestVideos; // placeholder for more filtering
  return (
    <main className="w-full h-full overflow-y-auto px-4 py-6">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Subscriptions
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Catch up with your favorite Trails and their latest adventures.
        </p>
      </header>

      {/* Subscribed Trails */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold mb-4 text-foreground">
          Your Trails
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          {subscribedTrails.map((trail) => (
            <SubscriptionTrailCard key={trail.id} trail={trail} />
          ))}
        </div>
      </section>

      {/* Categories filter */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className="rounded-full px-4 py-1 text-sm whitespace-nowrap transition-colors"
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      {/* Videos Grid */}
      <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {filteredVideos.map((video, i) => {
          console.log(video);
          return <VideoItem key={i} video={video} />
        })}
      </section>
    </main>
  );
}
