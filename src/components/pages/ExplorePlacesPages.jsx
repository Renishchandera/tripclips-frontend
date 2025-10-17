// src/components/pages/ExplorePlacesPage.jsx
import { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Compass, 
  TrendingUp, 
  Star, 
  Grid3X3,
  List,
  Search,
  SlidersHorizontal
} from 'lucide-react';
import PlaceCard from '../places/PlaceCard';
import { usePlaces } from '../hooks/usePlaces';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Tabs, TabsList, TabsTrigger } from '../ui/tabs';

const categories = [
  { id: 'all', name: 'All', icon: Compass, color: 'text-blue-500' },
  { id: 'popular', name: 'Popular', icon: TrendingUp, color: 'text-orange-500' },
  { id: 'topRated', name: 'Top Rated', icon: Star, color: 'text-yellow-500' },
  { id: 'attraction', name: 'Attractions', emoji: '🏛️' },
  { id: 'nature', name: 'Nature', emoji: '🌲' },
  { id: 'cultural', name: 'Cultural', emoji: '🎨' },
  { id: 'food', name: 'Food', emoji: '🍽️' },
  { id: 'adventure', name: 'Adventure', emoji: '🧗' },
  { id: 'beach', name: 'Beaches', emoji: '🏖️' },
  { id: 'mountain', name: 'Mountains', emoji: '⛰️' }
];

const sortOptions = [
  { value: 'popularity', label: 'Popular', icon: TrendingUp },
  { value: 'averageRating', label: 'Top Rated', icon: Star },
  { value: 'trendingScore', label: 'Trending', icon: TrendingUp },
  { value: 'createdAt', label: 'Newest', icon: Compass }
];

