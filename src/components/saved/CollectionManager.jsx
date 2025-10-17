// src/components/saved/CollectionManager.jsx - OPTIMIZED VERSION
import { useState } from 'react';
import { Plus, Folder, MoreVertical, Trash2, Edit3 } from 'lucide-react';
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
  onCollectionSelect
}) {
  const [isCreating, setIsCreating] = useState(false);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [editingCollection, setEditingCollection] = useState(null);
  const [editName, setEditName] = useState('');

  const handleCreateCollection = async () => {
    if (!newCollectionName.trim()) return;

    try {
      await saveService.createCollection({
        name: newCollectionName.trim(),
        description: ''
      });
      
      setNewCollectionName('');
      setIsCreating(false);
      toast.success('Collection created!');
    } catch (error) {
      toast.error('Failed to create collection');
    }
  };

  const handleDeleteCollection = async (collectionId) => {
    if (!confirm('Delete this collection? All items in it will be removed.')) return;

    try {
      await saveService.deleteCollection(collectionId);
      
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
      await saveService.updateCollection(collectionId, {
        name: editName.trim()
      });
      
      setEditingCollection(null);
      setEditName('');
      toast.success('Collection updated');
    } catch (error) {
      toast.error('Failed to update collection');
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-xs uppercase tracking-wide text-muted-foreground">Collections</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsCreating(true)}
          className="h-6 text-xs"
        >
          <Plus className="h-3 w-3 mr-1" />
          New
        </Button>
      </div>

      {/* Create Collection Input */}
      {isCreating && (
        <div className="flex gap-1">
          <Input
            value={newCollectionName}
            onChange={(e) => setNewCollectionName(e.target.value)}
            placeholder="Collection name"
            className="h-6 text-xs"
            autoFocus
            onKeyPress={(e) => e.key === 'Enter' && handleCreateCollection()}
          />
          <Button size="sm" className="h-6 text-xs" onClick={handleCreateCollection}>Add</Button>
        </div>
      )}

      {/* Collections List */}
      <div className="space-y-1">
        {/* All Items */}
        <div
          className={`flex items-center gap-1.5 p-1.5 rounded cursor-pointer transition-colors text-xs ${
            !activeCollection 
              ? 'bg-primary text-primary-foreground' 
              : 'hover:bg-muted'
          }`}
          onClick={() => onCollectionSelect(null)}
        >
          <Folder className="h-3.5 w-3.5" />
          <span className="font-medium flex-grow">All Items</span>
          <Badge variant="secondary" className="text-xs h-4 min-w-[20px]">
            {collections.reduce((sum, col) => sum + col.savesCount, 0)}
          </Badge>
        </div>

        {/* User Collections */}
        {collections.map(collection => (
          <div
            key={collection._id}
            className={`flex items-center gap-1.5 p-1.5 rounded cursor-pointer transition-colors group text-xs ${
              activeCollection === collection._id 
                ? 'bg-primary text-primary-foreground' 
                : 'hover:bg-muted'
            }`}
            onClick={() => onCollectionSelect(collection._id)}
          >
            <Folder className="h-3.5 w-3.5" />
            
            {editingCollection === collection._id ? (
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="h-5 text-xs flex-grow"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && handleUpdateCollection(collection._id)}
                onClick={(e) => e.stopPropagation()}
              />
            ) : (
              <>
                <span className="font-medium flex-grow line-clamp-1">
                  {collection.name}
                </span>
                <Badge variant="secondary" className="text-xs h-4 min-w-[20px]">
                  {collection.savesCount}
                </Badge>
              </>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`h-5 w-5 p-0 opacity-0 group-hover:opacity-100 ${
                    activeCollection === collection._id ? 'text-primary-foreground' : ''
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreVertical className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="text-xs">
                <DropdownMenuItem onClick={() => {
                  setEditingCollection(collection._id);
                  setEditName(collection.name);
                }}>
                  <Edit3 className="h-3.5 w-3.5 mr-2" />
                  Rename
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => handleDeleteCollection(collection._id)}
                  className="text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5 mr-2" />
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