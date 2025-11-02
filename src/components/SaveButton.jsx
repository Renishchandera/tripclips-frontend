// src/components/SaveButton.jsx
import { useState, useEffect, useRef } from 'react';
import { Bookmark, Plus, Folder, Check, ChevronDown, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel
} from './ui/dropdown-menu';
import { Input } from './ui/input';
import { saveService } from './services/saveService';
import { useSave } from './hooks/useSave';
import { toast } from 'sonner';

export default function SaveButton({ 
  entityType, 
  entityId, 
  entityData, 
  variant = "outline", 
  size = "default",
  showLabel = true,
  className = "" 
}) {
  const [collections, setCollections] = useState([]);
  const [savedStatus, setSavedStatus] = useState([]);
  const [isChecking, setIsChecking] = useState(false);
  const [isCreatingCollection, setIsCreatingCollection] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [isCreatingLoading, setIsCreatingLoading] = useState(false);
  const { saveEntity, unsaveEntity, loading: saveLoading } = useSave();
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Check if entity is already saved
  useEffect(() => {
    const checkSavedStatus = async () => {
      if (!entityId || !entityType) return;
      
      try {
        setIsChecking(true);
        const response = await saveService.checkSavedStatus(entityType, entityId);
        setSavedStatus(response.data.data?.saves || []);
      } catch (error) {
        console.error('Error checking saved status:', error);
      } finally {
        setIsChecking(false);
      }
    };

    checkSavedStatus();
  }, [entityType, entityId]);

  // Fetch user collections
  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await saveService.getUserCollections();
        setCollections(response.data.data || []);
      } catch (error) {
        console.error('Error fetching collections:', error);
      }
    };

    fetchCollections();
  }, []);

  // Focus input when creating collection
  useEffect(() => {
    if (isCreatingCollection && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isCreatingCollection]);

  const handleSaveToCollection = async (collectionId = null) => {
    try {
      const saveData = {
        entityType,
        entityId,
        collectionId,
        note: ''
      };

      const savedItem = await saveEntity(saveData);
      
      // Update local state immediately
      const newSave = {
        _id: savedItem._id || Date.now().toString(),
        collection: collectionId ? { _id: collectionId } : null,
        ...saveData
      };
      setSavedStatus(prev => [...prev, newSave]);
      
      // Update collection count immediately
      if (collectionId) {
        setCollections(prev => 
          prev.map(col => 
            col._id === collectionId 
              ? { ...col, savesCount: (col.savesCount || 0) + 1 }
              : col
          )
        );
      }
      
      toast.success('Saved successfully!');
    } catch (error) {
      // Error is handled in the useSave hook
    }
  };

  const handleUnsave = async (saveId, collectionId = null) => {
    try {
      await unsaveEntity(saveId);
      
      // Update local state immediately
      setSavedStatus(prev => prev.filter(save => save._id !== saveId));
      
      // Update collection count immediately
      if (collectionId) {
        setCollections(prev => 
          prev.map(col => 
            col._id === collectionId 
              ? { ...col, savesCount: Math.max(0, (col.savesCount || 0) - 1) }
              : col
          )
        );
      }
      
      toast.success('Removed from collection');
    } catch (error) {
      // Error is handled in the useSave hook
    }
  };

  const handleCreateCollectionAndSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!newCollectionName.trim()) {
      toast.error('Please enter a collection name');
      return;
    }

    if (newCollectionName.length > 50) {
      toast.error('Collection name must be less than 50 characters');
      return;
    }

    setIsCreatingLoading(true);
    try {
      const collectionResponse = await saveService.createCollection({
        name: newCollectionName.trim(),
        description: ''
      });

      const newCollection = collectionResponse.data.data;
      
      // Update local state immediately
      setCollections(prev => [...prev, { ...newCollection, savesCount: 0 }]);
      setNewCollectionName('');
      setIsCreatingCollection(false);

      // Now save to the new collection
      await handleSaveToCollection(newCollection._id);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create collection');
    } finally {
      setIsCreatingLoading(false);
    }
  };

  const handleCreateCollectionClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsCreatingCollection(true);
  };

  const handleCancelCreateCollection = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsCreatingCollection(false);
    setNewCollectionName('');
  };

  const handleQuickSave = async (e) => {
    e.preventDefault();
    
    // If already saved in any collection, unsave from all
    if (isSaved) {
      const savePromises = savedStatus.map(save => 
        handleUnsave(save._id, save.collection?._id)
      );
      await Promise.all(savePromises);
    } else {
      // Save to default (no collection)
      await handleSaveToCollection();
    }
  };

  // Handle form submission and prevent dropdown close
  const handleFormSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleCreateCollectionAndSave(e);
  };

  // Handle input key events
  const handleInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      handleCreateCollectionAndSave(e);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      handleCancelCreateCollection(e);
    }
    
    // Prevent dropdown keyboard navigation when input is focused
    e.stopPropagation();
  };

  // Handle input focus to prevent dropdown keyboard navigation
  const handleInputFocus = (e) => {
    e.stopPropagation();
  };

  // Handle input click to prevent dropdown close
  const handleInputClick = (e) => {
    e.stopPropagation();
  };

  const isSaved = savedStatus.length > 0;
  const savedInCollections = savedStatus.map(save => save.collection?._id);

  // Get appropriate icon and text based on entity type
  const getEntityConfig = () => {
    switch (entityType) {
      case 'Video':
        return { icon: '🎬', label: 'Save Video' };
      case 'Place':
        return { icon: '📍', label: 'Save Place' };
      case 'Itinerary':
        return { icon: '🗓️', label: 'Save Itinerary' };
      default:
        return { icon: '📄', label: 'Save' };
    }
  };

  const { icon, label } = getEntityConfig();

  if (isChecking) {
    return (
      <Button variant={variant} size={size} disabled className={className}>
        <Loader2 className="h-4 w-4 animate-spin" />
        {showLabel && <span className="ml-2">Checking...</span>}
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant={variant} 
          size={size}
          className={`flex items-center gap-2 ${className}`}
          disabled={saveLoading}
        >
          {saveLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : isSaved ? (
            <Check className="h-4 w-4" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
          {showLabel && (
            <span>
              {isSaved ? 'Saved' : label}
            </span>
          )}
          <ChevronDown className="h-3 w-3 opacity-70" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent 
        align="end" 
        className="w-64"
        onInteractOutside={(e) => {
          // Don't close when interacting with the form
          if (isCreatingCollection && e.target.closest('form')) {
            e.preventDefault();
          }
        }}
        ref={dropdownRef}
        onKeyDown={(e) => {
          // Prevent dropdown keyboard navigation when creating collection
          if (isCreatingCollection) {
            e.stopPropagation();
          }
        }}
      >
        <DropdownMenuLabel className="flex items-center gap-2 py-2">
          <span className="text-lg">{icon}</span>
          <span className="font-semibold text-sm">{label}</span>
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator />

        {/* Quick Save/Unsave */}
        <DropdownMenuItem 
          onClick={handleQuickSave}
          className="flex items-center gap-2 cursor-pointer py-2"
          onSelect={(e) => e.preventDefault()}
        >
          {isSaved ? (
            <Check className="h-4 w-4 text-primary" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
          <div className="flex flex-col">
            <span className="font-medium text-sm">
              {isSaved ? 'Unsave from all collections' : 'Quick Save'}
            </span>
            <span className="text-xs text-muted-foreground">
              {isSaved ? 'Remove from all collections' : 'Save to default collection'}
            </span>
          </div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Existing Collections */}
        <div className="max-h-48 overflow-y-auto py-1">
          {collections.map(collection => {
            const isSavedInThisCollection = savedInCollections.includes(collection._id);
            const saveItem = savedStatus.find(save => save.collection?._id === collection._id);
            
            return (
              <DropdownMenuItem 
                key={collection._id}
                onSelect={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.preventDefault();
                  isSavedInThisCollection 
                    ? handleUnsave(saveItem._id, collection._id)
                    : handleSaveToCollection(collection._id);
                }}
                className={`flex items-center gap-2 cursor-pointer py-2 ${
                  isSavedInThisCollection ? 'bg-accent' : ''
                }`}
              >
                <Folder className="h-4 w-4" />
                <div className="flex flex-col flex-1 min-w-0">
                  <span className="font-medium text-sm truncate">{collection.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {collection.savesCount || 0} items
                  </span>
                </div>
                {isSavedInThisCollection && (
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                )}
              </DropdownMenuItem>
            );
          })}
        </div>

        {/* Create New Collection */}
        <DropdownMenuSeparator />
        
        {isCreatingCollection ? (
          <div className="p-2 space-y-2">
            <form onSubmit={handleFormSubmit} className="space-y-2">
              <Input
                ref={inputRef}
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                placeholder="Collection name"
                className="h-8 text-sm"
                maxLength={50}
                onKeyDown={handleInputKeyDown}
                onFocus={handleInputFocus}
                onClick={handleInputClick}
                disabled={isCreatingLoading}
              />
              <div className="flex gap-1">
                <Button 
                  type="submit"
                  size="sm" 
                  className="flex-1 h-7 text-xs"
                  disabled={!newCollectionName.trim() || isCreatingLoading}
                >
                  {isCreatingLoading ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    'Create & Save'
                  )}
                </Button>
                <Button 
                  type="button"
                  variant="outline" 
                  size="sm" 
                  onClick={handleCancelCreateCollection}
                  className="h-7 text-xs"
                  disabled={isCreatingLoading}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        ) : (
          <DropdownMenuItem 
            onSelect={(e) => e.preventDefault()}
            onClick={handleCreateCollectionClick}
            className="flex items-center gap-2 cursor-pointer py-2 text-primary"
          >
            <Plus className="h-4 w-4" />
            <span className="font-medium text-sm">Create new collection</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}