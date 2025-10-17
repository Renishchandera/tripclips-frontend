// src/components/pages/SavedPage.jsx
import { useState, useMemo } from 'react';
import { Bookmark, Video, MapPin, Calendar, Grid3X3, List, Search } from 'lucide-react';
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
                 entity.description?.toLowerCase().includes(searchLower);
        case 'Place':
          return entity.name?.toLowerCase().includes(searchLower) ||
                 entity.description?.toLowerCase().includes(searchLower) ||
                 entity.address?.formatted?.toLowerCase().includes(searchLower);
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
  };

  const handleRemoveItem = (saveId) => {
    removeSavedItem(saveId);
  };

  // Loading skeleton
  const renderSkeletons = () => (
    <div className={viewMode === 'grid' ? "grid gap-3 sm:grid-cols-2" : "space-y-2"}>
      {[...Array(8)].map((_, i) => (
        viewMode === 'grid' ? (
          <div key={i} className="flex gap-2 p-2 border rounded-lg">
            <Skeleton className="w-24 h-16 rounded-md" />
            <div className="flex-grow space-y-1.5">
              <Skeleton className="h-3.5 w-4/5" />
              <Skeleton className="h-3 w-3/5" />
              <Skeleton className="h-2.5 w-1/4" />
            </div>
          </div>
        ) : (
          <div key={i} className="flex gap-2 p-2 border rounded-lg">
            <Skeleton className="w-24 h-16 rounded-md" />
            <div className="flex-grow space-y-1.5">
              <Skeleton className="h-3.5 w-4/5" />
              <Skeleton className="h-3 w-3/5" />
              <Skeleton className="h-2.5 w-1/4" />
            </div>
          </div>
        )
      ))}
    </div>
  );

  if (error && !loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center py-8 text-center">
        <Bookmark className="h-12 w-12 text-muted-foreground mb-3" />
        <h2 className="text-lg font-semibold mb-2">Failed to load saved items</h2>
        <p className="text-muted-foreground mb-3 max-w-md text-sm">{error}</p>
        <Button size="sm" onClick={refresh}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Compact Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Bookmark className="h-6 w-6 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-foreground">Saved Items</h1>
                <p className="text-muted-foreground text-xs hidden sm:block">
                  Your personal collection
                </p>
              </div>
            </div>
            
            {/* View Mode Toggle - Compact */}
            <div className="flex items-center gap-1">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
                className="h-7 w-7 p-0"
              >
                <Grid3X3 className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
                className="h-7 w-7 p-0"
              >
                <List className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          {/* Compact Stats */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            <div className="bg-card border rounded p-2 text-center">
              <div className="text-sm font-bold text-primary">{stats.total}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
            <div className="bg-card border rounded p-2 text-center">
              <div className="text-sm font-bold text-blue-500">{stats.videos}</div>
              <div className="text-xs text-muted-foreground">Videos</div>
            </div>
            <div className="bg-card border rounded p-2 text-center">
              <div className="text-sm font-bold text-green-500">{stats.places}</div>
              <div className="text-xs text-muted-foreground">Places</div>
            </div>
            <div className="bg-card border rounded p-2 text-center">
              <div className="text-sm font-bold text-purple-500">{stats.itineraries}</div>
              <div className="text-xs text-muted-foreground">Trips</div>
            </div>
          </div>

          {/* Compact Search */}
          <div className="relative max-w-sm">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground h-3.5 w-3.5" />
            <Input
              placeholder="Search saved items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 h-8 text-sm"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-4">
          {/* Compact Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4 space-y-4">
              <CollectionManager
                collections={collections}
                activeCollection={activeCollection}
                onCollectionSelect={handleCollectionSelect}
              />

              {/* Compact Quick Filters */}
              <div className="space-y-2">
                <h3 className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">Filter by Type</h3>
                <div className="space-y-1">
                  <Button
                    variant={activeTab === 'all' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start h-7 text-xs"
                    onClick={() => setActiveTab('all')}
                  >
                    <Bookmark className="h-3 w-3 mr-2" />
                    All Items
                  </Button>
                  <Button
                    variant={activeTab === 'Video' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start h-7 text-xs"
                    onClick={() => setActiveTab('Video')}
                  >
                    <Video className="h-3 w-3 mr-2" />
                    Videos
                  </Button>
                  <Button
                    variant={activeTab === 'Place' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start h-7 text-xs"
                    onClick={() => setActiveTab('Place')}
                  >
                    <MapPin className="h-3 w-3 mr-2" />
                    Places
                  </Button>
                  <Button
                    variant={activeTab === 'Itinerary' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start h-7 text-xs"
                    onClick={() => setActiveTab('Itinerary')}
                  >
                    <Calendar className="h-3 w-3 mr-2" />
                    Itineraries
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Active Collection Info - Compact */}
            {activeCollection && (
              <div className="mb-4 p-3 bg-primary/5 rounded border">
                <h2 className="font-semibold text-sm">
                  {collections.find(col => col._id === activeCollection)?.name}
                </h2>
                <p className="text-muted-foreground text-xs">
                  {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
                </p>
              </div>
            )}

            {/* Results */}
            {loading ? (
              renderSkeletons()
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-8">
                <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                <h3 className="text-base font-semibold mb-1">No saved items found</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  {searchQuery 
                    ? 'No items match your search.'
                    : activeCollection
                    ? 'This collection is empty.'
                    : "You haven't saved any items yet."
                  }
                </p>
                {!searchQuery && (
                  <Link to="/">
                    <Button size="sm">Start Exploring</Button>
                  </Link>
                )}
              </div>
            ) : (
              <>
                {/* Results Count */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">
                    {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
                  </span>
                </div>

                {/* Items Grid/List */}
                <div className={viewMode === 'grid' 
                  ? "grid gap-3 sm:grid-cols-2" 
                  : "space-y-2"
                }>
                  {filteredItems.map(item => (
                    <SaveItemCard
                      key={item._id}
                      item={item}
                      collections={collections}
                      onRemove={handleRemoveItem}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}