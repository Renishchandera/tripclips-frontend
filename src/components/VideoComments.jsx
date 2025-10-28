import { Input } from "./ui/input";
import Comment from "./Comment";
import { Send, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useRef, useEffect } from "react";
import useComments from "./hooks/useComments";
import { Skeleton } from "./ui/skeleton";
import { useAppSelector } from "./hooks/redux";

export default function VideoComments({ videoId, commentsCount}) {
  const { comments, loadComments, postComment, loading, hasMore } = useComments(videoId);
  const [text, setText] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const listRef = useRef(null);
  const {user} = useAppSelector(state => state.auth)
  // Auto-load first page
  useEffect(() => {
    loadComments();
  }, []);

  // Infinite scroll observer
  useEffect(() => {
    const el = listRef.current;
    if (!el || loading || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadComments();
        }
      },
      { threshold: 0.1 }
    );

    const sentinel = document.createElement('div');
    el.appendChild(sentinel);
    observer.observe(sentinel);

    return () => {
      observer.unobserve(sentinel);
      if (el.contains(sentinel)) {
        el.removeChild(sentinel);
      }
    };
  }, [loading, hasMore]);

  const handlePost = async () => {
    if (!text.trim() || isPosting) return;
    
    setIsPosting(true);
    try {
      await postComment(text, user);
      setText("");
      
      // Scroll to top to see new comment
      if (listRef.current) {
        listRef.current.scrollTop = 0;
      }
    } catch (error) {
      toast.error("Failed to post comment");
    } finally {
      setIsPosting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handlePost();
    }
  };

  return (
    <section className="bg-card border border-border rounded-xl p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
          <MessageCircle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Comments</h3>
          <p className="text-sm text-muted-foreground">
            Join the conversation {comments.length > 0 && `• ${commentsCount}`}
          </p>
        </div>
      </div>

      {/* Input Section */}
      {user ? (
        <div className="flex items-start gap-4 p-4 bg-muted/30 rounded-lg border border-border">
          <img
            src={user?.avatarUrl || "https://i.pravatar.cc/40"}
            alt="Your avatar"
            className="w-10 h-10 rounded-full border border-border object-cover flex-shrink-0"
          />
          <div className="flex-1 space-y-3">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Share your thoughts..."
              className="flex-1 bg-background"
              disabled={isPosting}
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Sparkles size={12} />
                Keep our community positive ✨
              </span>
              <Button 
                onClick={handlePost} 
                disabled={!text.trim() || isPosting}
                size="sm"
                className="flex items-center gap-2"
              >
                {isPosting ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send size={16} />
                )}
                <span>Post</span>
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 text-center bg-muted/30 rounded-lg border border-dashed border-border">
          <p className="text-muted-foreground">
            Please sign in to join the conversation
          </p>
        </div>
      )}

      {/* Comments List */}
      <div
        ref={listRef}
        className="space-y-4 max-h-[50vh] overflow-y-auto pr-2 scrollbar-thin"
      >
        {comments.length === 0 && !loading ? (
          <div className="text-center py-8 text-muted-foreground">
            <MessageCircle size={48} className="mx-auto mb-3 opacity-50" />
            <p className="font-medium">No comments yet</p>
            <p className="text-sm">Be the first to share your thoughts!</p>
          </div>
        ) : (
          <>
            {comments.map((comment) => (
              <Comment 
                key={comment._id} 
                commentData={comment} 
                currentUser={user}
                onLike={(commentId, like) => console.log('Like:', commentId, like)}
                onDelete={(commentId) => console.log('Delete:', commentId)}
                onPin={(commentId, pin) => console.log('Pin:', commentId, pin)}
              />
            ))}
            
            {/* Loading Skeletons */}
            {loading && (
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex gap-3 p-4">
                    <Skeleton className="w-8 h-8 rounded-full" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-full" />
                      <Skeleton className="h-3 w-3/4" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {/* End of comments message */}
            {!hasMore && commentsCount > 0 && (
              <div className="text-center py-4 text-muted-foreground text-sm">
                You've reached the end of comments
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}