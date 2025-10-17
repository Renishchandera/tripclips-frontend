// src/components/places/PlaceCard.jsx - ENHANCED VERSION
import { Link } from 'react-router';
import { MapPin, Star, Clock, Heart, Users, Navigation } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import SaveButton from '../SaveButton';

export default function PlaceCard({ place, viewMode = 'grid' }) {
  const handleSavePlace = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Add to saved places logic
    console.log('Save place:', place._id);
  };

  if (viewMode === 'list') {
    return (
      <Link to={`/places/${place._id}`}>
        <Card className="group cursor-pointer hover:shadow-md transition-all duration-300 border-border overflow-hidden hover:border-primary/20">
          <div className="flex gap-4 p-4">
            {/* Image */}
            <div className="relative w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
              <img
                src={place.mainImage}
                alt={place.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = '/placeholder-place.jpg';
                }}
              />

              {/* Type Badge */}
              <div className="absolute top-1 left-1">
                <Badge variant="secondary" className="bg-black/90 text-white text-xs border-0 capitalize px-1.5 py-0.5">
                  {place.type?.replace('_', ' ') || 'Place'}
                </Badge>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-base leading-tight mb-1 pr-2">
                    {place.name}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                    <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="truncate">{place.address?.formatted}</span>
                  </div>
                </div>

                {/* Save Button */}
                {/* <SaveButton
                  entityType={"Place"}
                entityId={place?._id}
                entityData={place}
                variant = {"outline"}
                size = {"default"}
                showLabel={false}
               ></SaveButton> */}
            </div>
                  
            {/* Quick Info */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              {place.averageRating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-foreground">{place.averageRating}</span>
                  <span>({place.reviewCount})</span>
                </div>
              )}

              {place.duration?.suggested && (
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{place.duration.suggested}</span>
                </div>
              )}

              {place.visitorCount && (
                <div className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  <span>{place.visitorCount.toLocaleString()}+ visitors</span>
                </div>
              )}
            </div>

            {/* Description */}
            {place.description && (
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                {place.description}
              </p>
            )}
          </div>
        </div>
      </Card>
      </Link >
    );
  }

  // Grid View (Default)
  return (
    <Link to={`/places/${place._id}`}>
      <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border overflow-hidden hover:border-primary/30 hover:scale-[1.02]">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={place.mainImage}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.src = '/placeholder-place.jpg';
            }}
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
            {/* Type Badge */}
            <Badge variant="secondary" className="bg-black/90 text-white text-xs border-0 capitalize backdrop-blur-sm">
              {place.type?.replace('_', ' ') || 'Place'}
            </Badge>

            {/* Rating */}
            {place.averageRating > 0 && (
              <div className="bg-black/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                <span className="text-white text-xs font-medium">
                  {place.averageRating}
                </span>
              </div>
            )}
          </div>

         

          {/* Bottom Info */}
          <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
            <h3 className="font-semibold text-sm leading-tight mb-1 line-clamp-2 group-hover:text-white transition-colors">
              {place.name}
            </h3>

            <div className="flex items-center gap-1 text-xs opacity-90">
              <MapPin className="h-3 w-3 flex-shrink-0" />
              <span className="truncate">{place.address?.city || place.address?.formatted}</span>
            </div>
          </div>
        </div>
             {/* Save Button */}
          
{/* Save Button */}
                {/* <SaveButton
                  entityType={"Place"}
                entityId={place?._id}
                entityData={place}
                variant = {"outline"}
                size = {"default"}
               ></SaveButton> */}
        <CardContent className="p-4">
          {/* Quick Stats */}
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            {place.duration?.suggested && (
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{place.duration.suggested}</span>
              </div>
            )}

            {place.reviewCount > 0 && (
              <span>{place.reviewCount.toLocaleString()} reviews</span>
            )}
          </div>

          {/* Tags */}
          {place.tags && place.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {place.tags.slice(0, 2).map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="text-xs px-1.5 py-0 border-border bg-accent/50"
                >
                  {tag}
                </Badge>
              ))}
              {place.tags.length > 2 && (
                <Badge variant="outline" className="text-xs px-1.5 py-0 border-border bg-accent/50">
                  +{place.tags.length - 2}
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}