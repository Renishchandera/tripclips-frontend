// src/components/saved/SaveItemCard.jsx - OPTIMIZED VERSION
import { useState } from 'react';
import { Link } from 'react-router';
import { MoreVertical, MapPin, Clock, X, Edit3, FolderOpen } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import { saveService } from "../services/saveService";
import { toast } from 'sonner';

export default function SaveItemCard({ item, collections, onRemove, viewMode = 'grid' }) {
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [note, setNote] = useState(item.note || '');
  const [isMoving, setIsMoving] = useState(false);

  const getEntityUrl = () => {
    switch (item.entityType) {
      case 'Video': return `/video/${item.entityId}`;
      case 'Place': return `/places/${item.entityId}`;
      case 'Itinerary': return `/itineraries/${item.entityId}`;
      default: return '#';
    }
  };

  const getEntityIcon = () => {
    switch (item.entityType) {
      case 'Video': return '🎬';
      case 'Place': return '📍';
      case 'Itinerary': return '🗓️';
      default: return '📄';
    }
  };

  const handleRemove = async () => {
    try {
      await saveService.unsaveEntity(item._id);
      onRemove(item._id);
    } catch (error) {
      toast.error('Failed to remove item');
    }
  };

  const handleUpdateNote = async () => {
    try {
      await saveService.updateSaveNote(item._id, note);
      setIsEditingNote(false);
      toast.success('Note updated');
    } catch (error) {
      toast.error('Failed to update note');
    }
  };

  const handleMove = async (targetCollectionId) => {
    try {
      setIsMoving(true);
      await saveService.moveSave(item._id, targetCollectionId);
      onRemove(item._id);
      toast.success('Item moved');
    } catch (error) {
      toast.error('Failed to move item');
    } finally {
      setIsMoving(false);
    }
  };

  const renderEntityPreview = () => {
    if (!item.entity) return null;

    const commonClasses = "relative rounded overflow-hidden bg-muted flex-shrink-0";

    switch (item.entityType) {
      case 'Video':
        return (
          <div className={`${commonClasses} ${viewMode === 'grid' ? 'w-24 h-16' : 'w-20 h-14'}`}>
            <img
              src={item.entity.thumbnailUrl}
              alt={item.entity.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-1 left-1 bg-black/80 rounded px-1">
              <span className="text-white text-xs">Video</span>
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
            />
            <div className="absolute bottom-1 left-1 bg-black/80 rounded px-1">
              <span className="text-white text-xs capitalize">
                {item.entity.type?.split('_')[0]}
              </span>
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
            />
            <div className="absolute bottom-1 left-1 bg-black/80 rounded px-1">
              <span className="text-white text-xs">Trip</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderEntityInfo = () => {
    if (!item.entity) return null;

    const textSize = "text-xs";
    
    switch (item.entityType) {
      case 'Video':
        return (
          <>
            <h3 className={`font-semibold text-foreground line-clamp-2 leading-tight mb-1 ${textSize}`}>
              {item.entity.title}
            </h3>
            <div className="flex items-center gap-1 text-muted-foreground">
              {item.entity.viewsCount && (
                <span className={textSize}>{item.entity.viewsCount.toLocaleString()} views</span>
              )}
              {item.entity.duration && (
                <>
                  <span className={textSize}>•</span>
                  <span className={textSize}>{item.entity.duration}</span>
                </>
              )}
            </div>
          </>
        );

      case 'Place':
        return (
          <>
            <h3 className={`font-semibold text-foreground line-clamp-2 leading-tight mb-1 ${textSize}`}>
              {item.entity.name}
            </h3>
            {item.entity.address?.formatted && (
              <div className="flex items-center gap-1 text-muted-foreground mb-1">
                <MapPin className="h-3 w-3" />
                <span className={`line-clamp-1 ${textSize}`}>{item.entity.address.formatted}</span>
              </div>
            )}
          </>
        );

      case 'Itinerary':
        return (
          <>
            <h3 className={`font-semibold text-foreground line-clamp-2 leading-tight mb-1 ${textSize}`}>
              {item.entity.title}
            </h3>
            {item.entity.destinations && item.entity.destinations.length > 0 && (
              <p className={`text-muted-foreground mb-1 line-clamp-1 ${textSize}`}>
                {item.entity.destinations.join(', ')}
              </p>
            )}
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="hover:shadow-sm transition-all duration-200 border-border overflow-hidden">
      <CardContent className="p-0">
        <div className={`flex gap-2 ${viewMode === 'grid' ? 'p-2' : 'p-1.5'}`}>
          {/* Entity Preview */}
          <Link to={getEntityUrl()} className="flex-shrink-0">
            {renderEntityPreview()}
          </Link>

          {/* Entity Info */}
          <div className="flex-grow min-w-0">
            <div className="flex items-start justify-between mb-1">
              <Badge variant="outline" className="text-xs h-5">
                {getEntityIcon()} {item.entityType}
              </Badge>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0 opacity-70 hover:opacity-100">
                    <MoreVertical className="h-3.5 w-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="text-xs">
                  <DropdownMenuItem onClick={() => setIsEditingNote(true)}>
                    <Edit3 className="h-3.5 w-3.5 mr-2" />
                    Edit Note
                  </DropdownMenuItem>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                        <FolderOpen className="h-3.5 w-3.5 mr-2" />
                        Move to...
                      </DropdownMenuItem>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="text-xs">
                      {collections
                        .filter(col => col._id !== item.collection?._id)
                        .map(collection => (
                          <DropdownMenuItem 
                            key={collection._id}
                            onClick={() => handleMove(collection._id)}
                            disabled={isMoving}
                          >
                            {collection.name}
                          </DropdownMenuItem>
                        ))
                      }
                    </DropdownMenuContent>
                  </DropdownMenu>

                  <DropdownMenuItem 
                    onClick={handleRemove}
                    className="text-destructive"
                  >
                    <X className="h-3.5 w-3.5 mr-2" />
                    Remove
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <Link to={getEntityUrl()}>
              {renderEntityInfo()}
            </Link>

            {/* Note Section */}
            {isEditingNote ? (
              <div className="mt-1">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add a note..."
                  className="w-full text-xs p-1 border rounded resize-none"
                  rows="2"
                />
                <div className="flex gap-1 mt-1">
                  <Button size="sm" className="h-6 text-xs" onClick={handleUpdateNote}>Save</Button>
                  <Button variant="outline" size="sm" className="h-6 text-xs" onClick={() => setIsEditingNote(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              item.note && (
                <div className="mt-1 p-1 bg-muted rounded text-xs">
                  <p className="text-muted-foreground line-clamp-2">{item.note}</p>
                </div>
              )
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}