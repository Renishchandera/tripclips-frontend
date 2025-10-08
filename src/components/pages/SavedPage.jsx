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
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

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
    setActiveTab('all'); // Reset tab when switching collections
    if (collectionId) {
      fetchCollectionItems(collectionId);
    } else {
      fetchSavedItems();
    }
  };

  const handleRemoveItem = (saveId) => {
    removeSavedItem(saveId);
  };

  const handleUpdateItem = (saveId, updates) => {
    // Update local state if needed
    setSavedItems(prev => 
      prev.map(item => 
        item._id === saveId ? { ...item, ...updates } : item
      )
    );
  };

  const handleCollectionsUpdate = (newCollections) => {
    // Update collections state
    setCollections(newCollections);
  };

  // Loading skeleton
  const renderSkeletons = () => (
    <div className={viewMode === 'grid' ? "grid gap-4 md:grid-cols-2" : "space-y-3"}>
      {[...Array(6)].map((_, i) => (
        viewMode === 'grid' ? (
          <div key={i} className="flex gap-3 p-3 border rounded-lg">
            <Skeleton className="w-32 h-20 rounded-lg" />
            <div className="flex-grow space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-3 w-1/4" />
            </div>
          </div>
        ) : (
          <div key={i} className="flex gap-3 p-3 border rounded-lg">
            <Skeleton className="w-32 h-20 rounded-lg" />
            <div className="flex-grow space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
              <Skeleton className="h-3 w-1/4" />
            </div>
          </div>
        )
      ))}
    </div>
  );

  if (error && !loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center py-12 text-center">
        <Bookmark className="h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-xl font-semibold mb-2">Failed to load saved items</h2>
        <p className="text-muted-foreground mb-4 max-w-md">{error}</p>
        <Button onClick={refresh}>Try Again</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <Bookmark className="h-8 w-8 text-primary" />
                Saved Items
              </h1>
              <p className="text-muted-foreground mt-1">
                Your personal collection of videos, places, and itineraries
              </p>
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('grid')}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="icon"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">{stats.total}</div>
              <div className="text-sm text-muted-foreground">Total Saved</div>
            </div>
            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-blue-500">{stats.videos}</div>
              <div className="text-sm text-muted-foreground">Videos</div>
            </div>
            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-green-500">{stats.places}</div>
              <div className="text-sm text-muted-foreground">Places</div>
            </div>
            <div className="bg-card border rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-purple-500">{stats.itineraries}</div>
              <div className="text-sm text-muted-foreground">Itineraries</div>
            </div>
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search in saved items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar - Collections */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-6">
              <CollectionManager
                collections={collections}
                activeCollection={activeCollection}
                onCollectionSelect={handleCollectionSelect}
                onCollectionsUpdate={handleCollectionsUpdate}
              />

              {/* Quick Filters */}
              <div className="space-y-3">
                <h3 className="font-semibold text-sm">Filter by Type</h3>
                <div className="space-y-1">
                  <Button
                    variant={activeTab === 'all' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => setActiveTab('all')}
                  >
                    <Bookmark className="h-4 w-4 mr-2" />
                    All Items
                  </Button>
                  <Button
                    variant={activeTab === 'Video' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => setActiveTab('Video')}
                  >
                    <Video className="h-4 w-4 mr-2" />
                    Videos
                  </Button>
                  <Button
                    variant={activeTab === 'Place' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => setActiveTab('Place')}
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Places
                  </Button>
                  <Button
                    variant={activeTab === 'Itinerary' ? 'default' : 'outline'}
                    size="sm"
                    className="w-full justify-start"
                    onClick={() => setActiveTab('Itinerary')}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Itineraries
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Active Collection Info */}
            {activeCollection && (
              <div className="mb-6 p-4 bg-primary/5 rounded-lg border">
                <h2 className="font-semibold text-lg">
                  {collections.find(col => col._id === activeCollection)?.name}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} in this collection
                </p>
              </div>
            )}

            {/* Results */}
            {loading ? (
              renderSkeletons()
            ) : filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <Bookmark className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No saved items found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery 
                    ? 'No items match your search. Try different keywords.'
                    : activeCollection
                    ? 'This collection is empty. Start adding items!'
                    : "You haven't saved any items yet. Start exploring and save what you love!"
                  }
                </p>
                {!searchQuery && (
                  <Link to="/">
                    <Button>Start Exploring</Button>
                    
                  </Link>
                )}
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredItems.map(item => (
                  <SaveItemCard
                    key={item._id}
                    item={item}
                    collections={collections}
                    onRemove={handleRemoveItem}
                    onUpdate={handleUpdateItem}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredItems.map(item => (
                  <SaveItemCard
                    key={item._id}
                    item={item}
                    collections={collections}
                    onRemove={handleRemoveItem}
                    onUpdate={handleUpdateItem}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}