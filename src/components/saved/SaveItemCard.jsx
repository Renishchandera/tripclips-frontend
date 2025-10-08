// src/components/saved/SaveItemCard.jsx
import { useState } from 'react';
import { Link } from 'react-router';
import { MoreVertical, MapPin, Clock, X, Edit3, FolderOpen, Star } from 'lucide-react';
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

export default function SaveItemCard({ item, collections, onRemove, onUpdate }) {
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
      onUpdate(item._id, { note });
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
      onRemove(item._id); // Remove from current view
      toast.success('Item moved');
    } catch (error) {
      toast.error('Failed to move item');
    } finally {
      setIsMoving(false);
    }
  };

  const renderEntityPreview = () => {
    if (!item.entity) return null;

    switch (item.entityType) {
      case 'Video':
        return (
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
            <img
              src={item.entity.thumbnailUrl}
              alt={item.entity.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/80 rounded px-1.5 py-0.5">
              <span className="text-white text-xs font-medium">Video</span>
            </div>
          </div>
        );

      case 'Place':
        return (
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
            <img
              src={item.entity.mainImage}
              alt={item.entity.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/80 rounded px-1.5 py-0.5">
              <span className="text-white text-xs font-medium capitalize">
                {item.entity.type}
              </span>
            </div>
            {item.entity.vibeRatings && (
              <div className="absolute top-2 right-2 bg-black/80 rounded-full px-2 py-1 flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-white text-xs font-medium">
                  {Object.values(item.entity.vibeRatings).find(v => v.average)?.average || 0}%
                </span>
              </div>
            )}
          </div>
        );

      case 'Itinerary':
        return (
          <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
            <img
              src={item.entity.coverImage || `/api/placeholder/400/200?text=${encodeURIComponent(item.entity.title)}`}
              alt={item.entity.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-2 left-2 bg-black/80 rounded px-1.5 py-0.5">
              <span className="text-white text-xs font-medium">Itinerary</span>
            </div>
            <div className="absolute top-2 right-2 bg-black/80 rounded px-1.5 py-0.5">
              <span className="text-white text-xs font-medium">
                {item.entity.days?.length || 0}d
              </span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderEntityInfo = () => {
    if (!item.entity) return null;

    switch (item.entityType) {
      case 'Video':
        return (
          <>
            <h3 className="font-semibold text-foreground line-clamp-2 text-sm leading-tight mb-1">
              {item.entity.title}
            </h3>
            {item.entity.uploadedBy && (
              <p className="text-xs text-muted-foreground mb-1">
                by {item.entity.uploadedBy.username}
              </p>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {item.entity.viewsCount && (
                <span>{item.entity.viewsCount.toLocaleString()} views</span>
              )}
              {item.entity.duration && (
                <>
                  <span>•</span>
                  <span>{item.entity.duration}</span>
                </>
              )}
            </div>
          </>
        );

      case 'Place':
        return (
          <>
            <h3 className="font-semibold text-foreground line-clamp-2 text-sm leading-tight mb-1">
              {item.entity.name}
            </h3>
            {item.entity.address?.formatted && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                <MapPin className="h-3 w-3" />
                <span className="line-clamp-1">{item.entity.address.formatted}</span>
              </div>
            )}
            {item.entity.description && (
              <p className="text-xs text-muted-foreground line-clamp-2">
                {item.entity.description}
              </p>
            )}
          </>
        );

      case 'Itinerary':
        return (
          <>
            <h3 className="font-semibold text-foreground line-clamp-2 text-sm leading-tight mb-1">
              {item.entity.title}
            </h3>
            {item.entity.destinations && item.entity.destinations.length > 0 && (
              <p className="text-xs text-muted-foreground mb-1 line-clamp-1">
                {item.entity.destinations.join(', ')}
              </p>
            )}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              <span>
                {new Date(item.entity.startDate).toLocaleDateString()} - {new Date(item.entity.endDate).toLocaleDateString()}
              </span>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Card className="group hover:shadow-md transition-all duration-200 border-border overflow-hidden">
      <CardContent className="p-0">
        <div className="flex gap-3 p-3">
          {/* Entity Preview */}
          <Link to={getEntityUrl()} className="flex-shrink-0 w-32">
            {renderEntityPreview()}
          </Link>

          {/* Entity Info */}
          <div className="flex-grow min-w-0">
            <div className="flex items-start justify-between mb-2">
              <Badge variant="outline" className="text-xs">
                {getEntityIcon()} {item.entityType}
              </Badge>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setIsEditingNote(true)}>
                    <Edit3 className="h-4 w-4 mr-2" />
                    Edit Note
                  </DropdownMenuItem>
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                        <FolderOpen className="h-4 w-4 mr-2" />
                        Move to...
                      </DropdownMenuItem>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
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
                    <X className="h-4 w-4 mr-2" />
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
              <div className="mt-2">
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add a note..."
                  className="w-full text-xs p-2 border rounded resize-none"
                  rows="2"
                />
                <div className="flex gap-2 mt-1">
                  <Button size="sm" onClick={handleUpdateNote}>Save</Button>
                  <Button variant="outline" size="sm" onClick={() => setIsEditingNote(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              item.note && (
                <div className="mt-2 p-2 bg-muted rounded text-xs">
                  <p className="text-muted-foreground">{item.note}</p>
                </div>
              )
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}