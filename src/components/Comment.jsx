import { NavLink } from "react-router";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import { useState } from "react";
import { toast } from "sonner";
import {
  Heart,
  MoreVertical,
  Trash2,
  Flag,
  Edit,
  CheckCircle,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

dayjs.extend(relativeTime);

export default function Comment({ commentData, currentUser, onEdit, onDelete, onLike }) {
  const [isLiked, setIsLiked] = useState(commentData?.likedByUser || false);
  const [likesCount, setLikesCount] = useState(commentData?.likesCount || 0);
  const [isExpanded, setIsExpanded] = useState(false);

  const isOwnComment = currentUser?._id === commentData?.postedBy?._id;

  // Check if comment is too long (more than 5 lines ~ 300 characters)
  const isLongComment = commentData?.commentText?.length > 300;
  const displayText = isLongComment && !isExpanded 
    ? commentData.commentText.substring(0, 300) + '...'
    : commentData?.commentText;

  const handleLike = async () => {
    const previousIsLiked = isLiked;
    const previousLikesCount = likesCount;

    // Optimistic update
    setIsLiked(!isLiked);
    setLikesCount(previousIsLiked ? previousLikesCount - 1 : previousLikesCount + 1);

    try {
      await onLike?.(commentData._id, !isLiked);
    } catch (error) {
      // Rollback on error
      setIsLiked(previousIsLiked);
      setLikesCount(previousLikesCount);
      toast.error("Failed to like comment");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this comment?")) return;

    try {
      await onDelete?.(commentData._id);
      toast.success("Comment deleted");
    } catch (error) {
      toast.error("Failed to delete comment");
    }
  };

  return (
    <div className="w-full bg-background hover:bg-muted/10 transition-colors p-4 rounded-lg border border-border">
      {/* User Row */}
      <div className="flex items-start justify-between gap-3">
        <NavLink
          to={"/trail/" + commentData?.postedBy?.username}
          className="flex-shrink-0 group"
        >
          <div className="relative">
            <img
              className="h-8 w-8 rounded-full border border-border object-cover"
              src={
                commentData?.postedBy?.avatarUrl ||
                "https://i.pravatar.cc/40?img=5"
              }
              alt={commentData?.postedBy?.username}
            />
            {commentData?.postedBy?.isVerified && (
              <CheckCircle size={12} className="absolute -bottom-1 -right-1 text-blue-500 fill-white" />
            )}
          </div>
        </NavLink>

        <div className="flex-1 min-w-0">
          {/* Username & Metadata */}
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <NavLink
              to={"/trail/" + commentData?.postedBy?.username}
              className="group"
            >
              <span className="text-sm font-semibold text-foreground group-hover:underline">
                {commentData?.postedBy?.username}
              </span>
            </NavLink>
            {commentData?.postedBy?.isVerified && (
              <CheckCircle size={12} className="text-blue-500 fill-current flex-shrink-0" />
            )}
            <span className="text-xs text-muted-foreground flex-shrink-0">
              {dayjs(commentData?.createdAt).fromNow()}
            </span>
            {commentData?.editedAt && (
              <span className="text-xs text-muted-foreground flex-shrink-0">
                (edited)
              </span>
            )}
          </div>

          {/* Comment Body */}
          <div className="mb-2">
            <p className="text-sm leading-relaxed text-foreground break-words">
              {displayText}
            </p>
            
            {/* Expand/Collapse Button */}
            {isLongComment && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium mt-1 flex items-center gap-1 transition-colors"
              >
                {isExpanded ? (
                  <>
                    <ChevronUp size={12} />
                    Show less
                  </>
                ) : (
                  <>
                    <ChevronDown size={12} />
                    Read more
                  </>
                )}
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Like Button */}
            {/* <button
              onClick={handleLike}
              className={`flex items-center gap-1 text-xs transition-colors ${
                isLiked 
                  ? 'text-red-500 font-medium' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Heart 
                size={14} 
                className={isLiked ? 'fill-current' : ''} 
              />
              <span>{likesCount || 0}</span>
            </button> */}
          </div>
        </div>

        {/* Three Dot Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 opacity-60 hover:opacity-100 transition-opacity flex-shrink-0"
            >
              <MoreVertical size={16} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {/* Owner Options */}
            {isOwnComment && (
              <>
                <DropdownMenuItem onClick={() => toast.info("Edit feature coming soon")}>
                  <Edit size={14} className="mr-2" />
                  Edit Comment
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleDelete}
                  className="text-red-600 focus:text-red-600"
                >
                  <Trash2 size={14} className="mr-2" />
                  Delete Comment
                </DropdownMenuItem>
              </>
            )}

            {/* Other User Options */}
            {!isOwnComment && (
              <DropdownMenuItem 
                onClick={() => toast.info("Report feature coming soon")}
                className="text-red-600 focus:text-red-600"
              >
                <Flag size={14} className="mr-2" />
                Report Comment
              </DropdownMenuItem>
            )}

            {/* Moderator Options */}
            {currentUser?.isModerator && !isOwnComment && (
              <>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleDelete}
                  className="text-red-600 focus:text-red-600"
                >
                  <Trash2 size={14} className="mr-2" />
                  Delete as Moderator
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}