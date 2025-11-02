// src/components/saved/SaveItemCard.jsx - FIXED VERSION
import { useState, useCallback } from 'react';
import { Link } from 'react-router';
import { MoreVertical, MapPin, Clock, X, Edit3, FolderOpen, Save, Loader2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '../ui/dropdown-menu';
import { saveService } from "../services/saveService";
import { toast } from 'sonner';

export default function SaveItemCard({ item, collections, onRemove, onUpdate, viewMode = 'grid' }) {
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [note, setNote] = useState(item.note || '');
  const [isMoving, setIsMoving] = useState(false);
  const [isRemoving, setIsRemoving] = useState(false);
  const [isUpdatingNote, setIsUpdatingNote] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [moveDropdownOpen, setMoveDropdownOpen] = useState(false);

  const getEntityUrl = useCallback(() => {
    switch (item.entityType) {
      case 'Video': return `/video/${item.entityId}`;
      case 'Place': return `/places/${item.entityId}`;
      case 'Itinerary': return `/itineraries/${item.entityId}`;
      default: return '#';
    }
  }, [item.entityType, item.entityId]);

  const getEntityIcon = useCallback(() => {
    switch (item.entityType) {
      case 'Video': return '🎬';
      case 'Place': return '📍';
      case 'Itinerary': return '🗓️';
      default: return '📄';
    }
  }, [item.entityType]);

  const handleRemove = async () => {
    setIsRemoving(true);
    try {
      // Only notify parent - let parent handle the API call
      onRemove(item._id);
      setDropdownOpen(false);
    } catch (error) {
      console.error('Remove error:', error);
      toast.error('Failed to remove item');
    } finally {
      setIsRemoving(false);
    }
  };

  const handleUpdateNote = async () => {
    if (!note.trim() && item.note) {
      // If note is empty and there was a previous note, delete it
      await handleDeleteNote();
      return;
    }
    
    if (note === item.note) {
      setIsEditingNote(false);
      return;
    }

    setIsUpdatingNote(true);
    try {
      const response = await saveService.updateSaveNote(item._id, note.trim());
      
      if (response.status >= 200 && response.status < 300) {
        // Update local state immediately
        onUpdate(item._id, { note: note.trim() });
        setIsEditingNote(false);
        toast.success('Note updated');
      } else {
        throw new Error(response.data?.message || 'Failed to update note');
      }
    } catch (error) {
      console.error('Update note error:', error);
      toast.error(error.response?.data?.message || 'Failed to update note');
    } finally {
      setIsUpdatingNote(false);
    }
  };

  const handleDeleteNote = async () => {
    setIsUpdatingNote(true);
    try {
      const response = await saveService.updateSaveNote(item._id, '');
      
      if (response.status >= 200 && response.status < 300) {
        // Update local state immediately
        setNote('');
        onUpdate(item._id, { note: '' });
        setIsEditingNote(false);
        toast.success('Note removed');
      } else {
        throw new Error(response.data?.message || 'Failed to remove note');
      }
    } catch (error) {
      console.error('Delete note error:', error);
      toast.error(error.response?.data?.message || 'Failed to remove note');
    } finally {
      setIsUpdatingNote(false);
    }
  };

  const handleMove = async (targetCollectionId) => {
    if (targetCollectionId === item.collection?._id) {
      toast.error('Item is already in this collection');
      return;
    }

    setIsMoving(true);
    try {
      const response = await saveService.moveSave(item._id, targetCollectionId);
      
      if (response.status >= 200 && response.status < 300) {
        // Remove from current collection - let parent handle the state update
        onRemove(item._id);
        toast.success('Item moved to collection');
        setDropdownOpen(false);
        setMoveDropdownOpen(false);
      } else {
        throw new Error(response.data?.message || 'Failed to move item');
      }
    } catch (error) {
      console.error('Move error:', error);
      toast.error(error.response?.data?.message || 'Failed to move item');
    } finally {
      setIsMoving(false);
    }
  };

  const handleCancelEdit = () => {
    setNote(item.note || '');
    setIsEditingNote(false);
  };

  // Fix dropdown menu item click handlers
  const handleRemoveClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleRemove();
  };

  const handleMoveClick = (collectionId) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleMove(collectionId);
  };

  const handleEditNoteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsEditingNote(true);
    setDropdownOpen(false);
  };

  const renderEntityPreview = useCallback(() => {
    if (!item.entity) return null;

    const commonClasses = "relative rounded-lg overflow-hidden bg-muted flex-shrink-0 transition-all hover:scale-105";

    switch (item.entityType) {
      case 'Video':
        return (
          <div className={`${commonClasses} ${viewMode === 'grid' ? 'w-24 h-16' : 'w-20 h-14'}`}>
            <img
              src={item.entity.thumbnailUrl}
              alt={item.entity.title}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.src = '/placeholder-image.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-1 left-1">
              <Badge variant="secondary" className="text-xs h-4 px-1 bg-black/80 text-white border-0">
                Video
              </Badge>
            </div>
          </div>
        );

      case 'Place':
        return (
          <div className={`${commonClasses} ${viewMode === 'grid' ? 'w-24 h-16' : 'w-20 h-14'}`}>
            <img
              src={item.entity.mainImage}
              alt={item.entity.name}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.src = '/placeholder-image.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-1 left-1">
              <Badge variant="secondary" className="text-xs h-4 px-1 bg-black/80 text-white border-0 capitalize">
                {item.entity.type?.split('_')[0] || 'Place'}
              </Badge>
            </div>
          </div>
        );

      case 'Itinerary':
        return (
          <div className={`${commonClasses} ${viewMode === 'grid' ? 'w-24 h-16' : 'w-20 h-14'}`}>
            <img
              src={item.entity.coverImage}
              alt={item.entity.title}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                e.target.src = '/placeholder-image.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-1 left-1">
              <Badge variant="secondary" className="text-xs h-4 px-1 bg-black/80 text-white border-0">
                Trip
              </Badge>
            </div>
          </div>
        );

      default:
        return (
          <div className={`${commonClasses} ${viewMode === 'grid' ? 'w-24 h-16' : 'w-20 h-14'} flex items-center justify-center bg-primary/10`}>
            <span className="text-lg">{getEntityIcon()}</span>
          </div>
        );
    }
  }, [item.entity, item.entityType, viewMode, getEntityIcon]);

  const renderEntityInfo = useCallback(() => {
    if (!item.entity) {
      return (
        <div className="text-muted-foreground text-xs">
          Content not available
        </div>
      );
    }

    const textSize = "text-xs";
    
    switch (item.entityType) {
      case 'Video':
        return (
          <>
            <h3 className={`font-semibold text-foreground line-clamp-2 leading-tight mb-1 ${textSize} group-hover:text-primary transition-colors`}>
              {item.entity.title}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground flex-wrap">
              {item.entity.viewsCount !== undefined && (
                <span className={textSize}>{item.entity.viewsCount.toLocaleString()} views</span>
              )}
              {item.entity.duration && (
                <>
                  <span className={textSize}>•</span>
                  <span className={`flex items-center gap-1 ${textSize}`}>
                    <Clock className="h-3 w-3" />
                    {item.entity.duration}
                  </span>
                </>
              )}
            </div>
          </>
        );

      case 'Place':
        return (
          <>
            <h3 className={`font-semibold text-foreground line-clamp-2 leading-tight mb-1 ${textSize} group-hover:text-primary transition-colors`}>
              {item.entity.name}
            </h3>
            {item.entity.address?.formatted && (
              <div className="flex items-center gap-1 text-muted-foreground mb-1">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span className={`line-clamp-1 ${textSize}`}>{item.entity.address.formatted}</span>
              </div>
            )}
            {item.entity.rating && (
              <div className="text-xs text-muted-foreground">
                ⭐ {item.entity.rating} {item.entity.reviewCount && `(${item.entity.reviewCount})`}
              </div>
            )}
          </>
        );

      case 'Itinerary':
        return (
          <>
            <h3 className={`font-semibold text-foreground line-clamp-2 leading-tight mb-1 ${textSize} group-hover:text-primary transition-colors`}>
              {item.entity.title}
            </h3>
            {item.entity.destinations && item.entity.destinations.length > 0 && (
              <p className={`text-muted-foreground mb-1 line-clamp-1 ${textSize}`}>
                {item.entity.destinations.join(', ')}
              </p>
            )}
            {item.entity.duration && (
              <div className="flex items-center gap-1 text-muted-foreground text-xs">
                <Clock className="h-3 w-3" />
                {item.entity.duration}
              </div>
            )}
          </>
        );

      default:
        return (
          <h3 className={`font-semibold text-foreground line-clamp-2 ${textSize}`}>
            {item.entity.title || item.entity.name || 'Unknown Item'}
          </h3>
        );
    }
  }, [item.entity, item.entityType]);

  const cardPadding = viewMode === 'grid' ? 'p-3' : 'p-2.5';

  return (
    <Card className="group hover:shadow-md transition-all duration-200 border-border overflow-hidden hover:border-primary/20">
      <CardContent className="p-0">
        <div className={`flex gap-3 ${cardPadding}`}>
          {/* Entity Preview */}
          <Link 
            to={getEntityUrl()} 
            className="flex-shrink-0 transition-transform hover:scale-105"
          >
            {renderEntityPreview()}
          </Link>

          {/* Entity Info */}
          <div className="flex-grow min-w-0 flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <Badge variant="outline" className="text-xs h-5 px-2">
                <span className="mr-1">{getEntityIcon()}</span>
                {item.entityType}
              </Badge>
              
              <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 w-7 p-0 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-accent"
                    disabled={isRemoving || isUpdatingNote}
                  >
                    {isRemoving || isUpdatingNote ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <MoreVertical className="h-3.5 w-3.5" />
                    )}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent 
                  align="end" 
                  className="w-48 text-sm" 
                  onCloseAutoFocus={(e) => e.preventDefault()}
                >
                  <DropdownMenuItem 
                    onSelect={handleEditNoteClick}
                    disabled={isUpdatingNote}
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    {item.note ? 'Edit Note' : 'Add Note'}
                  </DropdownMenuItem>
                  
                  <DropdownMenu open={moveDropdownOpen} onOpenChange={setMoveDropdownOpen}>
                    <DropdownMenuTrigger asChild>
                      <DropdownMenuItem 
                        onSelect={(e) => e.preventDefault()}
                        disabled={isMoving || collections.length <= 1}
                      >
                        <FolderOpen className="h-4 w-4 mr-2" />
                        Move to...
                        {isMoving && <Loader2 className="h-3 w-3 ml-auto animate-spin" />}
                      </DropdownMenuItem>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent 
                      className="w-40 max-h-48 overflow-y-auto"
                      onInteractOutside={(e) => {
                        // Prevent closing when interacting with parent dropdown
                        e.preventDefault();
                      }}
                    >
                      {collections
                        .filter(col => col._id !== item.collection?._id)
                        .map(collection => (
                          <DropdownMenuItem 
                            key={collection._id}
                            onSelect={handleMoveClick(collection._id)}
                            disabled={isMoving}
                            className="text-xs"
                          >
                            <Save className="h-3.5 w-3.5 mr-2" />
                            {collection.name}
                          </DropdownMenuItem>
                        ))
                      }
                      {collections.length <= 1 && (
                        <div className="px-2 py-1.5 text-xs text-muted-foreground text-center">
                          No other collections
                        </div>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <DropdownMenuSeparator />

                  <DropdownMenuItem 
                    onSelect={handleRemoveClick}
                    disabled={isRemoving}
                    className="text-destructive focus:text-destructive"
                  >
                    <X className="h-4 w-4 mr-2" />
                    {isRemoving ? 'Removing...' : 'Remove'}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Link to={getEntityUrl()} className="group-hover:text-primary transition-colors flex-grow">
              <div className="min-h-0">
                {renderEntityInfo()}
              </div>
            </Link>

            {/* Note Section */}
            <div className="mt-2">
              {isEditingNote ? (
                <div className="space-y-2">
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add a note..."
                    className="w-full text-sm p-2 border rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    rows="2"
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                        handleUpdateNote();
                      }
                      if (e.key === 'Escape') {
                        handleCancelEdit();
                      }
                    }}
                  />
                  <div className="flex gap-2 justify-between">
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        onClick={handleUpdateNote}
                        disabled={isUpdatingNote || note === item.note}
                        className="h-7 text-xs"
                      >
                        {isUpdatingNote ? (
                          <Loader2 className="h-3 w-3 animate-spin mr-1" />
                        ) : null}
                        Save Note
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={handleCancelEdit}
                        disabled={isUpdatingNote}
                        className="h-7 text-xs"
                      >
                        Cancel
                      </Button>
                    </div>
                    {item.note && (
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        onClick={handleDeleteNote}
                        disabled={isUpdatingNote}
                        className="h-7 text-xs text-destructive hover:text-destructive"
                      >
                        Delete
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                item.note && (
                  <div 
                    className="p-2 bg-muted rounded-lg cursor-pointer hover:bg-muted/80 transition-colors"
                    onClick={() => setIsEditingNote(true)}
                  >
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap break-words">
                      {item.note}
                    </p>
                    <div className="text-xs text-muted-foreground/60 mt-1 flex justify-between items-center">
                      <span>Click to edit</span>
                      <Edit3 className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}