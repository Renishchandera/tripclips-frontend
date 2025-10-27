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
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";
import SaveButton from "./SaveButton";
import {getCategoryIcon} from "../utils/categoryUtils";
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
  const [showShareOptions, setShowShareOptions] = useState(false);
  const shareContainerRef = useRef(null);
  const timeoutRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (shareContainerRef.current && !shareContainerRef.current.contains(event.target)) {
        setShowShareOptions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareTitle = video?.title || 'Check out this travel video on TripClips';
    const shareText = video?.description ? `${video.description.substring(0, 100)}...` : 'Amazing travel content on TripClips';

    // Check if Web Share API is supported
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        toast.success('Shared successfully!');
      } catch (error) {
        // User canceled the share or there was an error
        if (error.name !== 'AbortError') {
          console.error('Error sharing:', error);
        }
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(shareUrl);
        toast.success('Link copied to clipboard!');
      } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = shareUrl;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        toast.success('Link copied to clipboard!');
      }
    }
    setShowShareOptions(false);
  };

  const handleMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setShowShareOptions(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setShowShareOptions(false);
    }, 150); // Small delay to allow moving to dropdown
  };

  const shareOptions = [
    {
      name: 'Copy Link',
      action: async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast.success('Link copied to clipboard!');
        } catch (err) {
          const textArea = document.createElement('textarea');
          textArea.value = window.location.href;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand('copy');
          document.body.removeChild(textArea);
          toast.success('Link copied to clipboard!');
        }
        setShowShareOptions(false);
      },
      icon: '🔗'
    },
    {
      name: 'Share to Twitter',
      action: () => {
        const text = encodeURIComponent(`Check out this amazing travel video: ${video?.title || ''}`);
        const url = encodeURIComponent(window.location.href);
        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
        setShowShareOptions(false);
      },
      icon: '🐦'
    },
    {
      name: 'Share to Instagram',
      action: () => {
        const url = encodeURIComponent(window.location.href);
        window.open(`https://www.instagram.com/`, '_blank');
        setShowShareOptions(false);
      },
      icon: '📘'
    },
    {
      name: 'Share via Email',
      action: () => {
        const subject = encodeURIComponent(video?.title || 'Check out this travel video');
        const body = encodeURIComponent(`I found this amazing travel video on TripClips:\n\n${video?.description || ''}\n\nWatch it here: ${window.location.href}`);
        window.open(`mailto:?subject=${subject}&body=${body}`);
        setShowShareOptions(false);
      },
      icon: '📧'
    }
  ];

  return (
    <section
      className="bg-card/60 dark:bg-card/70 border border-border rounded-xl p-5 space-y-4 relative"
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

       <div className="ml-2 flex flex-wrap gap-1.5">
  {
    video?.categories?.map((category, index) => {
      return (
        <span 
          key={index}
          className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-300 font-medium"
        >
          <span className="text-[10px]">{getCategoryIcon(category)}</span>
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
        <LikeButton likedByUser={video?.likedByUser} initialLikesCount={video?.likesCount} videoId={video?._id} />

        <div className="relative" ref={shareContainerRef}>
          <button
            aria-label="Share"
            onClick={handleShare}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-muted/50 transition"
          >
            <ShareIcon size={18} />
            <span className="text-sm">Share</span>
          </button>

          {/* Share Options Dropdown */}
          {showShareOptions && (
            <div
              className="absolute top-full left-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg z-10"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <div className="p-2 space-y-1">
                {shareOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={option.action}
                    className="w-full flex items-center gap-3 px-3 py-2 text-sm rounded-md hover:bg-muted/50 transition-colors text-left"
                  >
                    <span className="text-base">{option.icon}</span>
                    <span>{option.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* // Full version with dropdown */}
        <SaveButton
          entityType="Video"
          entityId={video._id}
          entityData={video}
          variant="outline"
          showLabel={false}
        />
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
            <span className="text-xs text-muted-foreground">Trail • {video.uploadedBy.subscribersCount ? `${Math.round(video.uploadedBy.subscribersCount)} subscribers` : "0 subscribers"}</span>
          </div>
        </NavLink>

        <SubscribeButton channelId={video?.uploadedBy?._id} initialSubscribed={video?.subscribedByUser} isCurrentUser={false} />
      </div>

      <VideoDescription description={video?.description} />
    </section>
  );
}