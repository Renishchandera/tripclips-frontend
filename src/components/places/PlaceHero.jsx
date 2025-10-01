// src/components/places/PlaceHero.jsx
import { useState } from 'react';
import { Share2, Heart, Navigation, MapPin, Star, Clock, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export default function PlaceHero({ place }) {
  const [isSaved, setIsSaved] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: place.name,
          text: place.shortDescription,
          url: window.location.href,
        });
      } catch (err) {
        // User canceled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      // Show toast notification
    }
  };

  const getDirections = () => {
    const { latitude, longitude } = place.coordinates;
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`, '_blank');
  };

  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white min-h-[70vh] flex items-end">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${place.mainImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-slate-900/20" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-12 pt-20">
        <div className="grid lg:grid-cols-2 gap-8 items-end">
          {/* Text Content */}
          <div className="space-y-6">
            {/* Category Badges */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="bg-white/20 text-white border-0 text-sm">
                {place.type?.replace('_', ' ')}
              </Badge>
              {place.categories?.slice(0, 2).map((category, index) => (
                <Badge key={index} variant="outline" className="bg-white/10 text-white border-white/30 text-sm">
                  {category}
                </Badge>
              ))}
              {place.verified && (
                <Badge className="bg-blue-500 text-white border-0 text-sm">
                  ✓ Verified
                </Badge>
              )}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              {place.name}
            </h1>

            {/* Location & Rating */}
            <div className="flex items-center gap-6 text-lg">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>{place.address?.formatted}</span>
              </div>
              {place.averageRating > 0 && (
                <div className="flex items-center gap-2 text-amber-400">
                  <Star className="h-5 w-5 fill-current" />
                  <span className="font-semibold">{place.averageRating}</span>
                  <span className="text-white/60">({place.reviewCount})</span>
                </div>
              )}
            </div>

            {/* Description */}
            {place.shortDescription && (
              <p className="text-xl text-white/90 leading-relaxed max-w-2xl">
                {place.shortDescription}
              </p>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-md">
              {place.duration?.suggested && (
                <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Clock className="h-6 w-6 mx-auto mb-2" />
                  <div className="text-sm text-white/60">Duration</div>
                  <div className="font-semibold text-sm">{place.duration.suggested}</div>
                </div>
              )}
              
              {place.pricing?.level && (
                <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                  <span className="text-lg">💰</span>
                  <div className="text-sm text-white/60">Price</div>
                  <div className="font-semibold text-sm capitalize">{place.pricing.level.replace('_', ' ')}</div>
                </div>
              )}
              
              {place.capacity && (
                <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                  <Users className="h-6 w-6 mx-auto mb-2" />
                  <div className="text-sm text-white/60">Capacity</div>
                  <div className="font-semibold text-sm">{place.capacity.toLocaleString()}</div>
                </div>
              )}
              
              <div className="text-center p-3 bg-white/10 rounded-lg backdrop-blur-sm">
                <span className="text-lg">🔥</span>
                <div className="text-sm text-white/60">Popular</div>
                <div className="font-semibold text-sm">{Math.round(place.popularityScore / 100)}k</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <Button 
                onClick={getDirections}
                className="bg-white text-slate-900 hover:bg-white/90 font-semibold px-6"
                size="lg"
              >
                <Navigation className="h-5 w-5 mr-2" />
                Get Directions
              </Button>
              <Button 
                variant="outline" 
                onClick={handleShare}
                className="border-white text-white hover:bg-white/10 font-semibold px-6"
                size="lg"
              >
                <Share2 className="h-5 w-5 mr-2" />
                Share
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setIsSaved(!isSaved)}
                className={`border-white text-white hover:bg-white/10 font-semibold px-6 ${
                  isSaved ? 'bg-red-500 border-red-500 text-white' : ''
                }`}
                size="lg"
              >
                <Heart className={`h-5 w-5 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                {isSaved ? 'Saved' : 'Save'}
              </Button>
            </div>
          </div>

          {/* Right Side - Optional Additional Content */}
          <div className="lg:text-right">
            {/* You can add featured photo or additional info here */}
          </div>
        </div>
      </div>
    </div>
  );
}