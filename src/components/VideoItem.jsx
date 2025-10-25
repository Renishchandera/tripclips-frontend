// src/components/VideoItem.jsx
import { useState } from 'react';
import { DotIcon, MapPin, MoreVertical, Eye, Clock, Bookmark } from "lucide-react";
import { Link } from "react-router";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import SaveButton from "./SaveButton";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";

dayjs.extend(relativeTime);

export default function VideoItem({ video }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatViews = (views) => {
    if (!views) return '0 views';
    if (views >= 1000000) {
      return (views / 1000000).toFixed(1) + 'M views';
    } else if (views >= 1000) {
      return (views / 1000).toFixed(1) + 'K views';
    }
    return views.toLocaleString() + ' views';
  };

  const formatDuration = (seconds) => {
    if (!seconds) return '';
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="group w-full p-1 rounded-xl hover:bg-muted/50 transition-colors duration-200">
      {/* Thumbnail Container */}
      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-muted mb-3">
        <Link to={`/video/${video?._id}`} className="block w-full h-full">
          <div className="relative w-full h-full">
            <img
              src={video?.thumbnailUrl}
              alt={video?.title}
              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            
            {/* Loading Skeleton */}
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted-foreground/20 animate-pulse rounded-xl" />
            )}

            {/* Video Duration */}
            {video?.duration && (
              <div className="absolute bottom-2 right-2 bg-black/90 text-white text-xs px-1.5 py-1 rounded-md font-medium">
                {formatDuration(video.duration)}
              </div>
            )}
          </div>
        </Link>
      </div>

      {/* Video Info */}
      <div className="flex gap-3">
        {/* Channel Avatar */}
        {video?.uploadedBy && (
          <Link 
            to={`/trail/${video.uploadedBy.username}`}
            className="flex-shrink-0"
          >
            <img
              className="w-9 h-9 rounded-full object-cover border"
              src={video.uploadedBy.avatarUrl || "https://i.pravatar.cc/40"}
              alt={video.uploadedBy.username}
            />
          </Link>
        )}

        {/* Content */}
        <div className="flex-grow min-w-0 space-y-1">
          {/* Title */}
          <Link to={`/video/${video?._id}`}>
            <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors text-[15px] leading-tight">
              {video?.title}
            </h3>
          </Link>

          {/* Channel Name */}
          {video?.uploadedBy && (
            <Link to={`/trail/${video.uploadedBy._id}`}>
              <p className="text-sm text-muted-foreground hover:text-foreground transition-colors line-clamp-1">
                {video.uploadedBy.username}
              </p>
            </Link>
          )}

          {/* Metadata - Responsive layout */}
          <div className="text-xs text-muted-foreground lg:text-sm">
            {/* Base metadata - always visible */}
            <div className="flex items-center flex-wrap gap-x-1.5">
              <span className="whitespace-nowrap">{formatViews(video?.viewsCount)}</span>
              <DotIcon size={10} className="flex-shrink-0" />
              <span className="whitespace-nowrap">{dayjs(video?.createdAt).fromNow()}</span>
            </div>

            {/* Location - shows on larger screens or when there's space */}
            {video?.location && (
              <div className="flex items-center gap-1.5 mt-0.5 sm:hidden lg:flex">
                <MapPin size={12} className="flex-shrink-0" />
                <span className="text-xs line-clamp-1">{video.location}</span>
              </div>
            )}
          </div>

          {/* Location for mobile - separate line */}
          {video?.location && (
            <div className="flex items-center gap-1.5 sm:flex lg:hidden">
              <MapPin size={12} className="flex-shrink-0" />
              <span className="text-xs text-muted-foreground line-clamp-1">{video.location}</span>
            </div>
          )}
        </div>

        {/* Three Dot Menu */}
        <div className="flex-shrink-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-all duration-200"
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem asChild>
                <div className="flex items-center justify-between w-full cursor-pointer">
                  <SaveButton
                    entityType="Video"
                    entityId={video?._id}
                    variant="ghost"
                    size="sm"
                    showLabel={true}
                  />
                </div>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              
              <DropdownMenuItem>
                <Eye className="h-4 w-4 mr-2" />
                Not Interested
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                Report video
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}