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
  const { saveEntity, unsaveEntity, loading: saveLoading } = useSave();
  const inputRef = useRef(null);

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

      await saveEntity(saveData);
      
      // Update local state
      const newSave = {
        _id: Date.now().toString(),
        collection: { _id: collectionId },
        ...saveData
      };
      setSavedStatus(prev => [...prev, newSave]);
      
      toast.success('Saved successfully!');
    } catch (error) {
      // Error is handled in the useSave hook
    }
  };

  const handleUnsave = async (saveId) => {
    try {
      await unsaveEntity(saveId);
      setSavedStatus(prev => prev.filter(save => save._id !== saveId));
      toast.success('Removed from collection');
    } catch (error) {
      // Error is handled in the useSave hook
    }
  };

  const handleCreateCollectionAndSave = async (e) => {
    e.preventDefault(); // Prevent default form behavior
    e.stopPropagation(); // Stop event propagation
    
    if (!newCollectionName.trim()) return;

    try {
      const collectionResponse = await saveService.createCollection({
        name: newCollectionName.trim(),
        description: ''
      });

      const newCollection = collectionResponse.data.data;
      setCollections(prev => [...prev, newCollection]);
      setNewCollectionName('');
      setIsCreatingCollection(false);

      // Now save to the new collection
      await handleSaveToCollection(newCollection._id);
    } catch (error) {
      toast.error('Failed to create collection');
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
          className={`flex items-center gap-2 ${className} ${
            isSaved ? 'bg-secondary hover:bg-primary/90 hover:text-secondary' : ''
          }`}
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
      
      <DropdownMenuContent align="end" className="w-64" onCloseAutoFocus={(e) => {
        // Prevent closing when interacting with form elements
        if (isCreatingCollection) {
          e.preventDefault();
        }
      }}>
        <DropdownMenuLabel className="flex items-center gap-2 py-2">
          <span className="text-lg">{icon}</span>
          <span className="font-semibold text-sm">{label}</span>
        </DropdownMenuLabel>
        
        <DropdownMenuSeparator />

        {/* Quick Save to Default */}
        <DropdownMenuItem 
          onClick={(e) => {
            e.preventDefault();
            handleSaveToCollection();
          }}
          className="flex items-center gap-2 cursor-pointer py-2"
        >
          <Plus className="h-4 w-4" />
          <div className="flex flex-col">
            <span className="font-medium text-sm">Quick Save</span>
            <span className="text-xs text-muted-foreground">
              Save to default collection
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
                onSelect={(e) => e.preventDefault()} // Prevent dropdown close
                onClick={(e) => {
                  e.preventDefault();
                  isSavedInThisCollection 
                    ? handleUnsave(saveItem._id)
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
          <div className="p-2 space-y-2" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleCreateCollectionAndSave}>
              <Input
                ref={inputRef}
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                placeholder="Collection name"
                className="h-8 text-sm"
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    handleCancelCreateCollection(e);
                  }
                }}
              />
              <div className="flex gap-1 mt-2">
                <Button 
                  type="submit"
                  size="sm" 
                  className="flex-1 h-7 text-xs"
                  disabled={!newCollectionName.trim()}
                >
                  Create & Save
                </Button>
                <Button 
                  type="button"
                  variant="outline" 
                  size="sm" 
                  onClick={handleCancelCreateCollection}
                  className="h-7 text-xs"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        ) : (
          <DropdownMenuItem 
            onSelect={(e) => e.preventDefault()} // Prevent dropdown close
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