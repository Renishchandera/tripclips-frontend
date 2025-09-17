import { useState, useEffect } from "react";
import api from '../utils/axiosInstance';

export default function useComments(videoId) {
  const [comments, setComments] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadComments = async () => {
    if (loading || !hasMore) return;
    setLoading(true);

    const { data } = await api.get(`/comments/${videoId}`, {
      params: { cursor, limit: 10 },
    });
    console.log(data);
    setComments((prev) => [...prev, ...data.items]);
    setCursor(data.nextCursor);
    setHasMore(!!data.nextCursor);
    setLoading(false);
  };

  const postComment = async (text, user) => {
    const optimistic = {
      _id: "temp-" + Date.now(),
      commentText: text,
      postedBy: user,
      createdAt: new Date(),
    };
    setComments((prev) => [optimistic, ...prev]);

    try {
      const { data } = await api.post("/comments", {
        commentText: text,
        videoId,
      });
      // replace optimistic with real
      setComments((prev) =>
        prev.map((c) => (c._id === optimistic._id ? data : c))
      );
    } catch (e) {
      // rollback
      setComments((prev) => prev.filter((c) => c._id !== optimistic._id));
      throw e;
    }
  };

  return { comments, loadComments, postComment, loading, hasMore };
}
