import { useState, useEffect, useCallback } from "react";
import api from "../components/utils/axiosInstance";
import { Heart, ThumbsUp } from "lucide-react";

export default function LikeButton({likedByUser, initialLikesCount, videoId})
{
    const [liked, setLiked] = useState(likedByUser ?? false);
  const [likesCount, setLikesCount] = useState(initialLikesCount);

  const handleLike = useCallback(async () => {
    setLiked(prevLiked => {
      const newLiked = !prevLiked;

      setLikesCount(prev => newLiked ? prev + 1 : prev - 1);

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

    return(
        <button
          onClick={handleLike}
          aria-label="Like"
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/50 transition"
        >
          {!liked ? (
            <Heart size={18} className="text-primary-500"/>
          ) : (
            <Heart size={18} className="fill-pink-500"/>
          )}
          <span className={`text-sm ${liked ? "text-primary-500" : ""}`}>
            {likesCount.toLocaleString?.() ?? likesCount}
          </span>
        </button>

    );
}