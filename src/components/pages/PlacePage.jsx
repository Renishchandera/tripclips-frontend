// pages/PlacePage.jsx
import { useParams } from 'react-router';
import { usePlace } from '../hooks/usePlace';
import { Loader2, AlertCircle, MapPin, Clock, CreditCard, Phone, Globe, Calendar } from 'lucide-react';
import PlaceHeader from '../places/PlaceHeader';
import ImageGallery from '../places/ImageGallery';
import VibeRatings from '../places/VibeRatings';
import ReviewSection from '../places/ReviewSection';
import NearbyPlaces from '../places/NearbyPlaces';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';

export default function PlacePage() {
  const { placeId } = useParams();
  const { place, nearbyPlaces, loading, error, addReview } = usePlace(placeId);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading place details...</p>
        </div>
      </div>
    );
  }

  if (error || !place) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-3" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Place Not Found</h2>
          <p className="text-muted-foreground">
            {error || 'The place you are looking for does not exist.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <PlaceHeader place={place} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Image Gallery */}
        <ImageGallery images={place.images} mainImage={place.mainImage} />

        {/* Vibe Ratings */}
        <VibeRatings vibeRatings={place.vibeRatings} />

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="mb-12">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({place.reviewCount})</TabsTrigger>
            <TabsTrigger value="location">Location</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {place.description && (
              <section>
                <h3 className="text-xl font-semibold mb-4">About</h3>
                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                  {place.description.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </section>
            )}

            {place.history && (
              <section>
                <h3 className="text-xl font-semibold mb-4">History & Significance</h3>
                <p className="text-gray-700 leading-relaxed">{place.history}</p>
              </section>
            )}

            {place.facts && place.facts.length > 0 && (
              <section>
                <h3 className="text-xl font-semibold mb-4">Interesting Facts</h3>
                <ul className="grid md:grid-cols-2 gap-3">
                  {place.facts.map((fact, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-blue-600 mt-1">•</span>
                      <span className="text-gray-700">{fact}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </TabsContent>

          {/* Details Tab */}
          <TabsContent value="details" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Practical Information */}
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">Practical Information</h3>
                
                {place.openingHours && place.openingHours.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-lg font-medium">
                      <Clock size={20} className="text-blue-600" />
                      Opening Hours
                    </div>
                    <div className="space-y-2">
                      {place.openingHours.map((hours, index) => (
                        <div key={index} className="flex justify-between">
                          <span className="capitalize font-medium">{hours.day}:</span>
                          <span>{hours.open} - {hours.close}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {place.pricing && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-lg font-medium">
                      <CreditCard size={20} className="text-green-600" />
                      Pricing
                    </div>
                    <Badge variant="outline" className="text-base">
                      {place.pricing.level.replace('_', ' ')}
                    </Badge>
                    {place.pricing.description && (
                      <p className="text-sm text-gray-600">{place.pricing.description}</p>
                    )}
                  </div>
                )}

                {place.duration && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-lg font-medium">
                      <Clock size={20} className="text-purple-600" />
                      Suggested Duration
                    </div>
                    <p className="text-gray-700">{place.duration.suggested}</p>
                  </div>
                )}
              </div>

              {/* Contact & Amenities */}
              <div className="space-y-6">
                {place.contact && (
                  <>
                    <h3 className="text-xl font-semibold">Contact & Links</h3>
                    
                    <div className="space-y-3">
                      {place.contact.phone?.local && (
                        <div className="flex items-center gap-2">
                          <Phone size={18} className="text-gray-500" />
                          <span>{place.contact.phone.local}</span>
                        </div>
                      )}
                      
                      {place.contact.website && (
                        <div className="flex items-center gap-2">
                          <Globe size={18} className="text-gray-500" />
                          <a href={place.contact.website} className="text-blue-600 hover:underline">
                            Official Website
                          </a>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {place.amenities && place.amenities.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="font-semibold">Amenities & Facilities</h4>
                    <div className="flex flex-wrap gap-2">
                      {place.amenities.slice(0, 10).map((amenity, index) => (
                        <Badge key={index} variant="secondary">
                          {amenity.name}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <ReviewSection 
              reviews={place.reviews} 
              onAddReview={addReview}
            />
          </TabsContent>

          {/* Location Tab */}
          <TabsContent value="location">
            <div className="bg-white rounded-lg p-6 shadow-sm border">
              <h3 className="text-xl font-semibold mb-4">Location</h3>
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="text-red-500" size={20} />
                <span className="text-gray-700">{place.address?.formatted}</span>
              </div>
              
              {/* Map Placeholder - You can integrate Google Maps or similar here */}
              <div className="w-full h-64 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin size={48} className="mx-auto mb-2 text-red-500" />
                  <p>Interactive Map</p>
                  <p className="text-sm">Map integration would go here</p>
                </div>
              </div>

              {place.coordinates && (
                <div className="mt-4 text-sm text-gray-600">
                  Coordinates: {place.coordinates.latitude.toFixed(6)}, {place.coordinates.longitude.toFixed(6)}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Nearby Places */}
        <NearbyPlaces places={nearbyPlaces} currentPlaceId={place._id} />
      </main>
    </div>
  );
}