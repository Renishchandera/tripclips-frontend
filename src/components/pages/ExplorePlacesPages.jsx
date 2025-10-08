// src/components/pages/ExplorePlacesPage.jsx
import { useState, useEffect } from 'react';
import { MapPin, Compass, TrendingUp, Star } from 'lucide-react';
import PlaceCard from '../places/PlaceCard';
import { usePlaces } from '../hooks/usePlaces';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';

const categories = [
  { id: 'all', name: 'All Places', icon: Compass },
  { id: 'popular', name: 'Popular', icon: TrendingUp },
  { id: 'topRated', name: 'Top Rated', icon: Star },
  { id: 'attraction', name: 'Attractions' },
  { id: 'nature', name: 'Nature' },
  { id: 'cultural', name: 'Cultural' },
  { id: 'food', name: 'Food & Drink' },
  { id: 'adventure', name: 'Adventure' }
];

export default function ExplorePlacesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  
  const { places, loading, error, loadMore, hasMore } = usePlaces({
    category: activeCategory,
    sortBy
  });
  console.log("Fetched places:", places);
  const getFilterParams = () => {
    switch (activeCategory) {
      case 'popular':
        return { sortBy: 'popularityScore' };
      case 'topRated':
        return { sortBy: 'averageRating', minRating: 4 };
      case 'nature':
        return { types: ['park', 'beach', 'hiking_trail', 'natural'] };
      case 'cultural':
        return { types: ['museum', 'temple', 'church', 'cultural', 'historical'] };
      case 'food':
        return { types: ['restaurant', 'cafe', 'bar'] };
      case 'adventure':
        return { types: ['adventure', 'hiking_trail', 'sports'] };
      case 'attraction':
        return { types: ['attraction', 'landmark', 'viewpoint'] };
      default:
        return {};
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Explore Places</h1>
              <p className="text-muted-foreground">Discover amazing destinations around the world</p>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              
              return (
                <Button
                  key={category.id}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  className={`flex items-center gap-2 whitespace-nowrap rounded-full ${
                    isActive ? 'shadow-sm' : ''
                  }`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {Icon && <Icon size={16} />}
                  {category.name}
                </Button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Results Info */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground text-sm">
            {loading ? 'Loading places...' : `Showing ${places.length} places`}
          </p>
          
          {/* Simple Sort */}
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm border border-border rounded-md px-3 py-1 bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          >
            <option value="popularity">Most Popular</option>
            <option value="averageRating">Highest Rated</option>
            <option value="trendingScore">Trending</option>
            <option value="createdAt">Newest</option>
          </select>
        </div>

        {/* Loading State */}
        {loading && places.length === 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-48 rounded-lg" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <div className="text-destructive mb-4">
              Failed to load places. Please try again.
            </div>
            <Button 
              onClick={() => window.location.reload()}
              variant="outline"
            >
              Retry
            </Button>
          </div>
        )}

        {/* Places Grid */}
        {!loading && places.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {places.map((place) => (
                <PlaceCard key={place._id} place={place} />
              ))}
            </div>
            
            {/* Load More */}
            {hasMore && (
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  onClick={loadMore}
                  disabled={loading}
                  className="min-w-32"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </Button>
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!loading && places.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <MapPin className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No places found</h3>
            <p className="text-muted-foreground">
              {activeCategory === 'all' 
                ? 'Check back later for new places'
                : `No ${categories.find(c => c.id === activeCategory)?.name?.toLowerCase()} found`
              }
            </p>
          </div>
        )}
      </main>
    </div>
  );
}