export default function ExplorePlacesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef(null);

  const { places, loading, error, loadMore, hasMore } = usePlaces({
    category: activeCategory,
    sortBy,
    search: searchQuery
  });

  // Handle scroll for header shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter places based on search
  const filteredPlaces = places.filter(place =>
    place.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.address?.formatted?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.type?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Compact Header */}
      <div 
        ref={headerRef}
        className={`sticky top-0 z-50 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 border-b transition-all duration-300 ${
          isScrolled ? 'border-border shadow-sm' : 'border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Header - Compact */}
          <div className="py-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Title Section */}
              <div className="flex items-center gap-4">
                <div>
                  <h1 className="text-xl font-bold text-foreground">Explore Places</h1>
                  <p className="text-muted-foreground text-sm hidden sm:block">
                    Discover amazing destinations
                  </p>
                </div>
                
                {/* View Toggle - Compact */}
                <Tabs value={viewMode} onValueChange={setViewMode} className="w-auto">
                  <TabsList className="grid w-full grid-cols-2 h-8">
                    <TabsTrigger value="grid" className="flex items-center gap-1 text-xs">
                      <Grid3X3 className="h-3 w-3" />
                      Grid
                    </TabsTrigger>
                    <TabsTrigger value="list" className="flex items-center gap-1 text-xs">
                      <List className="h-3 w-3" />
                      List
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              
              {/* Search & Controls - Compact */}
              <div className="flex items-center gap-2">
                {/* Search Bar - Compact */}
                <div className="relative w-48 sm:w-56">
                  <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search places..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1.5 h-8 text-sm bg-background border-border focus:border-primary"
                  />
                </div>

                {/* Sort - Compact */}
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="text-xs border border-border rounded-md px-2 py-1.5 h-8 bg-background focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary min-w-28"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* Filter Button - Compact */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="h-8 w-8 p-0 flex items-center justify-center"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            {/* Categories Scroll - Compact */}
            <div className="mt-3">
              <div className="flex gap-1 overflow-x-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent pb-1">
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeCategory === category.id;
                  
                  return (
                    <Button
                      key={category.id}
                      variant={isActive ? "default" : "outline"}
                      size="sm"
                      className={`flex items-center gap-1.5 whitespace-nowrap rounded-full text-xs h-7 px-3 transition-all ${
                        isActive 
                          ? 'shadow-sm' 
                          : 'hover:bg-accent'
                      }`}
                      onClick={() => setActiveCategory(category.id)}
                    >
                      {Icon ? (
                        <Icon className={`h-3 w-3 ${category.color}`} />
                      ) : (
                        <span className="text-sm">{category.emoji}</span>
                      )}
                      {category.name}
                      {isActive && filteredPlaces.length > 0 && (
                        <Badge variant="secondary" className="ml-1 h-4 px-1 text-xs min-w-[20px]">
                          {filteredPlaces.length}
                        </Badge>
                      )}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - More Space */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Results Header - Compact */}
        {(searchQuery || activeCategory !== 'all') && (
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-foreground">
                {categories.find(c => c.id === activeCategory)?.name}
              </h2>
              <Badge variant="secondary" className="text-xs">
                {loading ? '...' : filteredPlaces.length} places
              </Badge>
            </div>
            
            {searchQuery && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span>"{searchQuery}"</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSearchQuery('')}
                  className="h-5 px-2 text-xs"
                >
                  Clear
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {loading && filteredPlaces.length === 0 && (
          <div className={`gap-4 ${
            viewMode === 'grid' 
              ? 'grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'space-y-3 max-w-4xl'
          }`}>
            {[...Array(12)].map((_, i) => (
              viewMode === 'grid' ? (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-40 rounded-lg" />
                  <Skeleton className="h-3 w-4/5" />
                  <Skeleton className="h-3 w-2/3" />
                  <div className="flex gap-1">
                    <Skeleton className="h-3 w-12" />
                    <Skeleton className="h-3 w-16" />
                  </div>
                </div>
              ) : (
                <div key={i} className="flex gap-3 p-3 border rounded-lg">
                  <Skeleton className="w-28 h-20 rounded-md flex-shrink-0" />
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-3 w-1/3" />
                  </div>
                </div>
              )
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-3 bg-destructive/10 rounded-full flex items-center justify-center">
              <MapPin className="h-8 w-8 text-destructive" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              Failed to load places
            </h3>
            <p className="text-muted-foreground mb-4 max-w-md mx-auto text-sm">
              {error.message || 'Something went wrong while loading places.'}
            </p>
            <div className="flex gap-2 justify-center">
              <Button size="sm" onClick={() => window.location.reload()}>
                Try Again
              </Button>
              <Button variant="outline" size="sm" onClick={() => setActiveCategory('all')}>
                Browse All
              </Button>
            </div>
          </div>
        )}

        {/* Places Grid/List */}
        {!loading && filteredPlaces.length > 0 && (
          <>
            <div className={`${
              viewMode === 'grid' 
                ? 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'space-y-3 max-w-4xl'
            }`}>
              {filteredPlaces.map((place) => (
                <PlaceCard 
                  key={place._id} 
                  place={place} 
                  viewMode={viewMode}
                />
              ))}
            </div>
            
            {/* Load More */}
            {hasMore && (
              <div className="text-center mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadMore}
                  disabled={loading}
                  className="min-w-32 border-dashed"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-current mr-2" />
                      Loading...
                    </>
                  ) : (
                    'Load More'
                  )}
                </Button>
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!loading && filteredPlaces.length === 0 && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 bg-muted rounded-xl flex items-center justify-center">
              <Compass className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {searchQuery ? 'No matching places found' : 'No places found'}
            </h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
              {searchQuery 
                ? `No results for "${searchQuery}". Try different keywords.`
                : `No ${categories.find(c => c.id === activeCategory)?.name?.toLowerCase()} found.`
              }
            </p>
            <div className="flex gap-2 justify-center">
              {searchQuery && (
                <Button size="sm" onClick={() => setSearchQuery('')}>
                  Clear Search
                </Button>
              )}
              <Button variant="outline" size="sm" onClick={() => setActiveCategory('all')}>
                Browse All
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}