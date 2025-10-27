// src/components/pages/ExplorePlacesPage.jsx
import { useState, useEffect, useRef } from 'react';
import { 
  MapPin, 
  Compass, 
  TrendingUp, 
  Star, 
  Search,
  SlidersHorizontal,
  X,
  Navigation
} from 'lucide-react';
import PlaceCard from '../places/PlaceCard';
import { usePlaces } from '../hooks/usePlaces';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';

const categories = [
  { id: 'all', name: 'All', icon: Compass, color: 'text-blue-500', description: 'Discover all amazing places' },
  { id: 'popular', name: 'Popular', icon: TrendingUp, color: 'text-orange-500', description: 'Most visited places' },
  { id: 'topRated', name: 'Top Rated', icon: Star, color: 'text-yellow-500', description: 'Highest rated destinations' },
  { id: 'attraction', name: 'Attractions', emoji: '🏛️', description: 'Landmarks & monuments' },
  { id: 'nature', name: 'Nature', emoji: '🌲', description: 'Parks & natural wonders' },
  { id: 'cultural', name: 'Cultural', emoji: '🎨', description: 'Museums & cultural sites' },
  { id: 'food', name: 'Food', emoji: '🍽️', description: 'Restaurants & food spots' },
  { id: 'adventure', name: 'Adventure', emoji: '🧗', description: 'Thrilling experiences' },
  { id: 'beach', name: 'Beaches', emoji: '🏖️', description: 'Sandy shores & coasts' },
  { id: 'mountain', name: 'Mountains', emoji: '⛰️', description: 'Peaks & hiking trails' }
];

const sortOptions = [
  { value: 'popularity', label: 'Most Popular', icon: TrendingUp },
  { value: 'averageRating', label: 'Top Rated', icon: Star },
  { value: 'trendingScore', label: 'Trending', icon: TrendingUp },
  { value: 'createdAt', label: 'Newest', icon: Compass }
];

