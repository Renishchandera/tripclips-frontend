import { DotIcon, MapPin } from "lucide-react";
import { NavLink, Link } from "react-router";

export default function VideoItem({ videoItemData }) {
  const snippet = videoItemData?.items?.snippet;
  const stats = videoItemData?.items?.statistics;

  return (
    <Link to={"/video/" + videoItemData?.items.id}>
      <div className="group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-card border border-border">
        
        {/* Thumbnail */}
        <div className="relative w-full aspect-video overflow-hidden">
          <img
            src={snippet?.thumbnails?.maxres?.url}
            alt={snippet?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Video Info */}
        <div className="p-3 space-y-2">
          {/* Title */}
          <h4 className="text-sm md:text-base font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {snippet?.title}
          </h4>

          {/* Channel Info */}
          <NavLink to={"/trail/" + snippet?.channelId}>
            <div className="flex items-center mt-2 text-sm text-muted-foreground hover:text-primary transition-colors">
              <img
                className="w-8 h-8 border rounded-full mr-2 object-cover"
                src={snippet?.thumbnails?.default?.url}
                alt="channel"
              />
              <span>{videoItemData?.items.channelTitle}</span>
            </div>
          </NavLink>

          {/* Meta Data */}
          <div className="flex flex-wrap gap-x-2 text-xs text-muted-foreground mt-1">
            <div className="flex items-center gap-1">
              <MapPin size={12} />
              <span>{"LocationTag"}</span>
            </div>
            <div className="flex items-center gap-1">
              {stats?.viewCount} views <DotIcon size={12} /> {"timeAgo"} ago
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
