// src/components/VideoComments.jsx
import { Input } from "./ui/input";
import Comment from "./Comment";
import { Send } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

export default function VideoComments() {
  // placeholder comments - keep the same structure so backend wiring is unchanged later
  const [comments] = useState([
    { trailId: "RenishChandera", comment: "This is the comment text of the video.", id: "xyz" },
    { trailId: "RenishChandera", comment: "This is the Long comment text of the video. It goes on and on.", id: "abc" },
    { trailId: "RenishChandera", comment: "This is another comment.", id: "add" },
    { trailId: "RenishChandera", comment: "Nice!", id: "xdd" },
  ]);

  return (
    <section className="bg-card/60 dark:bg-card/70 border border-border rounded-xl p-4 space-y-4">
      <div className="flex items-start gap-3">
        {/* user avatar placeholder */}
        <div className="w-10 h-10 rounded-full bg-muted flex-shrink-0" aria-hidden></div>

        {/* input + post */}
        <div className="flex-1">
          <label htmlFor="comment-box" className="sr-only">Add a comment</label>
          <div className="flex gap-2">
            <Input id="comment-box" placeholder="Write your comment..." className="flex-1" />
            <Button aria-label="Post comment" className="flex items-center gap-2">
              <Send size={16} />
              <span className="hidden sm:inline">Post</span>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">Be kind — Engage with the community ✨</p>
        </div>
      </div>

      {/* comments list */}
      <div className="space-y-3 max-h-[45vh] overflow-y-auto pr-2">
        {comments.map((c) => (
          <Comment key={c.id} commentData={c} />
        ))}
      </div>
    </section>
  );
}
