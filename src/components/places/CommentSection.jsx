// src/components/places/CommentsSection.jsx
import { useState } from 'react';
import { MessageSquare, User, Calendar, ThumbsUp, MoreVertical, Flag } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Skeleton } from '../ui/skeleton';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '../ui/dropdown-menu';
import { usePlaceComments } from '../hooks/usePlaceComments';
import vibeConfig from '../utils/vibeConfig';

// Compact Comment Skeleton Loader
const CommentSkeleton = () => (
  <div className="flex items-start gap-3 p-3 border-b">
    <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
    <div className="flex-1 space-y-2 min-w-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Skeleton className="h-3 w-20" />
        </div>
        <Skeleton className="h-2 w-16" />
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-3/4" />
      <div className="flex gap-1">
        <Skeleton className="h-5 w-14 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-12 rounded-full" />
      </div>
    </div>
  </div>
);

// Three Dot Menu Component
const CommentMenu = ({ comment, onReport }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-muted">
          <MoreVertical className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem 
          onClick={() => onReport(comment)}
          className="text-xs text-red-600 focus:text-red-600"
        >
          <Flag className="h-3 w-3 mr-2" />
          Report
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

// Compact Individual Comment Component
const CommentCard = ({ comment, onReportComment }) => {
  const [showAllVibes, setShowAllVibes] = useState(false);
  const navigate = useNavigate();

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleUserClick = (username) => {
    if (username) {
      navigate(`/trail/${username}`);
    }
  };

  // Get all vibe ratings with score > 0
  const allVibes = Object.entries(comment.ratings || {})
    .filter(([_, score]) => score > 0)
    .sort(([_, a], [__, b]) => b - a);

  // Show top 3 vibes initially, or all if expanded
  const displayedVibes = showAllVibes ? allVibes : allVibes.slice(0, 3);
  const hasMoreVibes = allVibes.length > 3;

  return (
    <div className="flex items-start gap-3 p-4 border-b hover:bg-muted/30 transition-colors duration-150 last:border-b-0 group">
      {/* User Avatar - Clickable */}
      <div className="flex-shrink-0">
        {comment.user?.avatarUrl ? (
          <img
            src={comment.user.avatarUrl}
            alt={comment.user.username}
            className="h-8 w-8 rounded-full object-cover border cursor-pointer hover:opacity-80 transition-opacity"
            onClick={() => handleUserClick(comment.user?.username)}
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div 
          className={`h-8 w-8 rounded-full bg-muted flex items-center justify-center border cursor-pointer hover:bg-muted/80 transition-colors ${
            comment.user?.avatarUrl ? 'hidden' : 'flex'
          }`}
          onClick={() => handleUserClick(comment.user?.username)}
        >
          <User className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      {/* Comment Content */}
      <div className="flex-1 min-w-0">
        {/* User Info and Date - Date on the right */}
        <div className="flex items-center justify-between mb-2 gap-2">
          {/* Username - Clickable */}
          <button
            onClick={() => handleUserClick(comment.user?.username)}
            className="flex items-center gap-2 flex-wrap cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="font-medium text-sm text-foreground truncate max-w-[200px]">
              {comment.user?.username || 'Anonymous'}
            </span>
          </button>
          
          {/* Date and Menu Container */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Date - Right aligned */}
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span className="text-xs">{formatDate(comment.createdAt)}</span>
            </div>
            
            {/* Three Dot Menu */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity">
              <CommentMenu 
                comment={comment} 
                onReport={onReportComment}
              />
            </div>
          </div>
        </div>

        {/* Comment Text */}
        {comment.comment && (
          <p className="text-sm text-foreground mb-3 leading-relaxed line-clamp-3">
            {comment.comment}
          </p>
        )}

        {/* Vibe Ratings - Show more vibes */}
        {displayedVibes.length > 0 && (
          <div className="mb-2">
            <div className="flex flex-wrap gap-1 mb-1">
              {displayedVibes.map(([vibe, score]) => (
                <Badge
                  key={vibe}
                  variant="outline"
                  className={`text-xs font-medium border px-1.5 py-0 h-5 ${
                    vibeConfig[vibe]?.bgColor || 'bg-gray-50'
                  } ${vibeConfig[vibe]?.textColor || 'text-gray-700'} ${
                    vibeConfig[vibe]?.borderColor || 'border-gray-200'
                  }`}
                >
                  <span className="mr-1">{vibeConfig[vibe]?.emoji || '❓'}</span>
                  <span className="font-bold">{score}%</span>
                </Badge>
              ))}
            </div>
            
            {/* Show More/Less Toggle */}
            {hasMoreVibes && (
              <button
                onClick={() => setShowAllVibes(!showAllVibes)}
                className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-150"
              >
                {showAllVibes ? 'Show less' : `+${allVibes.length - 3} more vibes`}
              </button>
            )}
          </div>
        )}

        {/* Action Buttons - Removed Reply */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <button className="flex items-center gap-1 hover:text-foreground transition-colors duration-150 p-0.5 rounded text-xs">
            <ThumbsUp className="h-3 w-3" />
            <span>Helpful</span>
            {comment.helpfulCount > 0 && (
              <span className="text-xs">({comment.helpfulCount})</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Comments Section Component
const CommentsSection = ({ placeId, placeName }) => {
  const { 
    comments, 
    loading, 
    loadingMore, 
    error, 
    pagination, 
    refreshComments, 
    loadMore,
    hasMore 
  } = usePlaceComments(placeId);

  const handleReportComment = (comment) => {
    // Implement report functionality
    console.log('Reporting comment:', comment._id);
    // You can add a modal or API call here
    alert(`Report comment from ${comment.user?.username || 'Anonymous'}`);
  };

  if (error) {
    return (
      <Card className="w-full">
        <CardContent className="p-4 text-center">
          <MessageSquare className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground mb-2">Failed to load reviews</p>
          <Button onClick={refreshComments} variant="outline" size="sm" className="h-8 text-xs">
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <MessageSquare className="h-4 w-4" />
          Community Reviews
          {pagination.totalComments > 0 && (
            <Badge variant="secondary" className="ml-1 text-xs">
              {pagination.totalComments}
            </Badge>
          )}
        </CardTitle>
        <CardDescription className="text-sm">
          Real experiences from travelers at {placeName}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        {/* Comments List */}
        <div className="max-h-[400px] overflow-y-auto">
          {loading && !loadingMore ? (
            // Initial loading skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <CommentSkeleton key={`skeleton-${index}`} />
            ))
          ) : comments.length === 0 && !loading ? (
            // Empty state
            <div className="text-center py-6">
              <MessageSquare className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground mb-1">No reviews yet</p>
              <p className="text-xs text-muted-foreground">
                Be the first to share your experience!
              </p>
            </div>
          ) : (
            // Comments list
            <div className="divide-y">
              {comments.map((comment, index) => (
                <CommentCard 
                  key={comment._id || `comment-${index}`} 
                  comment={comment}
                  onReportComment={handleReportComment}
                />
              ))}
              
              {/* Loading more skeletons */}
              {loadingMore && (
                Array.from({ length: 2 }).map((_, index) => (
                  <CommentSkeleton key={`more-skeleton-${index}`} />
                ))
              )}
            </div>
          )}
        </div>

        {/* Load More Button */}
        {hasMore && !loading && (
          <div className="flex justify-center p-3 border-t">
            <Button
              onClick={loadMore}
              disabled={loadingMore}
              variant="outline"
              size="sm"
              className="flex items-center gap-2 h-8 text-xs"
            >
              {loadingMore ? (
                <>
                  <div className="h-3 w-3 animate-spin rounded-full border-b-2 border-current" />
                  Loading...
                </>
              ) : (
                <>
                  <MessageSquare className="h-3 w-3" />
                  Load More Reviews
                </>
              )}
            </Button>
          </div>
        )}

        {/* No more comments message */}
        {!hasMore && comments.length > 0 && (
          <div className="text-center p-3 border-t">
            <p className="text-xs text-muted-foreground">
              You've seen all {pagination.totalComments} reviews
            </p>
          </div>
        )}

        {/* Loading initial state */}
        {loading && comments.length === 0 && (
          <div className="text-center py-4">
            <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-primary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Loading reviews...</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CommentsSection;