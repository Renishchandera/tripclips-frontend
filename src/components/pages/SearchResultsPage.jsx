// src/components/pages/SearchResultsPage.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import VideoItem from "../VideoItem";
import { Button } from "../ui/button";
import api from "../utils/axiosInstance";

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

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [activeCategory, setActiveCategory] = useState("All");
  const [videos, setVideos] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchSearchResults = async (reset = false) => {
    if (loading || (page > totalPages && !reset)) return;
    setLoading(true);

    try {
      const res = await api.get("/videos/", {
        params: {
          q: query,
          category: activeCategory === "All" ? "" : activeCategory,
          page: reset ? 1 : page,
          limit: 12,
        },
      });

      setVideos((prev) =>
        reset ? res.data.items : [...prev, ...res.data.items]
      );
      setTotalPages(res.data.totalPages);
      if (reset) setPage(2);
      else setPage((prev) => prev + 1);
      
      setHasSearched(true);
    } catch (err) {
      console.error("Error fetching search results:", err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch when search query or category changes
  useEffect(() => {
    if (query.trim()) {
      fetchSearchResults(true);
    }
  }, [query, activeCategory]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop + 200 >=
        document.documentElement.scrollHeight
      ) {
        fetchSearchResults();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [page, totalPages, loading, query]);

  if (!query.trim()) {
    return (
      <section className="w-full h-full overflow-y-auto px-1 sm:px-4 py-6">
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <h2 className="text-2xl font-bold mb-4 text-foreground">
            Search for Travel Videos
          </h2>
          <p className="text-muted-foreground">
            Enter a search term to find amazing travel videos and destinations
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full h-full overflow-y-auto sm:px-4 py-6">
      {/* Search Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold mb-2 text-foreground">
          Search Results
        </h1>
        <p className="text-muted-foreground">
          {hasSearched && videos.length > 0
            ? `Found ${videos.length} results for "${query}"`
            : `Searching for "${query}"`}
        </p>
      </div>

      {/* Categories Filter */}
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

      {/* Results Grid */}
      {hasSearched && videos.length === 0 && !loading ? (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <h3 className="text-xl font-semibold mb-2 text-foreground">
            No results found
          </h3>
          <p className="text-muted-foreground">
            Try different keywords or browse categories
          </p>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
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
      )}
    </section>
  );
}