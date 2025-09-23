// components/places/PlaceHeader.jsx
import { Star, MapPin, Clock, Users, Share2, Heart, Navigation } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export default function PlaceHeader({ place, onShare, onSave }) {
  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-600';
    if (rating >= 4.0) return 'text-lime-600';
    if (rating >= 3.5) return 'text-yellow-600';
    if (rating >= 3.0) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${place.mainImage})` }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Main Info */}
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  {place.type?.replace('_', ' ')}
                </Badge>
                {place.categories?.slice(0, 3).map((category, index) => (
                  <Badge key={index} variant="outline" className="bg-white/10 text-white border-white/30">
                    {category}
                  </Badge>
                ))}
                {place.verified && (
                  <Badge className="bg-blue-500 text-white border-0">
                    ✓ Verified
                  </Badge>
                )}
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
                {place.name}
              </h1>
              
              <div className="flex items-center gap-4 text-sm text-white/80">
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  <span>{place.address?.formatted}</span>
                </div>
                {place.averageRating > 0 && (
                  <div className={`flex items-center gap-1 ${getRatingColor(place.averageRating)}`}>
                    <Star size={16} className="fill-current" />
                    <span className="font-semibold">{place.averageRating}</span>
                    <span className="text-white/60">({place.reviewCount} reviews)</span>
                  </div>
                )}
              </div>
            </div>

            {place.shortDescription && (
              <p className="text-lg text-white/90 leading-relaxed">
                {place.shortDescription}
              </p>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {place.duration?.suggested && (
                <div className="text-center p-3 bg-white/10 rounded-lg">
                  <Clock size={20} className="mx-auto mb-1" />
                  <div className="text-sm text-white/60">Duration</div>
                  <div className="font-semibold">{place.duration.suggested}</div>
                </div>
              )}
              
              {place.pricing?.level && (
                <div className="text-center p-3 bg-white/10 rounded-lg">
                  <span className="text-lg">💰</span>
                  <div className="text-sm text-white/60">Price Level</div>
                  <div className="font-semibold capitalize">{place.pricing.level.replace('_', ' ')}</div>
                </div>
              )}
              
              {place.capacity && (
                <div className="text-center p-3 bg-white/10 rounded-lg">
                  <Users size={20} className="mx-auto mb-1" />
                  <div className="text-sm text-white/60">Capacity</div>
                  <div className="font-semibold">{place.capacity.toLocaleString()}</div>
                </div>
              )}
              
              <div className="text-center p-3 bg-white/10 rounded-lg">
                <span className="text-lg">⭐</span>
                <div className="text-sm text-white/60">Popularity</div>
                <div className="font-semibold">{Math.round(place.popularityScore)}</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button className="bg-white text-slate-900 hover:bg-white/90">
                <Navigation size={16} className="mr-2" />
                Get Directions
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                <Share2 size={16} className="mr-2" />
                Share
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                <Heart size={16} className="mr-2" />
                Save
              </Button>
            </div>
          </div>

          {/* Right Column - Main Image */}
          <div className="lg:sticky lg:top-24">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={place.mainImage}
                alt={place.name}
                className="w-full h-64 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              
              {/* Image Counter */}
              {place.images && place.images.length > 0 && (
                <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  +{place.images.length} photos
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}