export default function ExplorePlacesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const headerRef = useRef(null);
  const searchInputRef = useRef(null);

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

  // Focus search input when shown
  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

  // Filter places based on search
  const filteredPlaces = places.filter(place =>
    place.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.address?.formatted?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    place.type?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeCategoryData = categories.find(cat => cat.id === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Enhanced Header */}
      <div 
        ref={headerRef}
        className={`sticky top-0 z-20 bg-background/95 backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 border-b transition-all duration-300 ${
          isScrolled ? 'border-border shadow-sm' : 'border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            {/* Main Header Row */}
            <div className="flex items-center justify-between mb-4">
              {/* Title and Category Info */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Compass className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-foreground">Explore Places</h1>
                    <p className="text-muted-foreground text-sm">
                      {activeCategoryData?.description || 'Discover amazing destinations worldwide'}
                    </p>
                  </div>
                </div>
                
                {/* Results Count Badge */}
                {!loading && (
                  <Badge variant="secondary" className="hidden sm:flex">
                    {filteredPlaces.length} places
                  </Badge>
                )}
              </div>
              
              {/* Search and Controls */}
              <div className="flex items-center gap-3">
                {/* Search Toggle for Mobile */}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowSearch(!showSearch)}
                  className="sm:hidden h-9 w-9 p-0 flex items-center justify-center"
                >
                  <Search className="h-4 w-4" />
                </Button>

                {/* Search Bar - Desktop */}
                <div className="hidden sm:flex relative w-64">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search places, locations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-9 py-2 h-9 bg-background border-border focus:border-primary transition-colors"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Sort Dropdown */}
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="hidden sm:flex text-sm border border-border rounded-lg px-3 py-2 h-9 bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-w-40 transition-colors"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* Filter Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 px-3 hidden sm:flex items-center gap-2"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>Filters</span>
                </Button>
              </div>
            </div>

            {/* Mobile Search - Slides down when active */}
            {showSearch && (
              <div className="sm:hidden mb-4 animate-in slide-in-from-top duration-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search places, locations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 pr-9 py-2 h-10 bg-background border-border"
                  />
                  <button
                    onClick={() => setShowSearch(false)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Enhanced Categories Scroll */}
            <div className="relative">
              <div className="flex gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent pb-3 -mb-3">
                {categories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeCategory === category.id;
                  
                  return (
                    <button
                      key={category.id}
                      className={`flex flex-col items-center gap-2 whitespace-nowrap rounded-xl p-3 min-w-20 transition-all duration-200 border-2 ${
                        isActive 
                          ? 'bg-primary/10 border-primary shadow-sm' 
                          : 'border-transparent hover:bg-accent/50 hover:border-accent'
                      }`}
                      onClick={() => setActiveCategory(category.id)}
                    >
                      <div className={`p-2 rounded-lg ${
                        isActive ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        {Icon ? (
                          <Icon className={`h-4 w-4 ${category.color}`} />
                        ) : (
                          <span className="text-base">{category.emoji}</span>
                        )}
                      </div>
                      <span className={`text-xs font-medium ${
                        isActive ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        {category.name}
                      </span>
                    </button>
                  );
                })}
              </div>
              
              {/* Gradient fade on scroll */}
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Active Filters Bar */}
        {(searchQuery || activeCategory !== 'all') && (
          <div className="flex flex-wrap items-center gap-3 mb-6 p-4 bg-muted/30 rounded-xl border">
            <div className="flex items-center gap-2">
              <Navigation className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Active Filters:</span>
            </div>
            
            {activeCategory !== 'all' && (
              <Badge variant="secondary" className="flex items-center gap-1">
                {activeCategoryData?.name}
                <button 
                  onClick={() => setActiveCategory('all')}
                  className="ml-1 hover:text-destructive transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            
            {searchQuery && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Search: "{searchQuery}"
                <button 
                  onClick={() => setSearchQuery('')}
                  className="ml-1 hover:text-destructive transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            )}
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="ml-auto text-xs h-7"
            >
              Clear All
            </Button>
          </div>
        )}

        {/* Loading State */}
        {loading && filteredPlaces.length === 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse">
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

        {/* Error State */}
        {error && (
          <div className="text-center py-16">
            <div className="w-20 h-20 mx-auto mb-4 bg-destructive/10 rounded-2xl flex items-center justify-center">
              <MapPin className="h-10 w-10 text-destructive" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Failed to load places
            </h3>
            <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
              {error.message || 'Something went wrong while loading places.'}
            </p>
            <div className="flex gap-3 justify-center">
              <Button size="sm" onClick={() => window.location.reload()}>
                Try Again
              </Button>
              <Button variant="outline" size="sm" onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}>
                Browse All
              </Button>
            </div>
          </div>
        )}

        {/* Places Grid */}
        {!loading && filteredPlaces.length > 0 && (
          <>
            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredPlaces.map((place) => (
                <PlaceCard 
                  key={place._id} 
                  place={place} 
                  viewMode="grid"
                />
              ))}
            </div>
            
            {/* Load More */}
            {hasMore && (
              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  size="lg"
                  onClick={loadMore}
                  disabled={loading}
                  className="min-w-48 border-dashed hover:border-primary transition-colors"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2" />
                      Loading More Places...
                    </>
                  ) : (
                    <>
                      <Compass className="h-4 w-4 mr-2" />
                      Load More Places
                    </>
                  )}
                </Button>
              </div>
            )}
          </>
        )}

        {/* Empty State */}
        {!loading && filteredPlaces.length === 0 && (
          <div className="text-center py-20">
            <div className="w-24 h-24 mx-auto mb-6 bg-muted/50 rounded-3xl flex items-center justify-center">
              <Compass className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-foreground mb-3">
              {searchQuery ? 'No places found' : `No ${activeCategoryData?.name?.toLowerCase()} places yet`}
            </h3>
            <p className="text-muted-foreground text-base max-w-md mx-auto mb-8 leading-relaxed">
              {searchQuery 
                ? `We couldn't find any places matching "${searchQuery}". Try different keywords or browse all categories.`
                : `There are no ${activeCategoryData?.name?.toLowerCase()} places available at the moment. Check back later or explore other categories.`
              }
            </p>
            <div className="flex gap-3 justify-center">
              {searchQuery && (
                <Button size="lg" onClick={() => setSearchQuery('')}>
                  Clear Search
                </Button>
              )}
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => setActiveCategory('all')}
                className="flex items-center gap-2"
              >
                <Compass className="h-4 w-4" />
                Explore All Places
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}