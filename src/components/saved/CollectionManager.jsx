// src/components/saved/CollectionManager.jsx
import { useState } from 'react';
import { Plus, Folder, MoreVertical, Trash2, Edit3 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent } from '../ui/card';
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

  const handleCreateCollection = async () => {
    if (!newCollectionName.trim()) return;

    try {
      const response = await saveService.createCollection({
        name: newCollectionName.trim(),
        description: ''
      });
      
      onCollectionsUpdate([...collections, response.data.data]);
      setNewCollectionName('');
      setIsCreating(false);
      toast.success('Collection created!');
    } catch (error) {
      toast.error('Failed to create collection');
    }
  };

  const handleDeleteCollection = async (collectionId) => {
    if (!confirm('Are you sure you want to delete this collection? All saved items in it will be removed.')) return;

    try {
      await saveService.deleteCollection(collectionId);
      const updatedCollections = collections.filter(col => col._id !== collectionId);
      onCollectionsUpdate(updatedCollections);
      
      if (activeCollection === collectionId) {
        onCollectionSelect(null);
      }
      
      toast.success('Collection deleted');
    } catch (error) {
      toast.error('Failed to delete collection');
    }
  };

  const handleUpdateCollection = async (collectionId) => {
    if (!editName.trim()) return;

    try {
      const response = await saveService.updateCollection(collectionId, {
        name: editName.trim()
      });
      
      const updatedCollections = collections.map(col =>
        col._id === collectionId ? response.data.data : col
      );
      
      onCollectionsUpdate(updatedCollections);
      setEditingCollection(null);
      setEditName('');
      toast.success('Collection updated');
    } catch (error) {
      toast.error('Failed to update collection');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-sm">Collections</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsCreating(true)}
          className="h-8"
        >
          <Plus className="h-4 w-4 mr-1" />
          New
        </Button>
      </div>

      {/* Create Collection Input */}
      {isCreating && (
        <div className="flex gap-2">
          <Input
            value={newCollectionName}
            onChange={(e) => setNewCollectionName(e.target.value)}
            placeholder="Collection name"
            className="h-8 text-sm"
            autoFocus
            onKeyPress={(e) => e.key === 'Enter' && handleCreateCollection()}
          />
          <Button size="sm" onClick={handleCreateCollection}>Create</Button>
          <Button variant="outline" size="sm" onClick={() => setIsCreating(false)}>
            Cancel
          </Button>
        </div>
      )}

      {/* Collections List */}
      <div className="space-y-1">
        {/* All Items */}
        <div
          className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
            !activeCollection 
              ? 'bg-primary text-primary-foreground' 
              : 'hover:bg-muted'
          }`}
          onClick={() => onCollectionSelect(null)}
        >
          <Folder className="h-4 w-4" />
          <span className="text-sm font-medium flex-grow">All Saved Items</span>
          <Badge variant="secondary" className="text-xs">
            {collections.reduce((sum, col) => sum + col.savesCount, 0)}
          </Badge>
        </div>

        {/* User Collections */}
        {collections.map(collection => (
          <div
            key={collection._id}
            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors group ${
              activeCollection === collection._id 
                ? 'bg-primary text-primary-foreground' 
                : 'hover:bg-muted'
            }`}
            onClick={() => onCollectionSelect(collection._id)}
          >
            <Folder className="h-4 w-4" />
            
            {editingCollection === collection._id ? (
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="h-6 text-sm flex-grow"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && handleUpdateCollection(collection._id)}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <>
                <span className="text-sm font-medium flex-grow line-clamp-1">
                  {collection.name}
                </span>
                <Badge variant="secondary" className="text-xs">
                  {collection.savesCount}
                </Badge>
              </>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={`h-6 w-6 opacity-0 group-hover:opacity-100 ${
                    activeCollection === collection._id ? 'text-primary-foreground' : ''
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => {
                  setEditingCollection(collection._id);
                  setEditName(collection.name);
                }}>
                  <Edit3 className="h-4 w-4 mr-2" />
                  Rename
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => handleDeleteCollection(collection._id)}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}
      </div>
    </div>
  );
}