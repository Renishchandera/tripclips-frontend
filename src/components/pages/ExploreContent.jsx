import { useLoaderData, useNavigation } from "react-router";
import { useState } from "react";
import VideoItem from "../VideoItem";
import { Button } from "../ui/button";

export default function ExploreContent() {
  const data = useLoaderData();
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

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

  const filteredData =
    activeCategory === "All"
      ? data?.data
      : data?.data?.filter((item) =>
          item?.items?.snippet?.tags?.includes(activeCategory)
        );

  const sampleItems = [
    {
      items: {
        id: "sample1",
        snippet: {
          title: "Exploring the Streets of Tokyo 🌆",
          channelId: "trail123",
          channelTitle: "TravelWithAlex",
          thumbnails: {
            maxres: { url: "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg" },
            default: { url: "https://randomuser.me/api/portraits/men/32.jpg" },
          },
        },
        statistics: { viewCount: "20300" },
      },
    },
    {
      items: {
        id: "sample2",
        snippet: {
          title: "Hiking the Alps 🏔️",
          channelId: "trail456",
          channelTitle: "Mountain Explorer",
          thumbnails: {
            maxres: { url: "https://i.ytimg.com/vi/E6EgT2x8xHc/hq720.jpg" },
            default: { url: "https://randomuser.me/api/portraits/women/44.jpg" },
          },
        },
        statistics: { viewCount: "58210" },
      },
    },
  ];

  return (
    <section className="w-full h-full overflow-y-auto px-4 py-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
        Explore Travel Stories ✈️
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
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-muted-foreground h-52 rounded-lg"
            ></div>
          ))}
        </div>
      )}

      {/* Grid of videos */}
      {!isLoading && (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {sampleItems.map((item, i) => (
            <VideoItem key={`sample-${i}`} videoItemData={item} />
          ))}
          {filteredData?.slice(0, 10).map((item, i) => (
            <VideoItem key={i} videoItemData={item} />
          ))}
        </div>
      )}
    </section>
  );
}
