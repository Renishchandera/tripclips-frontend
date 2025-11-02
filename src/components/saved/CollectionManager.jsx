// src/components/saved/CollectionManager.jsx - IMPROVED STATE MANAGEMENT
import { useState, useRef, useEffect } from 'react';
import { Plus, Folder, MoreVertical, Trash2, Edit3, X, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { saveService } from '../services/saveService';
import { toast } from 'sonner';

export default function CollectionManager({ 
  collections, 
  activeCollection, 
  onCollectionSelect,
  onCollectionsUpdate 
}) {
  const [isCreating, setIsCreating] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [editingCollection, setEditingCollection] = useState(null);
  const [editName, setEditName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [localCollections, setLocalCollections] = useState(collections);
  
  const createInputRef = useRef(null);
  const editInputRef = useRef(null);

  // Sync local collections with props
  useEffect(() => {
    setLocalCollections(collections);
  }, [collections]);

  // Focus management for inputs
  useEffect(() => {
    if (isCreating && createInputRef.current) {
      createInputRef.current.focus();
    }
  }, [isCreating]);

  useEffect(() => {
    if (editingCollection && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [editingCollection]);

  const handleCreateCollection = async () => {
    if (!newCollectionName.trim()) {
      toast.error('Please enter a collection name');
      return;
    }

    if (newCollectionName.length > 50) {
      toast.error('Collection name must be less than 50 characters');
      return;
    }

    setIsLoading(true);
    try {
      const newCollection = await saveService.createCollection({
        name: newCollectionName.trim(),
        description: ''
      });
      
      // Update local state immediately
      setLocalCollections(prev => [...prev, {
        ...newCollection,
        savesCount: 0 // New collection starts with 0 items
      }]);
      
      setNewCollectionName('');
      setIsCreating(false);
      toast.success(`"${newCollectionName.trim()}" collection created!`);
      
      // Notify parent of update
      onCollectionsUpdate?.();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create collection');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteCollection = async (collectionId, collectionName) => {
    if (!confirm(`Delete "${collectionName}"? All saved items in this collection will be removed.`)) return;

    try {
      await saveService.deleteCollection(collectionId);
      
      // Update local state immediately
      setLocalCollections(prev => prev.filter(col => col._id !== collectionId));
      
      if (activeCollection === collectionId) {
        onCollectionSelect(null);
      }
      
      toast.success(`"${collectionName}" deleted`);
      
      // Notify parent of update
      onCollectionsUpdate?.();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete collection');
    }
  };

  const handleUpdateCollection = async (collectionId, currentName) => {
    if (!editName.trim()) {
      toast.error('Please enter a collection name');
      return;
    }

    if (editName.length > 50) {
      toast.error('Collection name must be less than 50 characters');
      return;
    }

    if (editName.trim() === currentName) {
      setEditingCollection(null);
      setEditName('');
      return;
    }

    try {
      const updatedCollection = await saveService.updateCollection(collectionId, {
        name: editName.trim()
      });
      
      // Update local state immediately
      setLocalCollections(prev => 
        prev.map(col => 
          col._id === collectionId 
            ? { ...col, name: editName.trim() }
            : col
        )
      );
      
      setEditingCollection(null);
      setEditName('');
      toast.success('Collection updated');
      
      // Notify parent of update
      onCollectionsUpdate?.();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update collection');
    }
  };

  const cancelCreate = () => {
    setIsCreating(false);
    setNewCollectionName('');
  };

  const cancelEdit = () => {
    setEditingCollection(null);
    setEditName('');
  };

  // Calculate total saved items across all collections
  const totalSavedItems = localCollections.reduce((sum, col) => sum + (col.savesCount || 0), 0);

  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm text-foreground">Collections</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsCreating(true)}
          disabled={isCreating}
          className="h-7 text-xs"
        >
          <Plus className="h-3.5 w-3.5 mr-1" />
          New
        </Button>
      </div>

      {/* Create Collection Input */}
      {isCreating && (
        <div className="flex gap-2 p-2 bg-muted/50 rounded-lg border">
          <Input
            ref={createInputRef}
            value={newCollectionName}
            onChange={(e) => setNewCollectionName(e.target.value)}
            placeholder="Collection name..."
            className="h-7 text-sm flex-1"
            maxLength={50}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreateCollection();
              if (e.key === 'Escape') cancelCreate();
            }}
          />
          <div className="flex gap-1">
            <Button 
              size="sm" 
              className="h-7 w-7 p-0" 
              onClick={handleCreateCollection}
              disabled={isLoading || !newCollectionName.trim()}
            >
              <Check className="h-3.5 w-3.5" />
            </Button>
            <Button 
              size="sm" 
              variant="outline" 
              className="h-7 w-7 p-0" 
              onClick={cancelCreate}
              disabled={isLoading}
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Collections List */}
      <div className="space-y-1 max-h-64 overflow-y-auto">
        {/* All Items - Always visible */}
        <div
          className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 text-sm border ${
            !activeCollection 
              ? 'bg-primary border-primary text-primary-foreground shadow-sm' 
              : 'border-transparent hover:bg-muted/50 hover:border-muted-foreground/20'
          }`}
          onClick={() => onCollectionSelect(null)}
        >
          <Folder className="h-4 w-4 flex-shrink-0" />
          <span className="font-medium flex-1 truncate">All Saved Items</span>
          <Badge 
            variant={!activeCollection ? "secondary" : "outline"} 
            className="text-xs h-5 min-w-[20px] flex-shrink-0"
          >
            {totalSavedItems}
          </Badge>
        </div>

        {/* User Collections */}
        {localCollections.map(collection => (
          <div
            key={collection._id}
            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-all duration-200 text-sm border group ${
              activeCollection === collection._id 
                ? 'bg-primary border-primary text-primary-foreground shadow-sm' 
                : 'border-transparent hover:bg-muted/50 hover:border-muted-foreground/20'
            }`}
            onClick={() => !editingCollection && onCollectionSelect(collection._id)}
          >
            <Folder className="h-4 w-4 flex-shrink-0" />
            
            {editingCollection === collection._id ? (
              <div className="flex items-center gap-2 flex-1">
                <Input
                  ref={editInputRef}
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="h-7 text-sm flex-1"
                  maxLength={50}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleUpdateCollection(collection._id, collection.name);
                    if (e.key === 'Escape') cancelEdit();
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
                <div className="flex gap-1 flex-shrink-0">
                  <Button 
                    size="sm" 
                    className="h-7 w-7 p-0" 
                    onClick={() => handleUpdateCollection(collection._id, collection.name)}
                    disabled={!editName.trim()}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="h-7 w-7 p-0" 
                    onClick={cancelEdit}
                  >
                    <X className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <span className="font-medium flex-1 truncate" title={collection.name}>
                  {collection.name}
                </span>
                <Badge 
                  variant={activeCollection === collection._id ? "secondary" : "outline"} 
                  className="text-xs h-5 min-w-[20px] flex-shrink-0"
                >
                  {collection.savesCount || 0}
                </Badge>
              </>
            )}

            {/* Actions Menu - Only show when not editing */}
            {editingCollection !== collection._id && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className={`h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ${
                      activeCollection === collection._id 
                        ? 'text-primary-foreground hover:bg-primary-foreground/20' 
                        : 'hover:bg-muted'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <MoreVertical className="h-3.5 w-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-40 text-sm">
                  <DropdownMenuItem 
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingCollection(collection._id);
                      setEditName(collection.name);
                    }}
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    Rename
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCollection(collection._id, collection.name);
                    }}
                    className="text-destructive focus:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        ))}

        {/* Empty State */}
        {localCollections.length === 0 && !isCreating && (
          <div className="text-center py-6 text-muted-foreground">
            <Folder className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No collections yet</p>
            <p className="text-xs">Create your first collection to organize saved places</p>
          </div>
        )}
      </div>
    </div>
  );
}