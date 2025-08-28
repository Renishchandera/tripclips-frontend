import { NavLink } from "react-router";

export default function Comment({ commentData }) {
  return (
    <div className="w-full bg-background hover:bg-muted-foreground/30 transition-colors m-2 p-3 rounded-md shadow-sm">
      {/* User Row */}
      <NavLink
        to={"/trail/" + commentData.trailId}
        className="flex items-center gap-2 group"
      >
        {/* Avatar */}
        <img
          className="h-8 w-8 rounded-full border border-border object-cover"
          src={
            commentData.userAvatarUrl ||
            "https://i.pravatar.cc/40?img=5" // fallback avatar
          }
          alt={commentData.trailId}
        />
        {/* Username & Metadata */}
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-primary group-hover:underline">
            {commentData.trailId}
          </span>
          <span className="text-xs text-muted-foreground">
            {commentData.timeAgo || "2 days ago"}
          </span>
        </div>
      </NavLink>

      {/* Comment Body */}
      <div className="mt-2 pl-10">
        <p className="text-sm leading-relaxed text-foreground">
          {commentData.comment}
        </p>
      </div>
    </div>
  );
}
