// src/components/places/PlacesGrid.jsx
import { useEffect, useRef } from 'react';
import PlaceCard from './PlaceCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Plus, Compass } from 'lucide-react';
import { Link } from 'react-router';

function PlaceGrid({ 
  places, 
  loading, 
  hasMore, 
  loadMore, 
  onEndReached 
}) {
  const loadMoreRef = useRef(null);

  // Separate infinite scroll logic for the grid only
  // TODO:IMPORTANT !! FIX THE WHEN CATEGORY CHANGE START FROM TOP TO SCROLL NOT PROPER BUG CURRENTLY IT IS LOADING FROM THE LAST CATEGORY"S PAGE< WORKING IN SAFARI BUT NOT IN CHROME AND COMET...
  useEffect(() => {
    if (loading || !hasMore || places.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !loading && hasMore) {
          loadMore();
          if (onEndReached) onEndReached();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '100px'
      }
    );

    const currentRef = loadMoreRef.current;
    
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [loading, hasMore, loadMore, places.length, onEndReached]);

  return (
    <>
      {/* Places Grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {places.map((place) => (
          <PlaceCard
            key={place._id}
            place={place}
            viewMode="grid"
          />
        ))}
      </div>

      {/* Loading More Skeletons */}
      {loading && places.length > 0 && (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-4">
          {[...Array(4)].map((_, i) => (
            <div key={`skeleton-${i}`} className="space-y-3 animate-pulse">
              <Skeleton className="h-48 rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-4/5 rounded" />
                <Skeleton className="h-3 w-2/3 rounded" />
                <div className="flex gap-2">
                  <Skeleton className="h-3 w-12 rounded-full" />
                  <Skeleton className="h-3 w-16 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More Trigger */}
      {hasMore && !loading && (
        <div ref={loadMoreRef} className="h-10 mt-8 flex items-center justify-center">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
            <span>Loading more places...</span>
          </div>
        </div>
      )}

      {/* End of Results */}
      {!hasMore && places.length > 0 && (
        <div className="text-center mt-12 py-12 border-t">
          <div className="max-w-lg mx-auto">
            {/* Animated Celebration */}
            <div className="flex justify-center gap-2 mb-4">
              {['🎯', '🗺️', '🌟', '🏆', '✨'].map((emoji, index) => (
                <div
                  key={index}
                  className="text-2xl animate-bounce"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {emoji}
                </div>
              ))}
            </div>

            {/* Main Content */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-foreground">
                Exploration Complete! 🎉
              </h3>

              <p className="text-muted-foreground">
                You've discovered all <span className="font-semibold text-foreground">{places.length}</span> amazing places in our collection.
              </p>

              {/* Progress Message */}
              <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-lg p-4 border border-primary/20">
                <p className="text-sm font-medium text-foreground mb-1">
                  🌟 We're Growing Fast!
                </p>
                <p className="text-xs text-muted-foreground">
                  New destinations are being added every week. The adventure continues!
                </p>
              </div>

              {/* Call to Action */}
              <div className="space-y-3 pt-2">
                <p className="text-sm font-medium text-foreground">
                  Want to help build our community?
                </p>

                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all"
                >
                  <Link to="/places/create" className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Contribute a Place
                  </Link>
                </Button>

                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Share your favorite spots and help fellow travelers discover hidden gems around the world
                </p>
              </div>

              {/* Fun Footer */}
              <div className="pt-4 border-t border-border/50">
                <p className="text-xs text-muted-foreground italic">
                  "The world is a book, and those who do not travel read only one page." - Saint Augustine
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default PlaceGrid;