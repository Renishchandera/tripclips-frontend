// src/components/pages/SavedPage.jsx
import { useState, useMemo, useEffect } from 'react';
import { Bookmark, Video, MapPin, Calendar, Grid3X3, List, Search, Filter, X, ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useSavedItems } from '../hooks/useSavedItems';
import SaveItemCard from '../saved/SaveItemCard';
import CollectionManager from '../saved/CollectionManager';
import { Skeleton } from '../ui/skeleton';
import { Link } from 'react-router';

export default function SavedPage() {
  const {
    savedItems,
    collections,
    loading,
    error,
    activeTab,
    activeCollection,
    setActiveTab,
    setActiveCollection,
    fetchCollectionItems,
    fetchSavedItems,
    removeSavedItem,
    refresh
  } = useSavedItems();

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Close mobile filters when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setShowMobileFilters(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset filters when collection changes
  useEffect(() => {
    if (activeCollection) {
      setSearchQuery('');
    }
  }, [activeCollection]);

  // Filter items based on search and active tab
  const filteredItems = useMemo(() => {
    if (!savedItems || !Array.isArray(savedItems)) return [];

    let items = savedItems.filter(item => {
      if (!searchQuery) return true;
      
      const searchLower = searchQuery.toLowerCase();
      const entity = item.entity;
      
      if (!entity) return false;

      switch (item.entityType) {
        case 'Video':
          return entity.title?.toLowerCase().includes(searchLower) ||
                 entity.description?.toLowerCase().includes(searchLower) ||
                 entity.categories?.some(cat => cat.toLowerCase().includes(searchLower));
        case 'Place':
          return entity.name?.toLowerCase().includes(searchLower) ||
                 entity.description?.toLowerCase().includes(searchLower) ||
                 entity.address?.formatted?.toLowerCase().includes(searchLower) ||
                 entity.type?.toLowerCase().includes(searchLower);
        case 'Itinerary':
          return entity.title?.toLowerCase().includes(searchLower) ||
                 entity.description?.toLowerCase().includes(searchLower) ||
                 entity.destinations?.some(dest => dest.toLowerCase().includes(searchLower));
        default:
          return false;
      }
    });

    // Apply type filter if not 'all'
    if (activeTab !== 'all') {
      items = items.filter(item => item.entityType === activeTab);
    }

    return items;
  }, [savedItems, searchQuery, activeTab]);

  // Group items by type for statistics
  const stats = useMemo(() => ({
    videos: savedItems?.filter(item => item.entityType === 'Video').length || 0,
    places: savedItems?.filter(item => item.entityType === 'Place').length || 0,
    itineraries: savedItems?.filter(item => item.entityType === 'Itinerary').length || 0,
    total: savedItems?.length || 0
  }), [savedItems]);

  const handleCollectionSelect = (collectionId) => {
    setActiveCollection(collectionId);
    setActiveTab('all');
    if (collectionId) {
      fetchCollectionItems(collectionId);
    } else {
      fetchSavedItems();
    }
    setShowMobileFilters(false);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleRemoveItem = (saveId) => {
    removeSavedItem(saveId);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setActiveTab('all');
    handleCollectionSelect(null);
  };

  // Check if any filters are active
  const hasActiveFilters = searchQuery || activeTab !== 'all' || activeCollection;

  // Loading skeleton
  const renderSkeletons = () => (
    <div className={viewMode === 'grid' 
      ? "grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3" 
      : "space-y-3"
    }>
      {[...Array(6)].map((_, i) => (
        <div key={i} className={viewMode === 'grid' 
          ? "animate-pulse bg-card rounded-lg border" 
          : "animate-pulse flex gap-3 bg-card rounded-lg border p-3"
        }>
          <Skeleton className={viewMode === 'grid' 
            ? "aspect-video rounded-lg w-full" 
            : "w-20 h-14 rounded-md flex-shrink-0"
          } />
          <div className={viewMode === 'grid' ? "p-3 space-y-2" : "flex-1 space-y-2"}>
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-3 w-3/5" />
            <div className="flex gap-2">
              <Skeleton className="h-5 w-16 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  if (error && !loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center py-8 text-center px-4">
        <Bookmark className="h-12 w-12 text-muted-foreground mb-3" />
        <h2 className="text-lg font-semibold mb-2">Failed to load saved items</h2>
        <p className="text-muted-foreground mb-3 max-w-md text-sm">{error}</p>
        <Button size="sm" onClick={refresh}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6 py-3">
        {/* Mobile First Header */}
        <div className="mb-4">
          {/* Top Bar - Mobile Optimized */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-primary" />
              <div>
                <h1 className="text-lg font-bold text-foreground">Saved</h1>
                <p className="text-muted-foreground text-xs hidden xs:block">
                  {stats.total} items • {activeCollection ? 'Collection' : 'All items'}
                  {hasActiveFilters && ' • Filtered'}
                </p>
              </div>
            </div>
            
            {/* Mobile Controls */}
            <div className="flex items-center gap-2">
              {/* Clear Filters Button - Show when filters are active */}
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAllFilters}
                  className="h-7 text-xs px-2"
                >
                  <X className="h-3 w-3 mr-1" />
                  Clear
                </Button>
              )}

              {/* Mobile Filter Trigger */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden h-8 w-8 p-0"
              >
                <Filter className="h-4 w-4" />
              </Button>

              {/* Desktop Filter Button */}
              <Button
                variant={showFilters ? "default" : "outline"}
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="hidden lg:flex h-7 px-2 text-xs"
              >
                <Filter className="h-3.5 w-3.5 mr-1" />
                Filter
              </Button>

              {/* View Toggle */}
              <div className="flex items-center border rounded-md">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="h-7 w-7 p-0 rounded-r-none"
                >
                  <Grid3X3 className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="h-7 w-7 p-0 rounded-l-none border-l"
                >
                  <List className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Search Bar - Mobile Optimized */}
          <div className="flex gap-2 mb-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search saved items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-9 text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Type Filters - Always visible on mobile */}
          <div className="lg:hidden mb-3">
            <div className="flex gap-1 overflow-x-auto pb-2 scrollbar-hide">
              <Button
                variant={activeTab === 'all' ? 'default' : 'outline'}
                size="sm"
                className="flex-shrink-0 h-7 text-xs px-3"
                onClick={() => handleTabChange('all')}
              >
                All
              </Button>
              <Button
                variant={activeTab === 'Video' ? 'default' : 'outline'}
                size="sm"
                className="flex-shrink-0 h-7 text-xs px-3"
                onClick={() => handleTabChange('Video')}
              >
                <Video className="h-3 w-3 mr-1" />
                Videos
              </Button>
              <Button
                variant={activeTab === 'Place' ? 'default' : 'outline'}
                size="sm"
                className="flex-shrink-0 h-7 text-xs px-3"
                onClick={() => handleTabChange('Place')}
              >
                <MapPin className="h-3 w-3 mr-1" />
                Places
              </Button>
              <Button
                variant={activeTab === 'Itinerary' ? 'default' : 'outline'}
                size="sm"
                className="flex-shrink-0 h-7 text-xs px-3"
                onClick={() => handleTabChange('Itinerary')}
              >
                <Calendar className="h-3 w-3 mr-1" />
                Trips
              </Button>
            </div>
          </div>

          {/* Desktop Filters */}
          <div className={`hidden lg:block transition-all duration-200 overflow-hidden ${
            showFilters ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className="flex flex-wrap items-center gap-2 mb-3 pt-2">
              <div className="flex flex-wrap gap-1">
                <Button
                  variant={activeTab === 'all' ? 'default' : 'outline'}
                  size="sm"
                  className="h-7 text-xs px-2"
                  onClick={() => handleTabChange('all')}
                >
                  All ({stats.total})
                </Button>
                <Button
                  variant={activeTab === 'Video' ? 'default' : 'outline'}
                  size="sm"
                  className="h-7 text-xs px-2"
                  onClick={() => handleTabChange('Video')}
                >
                  <Video className="h-3 w-3 mr-1" />
                  Videos ({stats.videos})
                </Button>
                <Button
                  variant={activeTab === 'Place' ? 'default' : 'outline'}
                  size="sm"
                  className="h-7 text-xs px-2"
                  onClick={() => handleTabChange('Place')}
                >
                  <MapPin className="h-3 w-3 mr-1" />
                  Places ({stats.places})
                </Button>
                <Button
                  variant={activeTab === 'Itinerary' ? 'default' : 'outline'}
                  size="sm"
                  className="h-7 text-xs px-2"
                  onClick={() => handleTabChange('Itinerary')}
                >
                  <Calendar className="h-3 w-3 mr-1" />
                  Trips ({stats.itineraries})
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block w-48 flex-shrink-0">
            <div className="sticky top-4 space-y-4">
              <CollectionManager
                collections={collections}
                activeCollection={activeCollection}
                onCollectionSelect={handleCollectionSelect}
                compact={true}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Active Collection Header - Mobile Optimized */}
            {activeCollection && (
              <div className="mb-3 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <h2 className="font-semibold text-sm truncate">
                      {collections.find(col => col._id === activeCollection)?.name}
                    </h2>
                    <p className="text-muted-foreground text-xs">
                      {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
                      {searchQuery && ` • Searching: "${searchQuery}"`}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCollectionSelect(null)}
                    className="h-7 text-xs flex-shrink-0 ml-2"
                  >
                    Show All
                  </Button>
                </div>
              </div>
            )}

            {/* Results Header - Mobile Optimized */}
            {!loading && filteredItems.length > 0 && (
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
                    {stats.total !== filteredItems.length && ` of ${stats.total}`}
                  </span>
                  {searchQuery && (
                    <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">
                      "{searchQuery}"
                    </span>
                  )}
                </div>
                
                {/* Mobile Collection Button */}
                <div className="lg:hidden">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowMobileFilters(true)}
                    className="h-7 text-xs"
                  >
                    <ChevronDown className="h-3 w-3 mr-1" />
                    Collections
                  </Button>
                </div>
              </div>
            )}

            {/* Results */}
            {loading ? (
              renderSkeletons()
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-8 sm:py-12 px-4">
                <Bookmark className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground mx-auto mb-3 sm:mb-4 opacity-50" />
                <h3 className="text-base font-semibold mb-2">No saved items found</h3>
                <p className="text-muted-foreground text-sm mb-4 max-w-sm mx-auto">
                  {searchQuery 
                    ? `No items match "${searchQuery}". Try different keywords.`
                    : activeCollection
                    ? 'This collection is empty. Add some items to get started.'
                    : "Save videos, places, and itineraries you'd like to revisit later."
                  }
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  {!searchQuery && !activeCollection && (
                    <Link to="/" className="flex justify-center">
                      <Button size="sm">Start Exploring</Button>
                    </Link>
                  )}
                  {(searchQuery || activeCollection) && (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={clearAllFilters}
                    >
                      Clear All Filters
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <>
                {/* Items Grid/List - Mobile Optimized */}
                <div className={viewMode === 'grid' 
                  ? "grid gap-3 grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3" 
                  : "space-y-3"
                }>
                  {filteredItems.map(item => (
                    <SaveItemCard
                      key={item._id}
                      item={item}
                      collections={collections}
                      onRemove={handleRemoveItem}
                      viewMode={viewMode}
                      compact={true}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Mobile Filters Overlay */}
        {showMobileFilters && (
          <>
            {/* Backdrop */}
            <div 
              className="lg:hidden fixed inset-0 bg-black/50 z-40 animate-in fade-in-0"
              onClick={() => setShowMobileFilters(false)}
            />
            
            {/* Side Panel */}
            <div className="lg:hidden fixed right-0 top-0 bottom-0 w-80 max-w-full bg-background z-50 overflow-y-auto animate-in slide-in-from-right-0 duration-300">
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-lg">Filters</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowMobileFilters(false)}
                    className="h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                
                {/* Collections */}
                <div className="mb-6">
                  <h4 className="font-medium text-sm mb-3 text-muted-foreground uppercase tracking-wide">Collections</h4>
                  <CollectionManager
                    collections={collections}
                    activeCollection={activeCollection}
                    onCollectionSelect={handleCollectionSelect}
                    compact={true}
                  />
                </div>

                {/* Type Filters */}
                <div>
                  <h4 className="font-medium text-sm mb-3 text-muted-foreground uppercase tracking-wide">Filter by Type</h4>
                  <div className="space-y-1">
                    <Button
                      variant={activeTab === 'all' ? 'default' : 'outline'}
                      size="sm"
                      className="w-full justify-start h-9"
                      onClick={() => {
                        handleTabChange('all');
                        setShowMobileFilters(false);
                      }}
                    >
                      <Bookmark className="h-4 w-4 mr-2" />
                      All Items ({stats.total})
                    </Button>
                    <Button
                      variant={activeTab === 'Video' ? 'default' : 'outline'}
                      size="sm"
                      className="w-full justify-start h-9"
                      onClick={() => {
                        handleTabChange('Video');
                        setShowMobileFilters(false);
                      }}
                    >
                      <Video className="h-4 w-4 mr-2" />
                      Videos ({stats.videos})
                    </Button>
                    <Button
                      variant={activeTab === 'Place' ? 'default' : 'outline'}
                      size="sm"
                      className="w-full justify-start h-9"
                      onClick={() => {
                        handleTabChange('Place');
                        setShowMobileFilters(false);
                      }}
                    >
                      <MapPin className="h-4 w-4 mr-2" />
                      Places ({stats.places})
                    </Button>
                    <Button
                      variant={activeTab === 'Itinerary' ? 'default' : 'outline'}
                      size="sm"
                      className="w-full justify-start h-9"
                      onClick={() => {
                        handleTabChange('Itinerary');
                        setShowMobileFilters(false);
                      }}
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Trips ({stats.itineraries})
                    </Button>
                  </div>
                </div>

                {/* Clear Filters Button */}
                {hasActiveFilters && (
                  <div className="mt-6 pt-4 border-t">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full h-9"
                      onClick={() => {
                        clearAllFilters();
                        setShowMobileFilters(false);
                      }}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Clear All Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}