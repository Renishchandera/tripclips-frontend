// src/components/pages/ExploreContent.jsx
import { useEffect, useState } from "react";
import VideoItem from "../VideoItem";
import { Button } from "../ui/button";
import api from "../utils/axiosInstance";
import { useSearchParams } from "react-router";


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


  
export default function ExploreContent() {

  const [activeCategory, setActiveCategory] = useState("All");
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);


  const [searchParams] = useSearchParams();
  const q = searchParams.get("q");

  const fetchVideos = async (reset = false) => {
    if (loading || (page > totalPages && !reset)) return;
    setLoading(true);

    try {
      const res = await api.get("/videos", {
        params: {
          category: activeCategory,
          page: reset ? 1 : page,
          limit: 12,
          q,
        },
      });

      setVideos((prev) =>
        reset ? res.data.items : [...prev, ...res.data.items]
      );
      setTotalPages(res.data.totalPages);
      if (reset) setPage(2);
      else setPage((prev) => prev + 1);
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch when category changes
  useEffect(() => {
    fetchVideos(true);
  }, [activeCategory]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 200 >=
        document.documentElement.scrollHeight
      ) {
        fetchVideos();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [page, totalPages, loading]);

  return (
    <section className="w-full h-full overflow-y-auto px-4 py-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
        Explore Travel Stories ✈️
      </h1>

      {/* Categories */}
      {/* <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className="rounded-full px-4 py-1 text-sm whitespace-nowrap"
            onClick={() => {
              setActiveCategory(cat);
              setPage(1);
            }}
          >
            {cat}
          </Button>
        ))}
      </div> */}

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {videos.map((item, i) => (
          <VideoItem key={item._id || i} video={item} />
        ))}

        {/* Loading skeleton */}
        {loading &&
          [...Array(6)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-muted-foreground h-52 rounded-lg"
            ></div>
          ))}
      </div>
    </section>
  );
}
