// src/components/SuggestedVideoInfo.jsx
import { NavLink } from "react-router";

export default function SuggestedVideoInfo() {
  // keep this minimal and purely presentational so backend integration is unchanged
  return (
    <NavLink className="flex gap-3 items-start hover:bg-muted/40 p-2 rounded-md transition" to="#">
      <div className="w-32 h-18 flex-shrink-0 overflow-hidden rounded-md bg-black">
        <img
          src="https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg"
          alt="thumbnail"
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium line-clamp-2 truncate">
          This is the Suggested Video Title — concise and clickable.
        </p>
        <div className="text-xs text-muted-foreground mt-1">
          <span>Video channel name</span>
          <span className="mx-2">•</span>
          <span>30k views</span>
          <span className="mx-2">•</span>
          <span>2 days</span>
        </div>
      </div>
    </NavLink>
  );
}
