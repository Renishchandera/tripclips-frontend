// src/components/places/PlaceCard.jsx
import { Link } from 'react-router';
import { MapPin, Star, Clock } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';

export default function PlaceCard({ place }) {
  return (
    <Link to={`/places/${place._id}`}>
      <Card className="group cursor-pointer hover:shadow-md transition-all duration-200 border-border overflow-hidden">
        {/* Image */}
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={place.mainImage}
            alt={place.name}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
            onError={(e) => {
              e.target.src = '/placeholder-place.jpg';
            }}
          />
          
          {/* Type Badge */}
          <div className="absolute top-2 left-2">
            <Badge variant="secondary" className="bg-black/80 text-white text-xs border-0 capitalize">
              {place.type?.replace('_', ' ') || 'Place'}
            </Badge>
          </div>

          {/* Rating */}
          {place.averageRating > 0 && (
            <div className="absolute top-2 right-2 bg-black/80 rounded-full px-2 py-1 flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span className="text-white text-xs font-medium">
                {place.averageRating}
              </span>
            </div>
          )}
        </div>

        <CardContent className="p-3">
          {/* Title */}
          <h3 className="font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors text-sm leading-tight">
            {place.name}
          </h3>

          {/* Location */}
          <div className="flex items-start gap-1 text-xs text-muted-foreground mb-2">
            <MapPin className="h-3 w-3 mt-0.5 flex-shrink-0" />
            <span className="line-clamp-1">{place.address?.formatted}</span>
          </div>

          {/* Quick Info */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            {place.duration?.suggested && (
              <div className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                <span>{place.duration.suggested}</span>
              </div>
            )}
            
            {place.reviewCount > 0 && (
              <span>{place.reviewCount} reviews</span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}