// src/components/VideoInfo.jsx
import {
  MapPin,
  Dot,
  ThumbsUp,
  Share2 as ShareIcon,
  Plus,
  Heart,
} from "lucide-react";
import { NavLink } from "react-router";
import { Button } from "./ui/button";
import VideoDescription from "./VideoDescription";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import SubscribeButton from "./SubscribeButton";
import LikeButton from "./LikeButton";

dayjs.extend(relativeTime);

const videoInfo =
{
  title:
    "Example Title of the video | Example Title of the video | Example Title of the video.",
  location: "Nadiad",
  likesCount: 5000,
  viewsCount: 500000,
  timeAgo: "3 days ago",
  category: "Solo Travel",
  channelTitle: "Renish Chandera",
  trailId: "abc",
  // if your import(...) returns a module, it will still work
  channelImageUrl: import("../assets/images/TestThumbnails/tbnl1.jpg"),
};


export default function VideoInfo({ video, ...props }) {
  // keep existing static fallback so logic remains the same as your original
  

  return (
    <section
      className="bg-card/60 dark:bg-card/70 border border-border rounded-xl p-5 space-y-4"
      {...props}
    >
      {/* Title */}
      <h2 className="text-xl md:text-2xl font-extrabold leading-tight">
        {video.title}
      </h2>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin size={14} />
          <span>{video.location}</span>
        </div>

        <Dot size={10} className="opacity-60" />

        <div className="flex items-center gap-2">
          <span className="font-medium">
            {video?.viewsCount} views
          </span>
          <Dot size={8} className="opacity-60" />
          <span>{dayjs(video?.createdAt).fromNow()}</span>
        </div>

        <div className="ml-2">
          {
            video?.categories?.map((category) => {
              return (
                <span className="inline-flex items-center text-xs px-2 py-1 mr-1 rounded-full bg-muted text-muted-foreground">
                  {category}
                </span>
              );
            })
          }

        </div>
      </div>

      <hr className="border-border" />

      {/* Actions (like, share, save) */}
      <div className="flex items-center justify-start gap-4">
        <LikeButton likedByUser={video?.likedByUser} initialLikesCount={video?.likesCount} videoId={video?._id}/>

        <button
          aria-label="Share"
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/50 transition"
        >
          <ShareIcon size={18} />
          <span className="text-sm">Share</span>
        </button>

        <button
          aria-label="Save"
          className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/50 transition"
        >
          <Plus size={18} />
          <span className="text-sm">Save</span>
        </button>
      </div>

      <hr className="border-border" />

      {/* Channel row + subscribe CTA */}
      <div className="flex items-center justify-between gap-4">
        <NavLink to={`/trail/${video?.uploadedBy._id}`} className="flex items-center gap-3">
          <img
            src={video?.uploadedBy.avatarUrl}
            alt={`${video?.uploadedBy.avatarUrl} avatar`}
            className="w-10 h-10 rounded-full object-cover border"
          />
          <div className="flex flex-col text-sm">
            <span className="font-medium">{video?.uploadedBy.username}</span>
            <span className="text-xs text-muted-foreground">Trail • {videoInfo.viewsCount ? `${Math.round(videoInfo.viewsCount / 1000)}k followers` : ""}</span>
          </div>
        </NavLink>

          <SubscribeButton channelId={video?.uploadedBy?._id} initialSubscribed={video?.subscribedByUser}/>
      </div>

      <VideoDescription description={video?.description} />
    </section>
  );
}
