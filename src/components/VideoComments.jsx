import { Input } from "./ui/input";
import Comment from "./Comment";
import { Send } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useRef, useEffect } from "react";
import useComments from "./hooks/useComments";
import { Skeleton } from "./ui/skeleton"; // add shadcn skeleton

export default function VideoComments({ videoId, user }) {
  const { comments, loadComments, postComment, loading, hasMore } = useComments(videoId);
  const [text, setText] = useState("");
  const listRef = useRef(null);

  // auto-load first page
  useEffect(() => {
    loadComments();
  }, []);

  // infinite scroll observer
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const onScroll = () => {
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 50) {
        loadComments();
      }
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, [loadComments]);

  const handlePost = async () => {
    if (!text.trim()) return;
    await postComment(text, user);
    setText("");
  };

  return (
    <section className="bg-card/60 border border-border rounded-xl p-4 space-y-4">
      {/* input */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-muted flex-shrink-0" aria-hidden></div>
        <div className="flex-1">
          <div className="flex gap-2">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your comment..."
              className="flex-1"
            />
            <Button onClick={handlePost} disabled={!text.trim()}>
              <Send size={16} />
              <span className="hidden sm:inline">Post</span>
            </Button>
          </div>
        </div>
      </div>

      {/* comments */}
      <div
        ref={listRef}
        className="space-y-3 max-h-[45vh] overflow-y-auto pr-2"
      >
        {comments?.map((c) => (
          <Comment key={c._id} commentData={c} />
        ))}

        {loading &&
          Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="w-full h-16 rounded-md" />
          ))}
      </div>
    </section>
  );
}
