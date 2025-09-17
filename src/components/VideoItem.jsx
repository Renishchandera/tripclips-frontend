import { DotIcon, MapPin } from "lucide-react";
import { Link } from "react-router";
import dayjs from "dayjs"; // for time ago formatting
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

export default function VideoItem({ video }) {
  console.log(video);
  return (
    <Link to={`/video/${video?._id}`}>
      <div className="group rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-card border border-border">
        
        {/* Thumbnail */}
        <div className="relative w-full aspect-video overflow-hidden">
          <img
            src={video?.thumbnailUrl}
            alt={video?.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Video Info */}
        <div className="p-3 space-y-2">
          {/* Title */}
          <h4 className="text-sm md:text-base font-semibold line-clamp-2 group-hover:text-primary transition-colors">
            {video?.title}
          </h4>

          {/* Uploader Info */}
          
          {video?.uploadedBy && (
            <Link to={`/trail/${video.uploadedBy._id}`}>
              <div className="flex items-center mt-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                <img
                  className="w-8 h-8 border rounded-full mr-2 object-cover"
                  src={video?.uploadedBy.avatarUrl || "https://i.pravatar.cc/40"}
                  alt={video?.uploadedBy.username}
                />
                <span>{video?.uploadedBy.username}</span>
              </div>
            </Link>
          )}
          

          {/* Meta Data */}
          <div className="flex flex-wrap gap-x-2 text-xs text-muted-foreground mt-1">
            {video?.location && (
              <div className="flex items-center gap-1">
                <MapPin size={12} />
                <span>{video?.location}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              {/* TODO: replace with real views if you add it */}
              <span>{video?.viewsCount}</span> 
              <DotIcon size={12} /> 
              {dayjs(video?.createdAt).fromNow()}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
