// src/components/places/PlaceCard.jsx - RESPONSIVE VERSION
import { Link } from 'react-router';
import { MapPin, Star, Clock, Users } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

export default function PlaceCard({ place, viewMode = 'grid' }) {
  // Grid View (Default) - Responsive
  if (viewMode === 'grid') {
    return (
      <Link to={`/places/${place._id}`} className="block h-full">
        <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-border overflow-hidden hover:border-primary/30 hover:scale-[1.02] h-full flex flex-col">
          {/* Image Container */}
          <div className="relative aspect-[4/3] overflow-hidden bg-muted flex-shrink-0">
            <img
              src={place.mainImage}
              alt={place.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = '/placeholder-place.jpg';
              }}
              loading="lazy"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Top Badges */}
            <div className="absolute top-2 left-2 right-2 flex items-start justify-between sm:top-3 sm:left-3 sm:right-3">
              {/* Type Badge */}
              <Badge 
                variant="secondary" 
                className="bg-black/90 text-white text-xs border-0 capitalize backdrop-blur-sm max-w-[70%] truncate px-2 py-1"
              >
                {place.type?.replace('_', ' ') || 'Place'}
              </Badge>

              {/* Rating */}
              {place.averageRating > 0 && (
                <div className="bg-black/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 flex-shrink-0">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-white text-xs font-medium">
                    {place.averageRating}
                  </span>
                </div>
              )}
            </div>

            {/* Bottom Info */}
            <div className="absolute bottom-0 left-0 right-0 p-2 sm:p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white">
              <h3 className="font-semibold text-sm leading-tight mb-1 line-clamp-2 group-hover:text-white transition-colors">
                {place.name}
              </h3>

              <div className="flex items-center gap-1 text-xs opacity-90">
                <MapPin className="h-3 w-3 flex-shrink-0" />
                <span className="truncate">
                  {place.address?.city || place.address?.formatted || 'Location not specified'}
                </span>
              </div>
            </div>
          </div>

          {/* Content */}
          <CardContent className="p-3 sm:p-4 flex-1 flex flex-col">
            {/* Quick Stats */}
            <div className="flex items-center justify-between text-xs text-muted-foreground mb-2 flex-wrap gap-1">
              {place.duration?.suggested && (
                <div className="flex items-center gap-1 flex-shrink-0">
                  <Clock className="h-3 w-3" />
                  <span className="whitespace-nowrap">{place.duration.suggested}</span>
                </div>
              )}

              {place.reviewCount > 0 && (
                <span className="text-xs whitespace-nowrap">
                  {place.reviewCount.toLocaleString()} {place.reviewCount === 1 ? 'review' : 'reviews'}
                </span>
              )}
            </div>

            {/* Description for larger screens */}
            {place.description && (
              <p className="text-xs text-muted-foreground mb-2 line-clamp-2 hidden sm:block">
                {place.description}
              </p>
            )}

            {/* Tags */}
            {place.tags && place.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-auto">
                {place.tags.slice(0, 2).map((tag, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-xs px-1.5 py-0 border-border bg-accent/50 truncate max-w-[80px]"
                    title={tag}
                  >
                    {tag}
                  </Badge>
                ))}
                {place.tags.length > 2 && (
                  <Badge 
                    variant="outline" 
                    className="text-xs px-1.5 py-0 border-border bg-accent/50"
                  >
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

  // List View - Responsive
  return (
    <Link to={`/places/${place._id}`} className="block">
      <Card className="group cursor-pointer hover:shadow-md transition-all duration-300 border-border overflow-hidden hover:border-primary/20">
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 p-3 sm:p-4">
          {/* Image */}
          <div className="relative w-full sm:w-32 h-24 sm:h-24 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
            <img
              src={place.mainImage}
              alt={place.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = '/placeholder-place.jpg';
              }}
              loading="lazy"
            />

            {/* Type Badge */}
            <div className="absolute top-1 left-1">
              <Badge 
                variant="secondary" 
                className="bg-black/90 text-white text-xs border-0 capitalize px-1.5 py-0.5 truncate max-w-[80px]"
                title={place.type?.replace('_', ' ') || 'Place'}
              >
                {place.type?.replace('_', ' ') || 'Place'}
              </Badge>
            </div>

            {/* Rating for mobile */}
            {place.averageRating > 0 && (
              <div className="absolute top-1 right-1 bg-black/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1 sm:hidden">
                <Star className="h-2.5 w-2.5 fill-yellow-400 text-yellow-400" />
                <span className="text-white text-xs font-medium">
                  {place.averageRating}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-2 gap-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-base leading-tight mb-1 pr-2 line-clamp-2">
                  {place.name}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                  <span className="truncate">
                    {place.address?.formatted || place.address?.city || 'Location not specified'}
                  </span>
                </div>
              </div>

              {/* Rating for desktop */}
              {place.averageRating > 0 && (
                <div className="hidden sm:flex items-center gap-1 bg-muted px-2 py-1 rounded-lg flex-shrink-0">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-foreground text-sm">{place.averageRating}</span>
                </div>
              )}
            </div>
                  
            {/* Quick Info */}
            <div className="flex items-center gap-3 sm:gap-4 text-sm text-muted-foreground flex-wrap">
              {place.averageRating > 0 && (
                <div className="flex items-center gap-1 sm:hidden">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium text-foreground">{place.averageRating}</span>
                  <span>({place.reviewCount})</span>
                </div>
              )}

              {place.duration?.suggested && (
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 flex-shrink-0" />
                  <span className="whitespace-nowrap">{place.duration.suggested}</span>
                </div>
              )}

              {place.visitorCount && (
                <div className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 flex-shrink-0" />
                  <span className="whitespace-nowrap">
                    {place.visitorCount >= 1000 
                      ? `${(place.visitorCount / 1000).toFixed(1)}k+` 
                      : `${place.visitorCount}+`
                    } visitors
                  </span>
                </div>
              )}

              {place.reviewCount > 0 && (
                <div className="hidden sm:flex items-center gap-1">
                  <span className="text-muted-foreground whitespace-nowrap">
                    {place.reviewCount.toLocaleString()} {place.reviewCount === 1 ? 'review' : 'reviews'}
                  </span>
                </div>
              )}
            </div>

            {/* Description */}
            {place.description && (
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2 hidden sm:block">
                {place.description}
              </p>
            )}

            {/* Tags for mobile */}
            {place.tags && place.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2 sm:hidden">
                {place.tags.slice(0, 3).map((tag, index) => (
                  <Badge
                    key={index}
                    variant="outline"
                    className="text-xs px-1.5 py-0 border-border bg-accent/50 truncate max-w-[70px]"
                    title={tag}
                  >
                    {tag}
                  </Badge>
                ))}
                {place.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs px-1.5 py-0 border-border bg-accent/50">
                    +{place.tags.length - 3}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>
      </Card>
    </Link>
  );
}