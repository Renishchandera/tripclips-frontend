import { useState, useEffect, useCallback } from "react";
import api from "../components/utils/axiosInstance";
import { Heart } from "lucide-react";

export default function LikeButton({ likedByUser, initialLikesCount, videoId }) {
  const [liked, setLiked] = useState(likedByUser ?? false);
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [animating, setAnimating] = useState(false);

  const handleLike = useCallback(async () => {
    setLiked((prevLiked) => {
      const newLiked = !prevLiked;

      setLikesCount((prev) => (newLiked ? prev + 1 : prev - 1));

      // trigger "pop" animation only on like
      if (newLiked) {
        setAnimating(true);
        setTimeout(() => setAnimating(false), 300); // reset after animation
      }

      // send to server
      try {
        if (newLiked) {
          api.post(`/videos/${videoId}/like`);
        } else {
          api.delete(`/videos/${videoId}/unlike`);
        }
      } catch (e) {
        console.log(e.message);
      }

      return newLiked;
    });
  }, [videoId]);

  return (
    <button
      onClick={handleLike}
      aria-label="Like"
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/50 transition"
    >
      <Heart
        size={20}
        className={`transition-transform duration-300 ${
          liked ? "fill-pink-500 text-pink-500" : "text-primary-500"
        } ${animating ? "scale-125" : "scale-100"}`}
      />
      <span className={`text-sm transition-colors ${liked ? "text-pink-500" : ""}`}>
        {likesCount.toLocaleString?.() ?? likesCount}
      </span>
    </button>
  );
}
