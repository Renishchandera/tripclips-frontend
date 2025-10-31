// src/components/pages/ExploreContent.jsx
import { useEffect, useState, useRef } from "react";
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
  const [hasMore, setHasMore] = useState(true);
  
  const loadMoreRef = useRef(null);
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q");

  const fetchVideos = async (reset = false) => {
    if (loading || (page > totalPages && !reset)) return;
    setLoading(true);

    try {
      const res = await api.get("/videos", {
        params: {
          category: activeCategory === "All" ? "" : activeCategory,
          page: reset ? 1 : page,
          limit: 12,
          q,
        },
      });

      setVideos((prev) =>
        reset ? res.data.items : [...prev, ...res.data.items]
      );
      setTotalPages(res.data.totalPages);
      setHasMore(res.data.totalPages > (reset ? 1 : page));
      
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
    setVideos([]);
    setPage(1);
    setHasMore(true);
    fetchVideos(true);
  }, [activeCategory, q]); // Added q as dependency

  // Infinite scroll with Intersection Observer
  useEffect(() => {
    if (loading || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchVideos();
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '50px' // Load when 50px away from viewport
      }
    );

    const currentRef = loadMoreRef.current;
    
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [loading, hasMore, activeCategory, q]); // Reset when filters change

  // Scroll to top when category changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  return (
    <section className="w-full h-full overflow-y-auto py-6">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 text-foreground">
        Explore Travel Stories ✈️
      </h1>

      {/* Categories - Now Enabled */}
      {/* <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
        {categories.map((cat) => (
          <Button
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className="rounded-full px-4 py-1 text-sm whitespace-nowrap flex-shrink-0"
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div> */}

      {/* Videos Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4">
        {videos.map((item, i) => (
          <VideoItem key={item._id || i} video={item} />
        ))}

        {/* Loading skeleton */}
        {loading &&
          [...Array(4)].map((_, i) => (
            <div
              key={`skeleton-${i}`}
              className="animate-pulse bg-muted rounded-lg h-64"
            >
              <div className="h-40 bg-muted-foreground/20 rounded-t-lg"></div>
              <div className="p-3 space-y-2">
                <div className="h-4 bg-muted-foreground/20 rounded w-3/4"></div>
                <div className="h-3 bg-muted-foreground/20 rounded w-1/2"></div>
              </div>
            </div>
          ))}
      </div>

      {/* Load More Trigger for Infinite Scroll */}
      {hasMore && !loading && videos.length > 0 && (
        <div ref={loadMoreRef} className="h-10 mt-8 flex items-center justify-center">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
            <span>Loading more videos...</span>
          </div>
        </div>
      )}

      {/* End of Results */}
      {!hasMore && videos.length > 0 && (
        <div className="text-center mt-12 py-8 border-t">
          <p className="text-muted-foreground text-sm">
            You've watched all available videos! 🎬
          </p>
          <p className="text-muted-foreground text-xs mt-1">
            Check back later for more amazing travel stories
          </p>
        </div>
      )}

      {/* Empty State */}
      {!loading && videos.length === 0 && (
        <div className="text-center py-20">
          <div className="w-24 h-24 mx-auto mb-6 bg-muted/50 rounded-3xl flex items-center justify-center">
            <span className="text-3xl">🎥</span>
          </div>
          <h3 className="text-2xl font-semibold text-foreground mb-3">
            {q ? 'No videos found' : `No ${activeCategory.toLowerCase()} videos yet`}
          </h3>
          <p className="text-muted-foreground text-base max-w-md mx-auto mb-8 leading-relaxed">
            {q 
              ? `We couldn't find any videos matching "${q}". Try different keywords.`
              : `There are no ${activeCategory.toLowerCase()} videos available at the moment. Check back later or explore other categories.`
            }
          </p>
          {q && (
            <Button 
              onClick={() => window.location.search = ''}
              className="flex items-center gap-2 mx-auto"
            >
              Clear Search
            </Button>
          )}
        </div>
      )}
    </section>
  );
}