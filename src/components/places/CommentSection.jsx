// src/components/places/CommentsSection.jsx
import { useState, useEffect, useCallback } from 'react';
import { MessageSquare, Star, User, Calendar, ThumbsUp, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Skeleton } from '../ui/skeleton';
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
          <Skeleton className="h-3 w-12" />
        </div>
        <Skeleton className="h-2 w-16" />
      </div>
      <Skeleton className="h-3 w-full" />
      <Skeleton className="h-3 w-3/4" />
      <div className="flex gap-1">
        <Skeleton className="h-5 w-14 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
    </div>
  </div>
);

// Compact Individual Comment Component
const CommentCard = ({ comment }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get top 2 vibe ratings (more compact)
  const topVibes = Object.entries(comment.ratings || {})
    .filter(([_, score]) => score > 0)
    .sort(([_, a], [__, b]) => b - a)
    .slice(0, 2);
  const averageRating = comment.averageRating || 
    (Object.values(comment.ratings || {}).reduce((sum, rating) => sum + rating, 0) / 
     Math.max(Object.values(comment.ratings || {}).filter(r => r > 0).length, 1)) || 0;

  return (
    <div className="flex items-start gap-3 p-4 border-b hover:bg-muted/30 transition-colors duration-150 last:border-b-0">
      {/* User Avatar - Smaller */}
      <div className="flex-shrink-0">
        {comment.user?.avatarUrl ? (
          <img
            src={comment.user.avatarUrl}
            alt={comment.user.username}
            className="h-8 w-8 rounded-full object-cover border"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
        ) : null}
        <div className={`h-8 w-8 rounded-full bg-muted flex items-center justify-center border ${comment.user?.avatarUrl ? 'hidden' : 'flex'}`}>
          <User className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      {/* Comment Content */}
      <div className="flex-1 min-w-0">
        {/* User Info and Date - More compact */}
        <div className="flex items-center justify-between mb-2 gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm text-foreground truncate max-w-[120px]">
              {comment.user?.username || 'Anonymous'}
            </span>
            {averageRating > 0 && (
              <div className="flex items-center gap-1 text-xs bg-muted/50 px-1.5 py-0.5 rounded-full">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="font-medium text-xs">{averageRating.toFixed(1)}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
            <Calendar className="h-3 w-3" />
            <span className="text-xs">{formatDate(comment.createdAt)}</span>
          </div>
        </div>

        {/* Comment Text - Compact */}
        {comment.comment && (
          <p className="text-sm text-foreground mb-2 leading-relaxed line-clamp-3">
            {comment.comment}
          </p>
        )}
        {console.log(vibeConfig["instaFamous"])}
        {/* Top Vibe Ratings - More compact */}
        {topVibes.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {topVibes.map(([vibe, score]) => (
                console.log(vibe, score),
              <Badge
                key={vibe}
                variant="outline"
                className={`text-xs font-medium border ${vibeConfig[vibe]?.bgColor || 'bg-gray-50 text-gray-700 border-gray-200'} px-1.5 py-0 h-5`}
              >
                <span className={`m-1 ${vibeConfig[vibe]?.textColor}`}>{vibeConfig[vibe]?.label || '❓'}</span>  
                <span className="ml-1 font-bold">{score}</span>
              </Badge>
            ))}
          </div>
        )}

        {/* Action Buttons - Smaller */}
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <button className="flex items-center gap-1 hover:text-foreground transition-colors duration-150 p-0.5 rounded text-xs">
            <ThumbsUp className="h-3 w-3" />
            <span>Helpful</span>
          </button>
          <button className="flex items-center gap-1 hover:text-foreground transition-colors duration-150 p-0.5 rounded text-xs">
            <MessageSquare className="h-3 w-3" />
            <span>Reply</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Comments Section Component - More Compact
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
          What travelers say about {placeName}
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        {/* Comments List - More compact */}
        <div className="max-h-[400px] overflow-y-auto">
          {loading && !loadingMore ? (
            // Initial loading skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <CommentSkeleton key={`skeleton-${index}`} />
            ))
          ) : comments.length === 0 && !loading ? (
            // Empty state - More compact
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

        {/* Load More Button - More compact */}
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
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Loading...
                </>
              ) : (
                <>
                  <MessageSquare className="h-3 w-3" />
                  Load More
                </>
              )}
            </Button>
          </div>
        )}

        {/* No more comments message - More compact */}
        {!hasMore && comments.length > 0 && (
          <div className="text-center p-3 border-t">
            <p className="text-xs text-muted-foreground">
              Showing all {pagination.totalComments} reviews
            </p>
          </div>
        )}

        {/* Loading initial state - More compact */}
        {loading && comments.length === 0 && (
          <div className="text-center py-4">
            <Loader2 className="h-5 w-5 animate-spin text-primary mx-auto mb-1" />
            <p className="text-xs text-muted-foreground">Loading reviews...</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CommentsSection;