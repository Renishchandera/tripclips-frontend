// src/components/pages/PlacePage.jsx
import { useParams } from 'react-router';
import { usePlace } from '../hooks/usePlace';
import { Loader2, Share2, Heart, Navigation, MapPin, Clock, Users, Star, Globe, Phone } from 'lucide-react';
import PlaceHero from '../places/PlaceHero';
import ImageGallery from '../places/ImageGallery';
import VibeExperience from '../places/VibeExperience';
import PracticalInfo from '../places/PracticalInfo';
import NearbyPlaces from '../places/NearbyPlaces';
import ExperienceHighlights from '../places/ExperienceHighlights';
import { Button } from '../ui/button';
import VibeRatingSection from '../VibeRatingTrigger';
import { useVibeRating } from '../hooks/useVibeRating';

export default function PlacePage() {
  const { placeId } = useParams();
  const { place, nearbyPlaces, loading, error, refreshPlace } = usePlace(placeId);
    const { userRating } = useVibeRating(placeId);
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Discovering this amazing place...</p>
        </div>
      </div>
    );
  }

  if (error || !place) {
    throw new Error("Failed to load place details: " + (error || "Place not found"));
  }
  const handleRatingComplete = () => {
    // Refresh place data to show updated vibe ratings
    refreshPlace();
  };


  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <PlaceHero place={place} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4">
        {/* Image Gallery */}
        <section className="py-8">
          <ImageGallery images={place.images} mainImage={place.mainImage} />
        </section>

        {/* Vibe Experience - The Star of the Show */}
        <section className="py-8">
          {console.log("Place vibe ratings:", place.vibeRatings)}
          <VibeExperience vibeRatings={place.vibeRatings} />
        </section>
     
        {/* Experience Highlights */}
        {(place.description || place.history || place.facts?.length > 0) && (
          <section className="py-8">
            <ExperienceHighlights
              description={place.description}
              history={place.history}
              facts={place.facts}
            />
          </section>
        )}

        {/* Practical Information */}
        <section className="py-8">
          <PracticalInfo place={place} />
        </section>

        {/* Nearby Places */}
        {nearbyPlaces && nearbyPlaces.length > 0 && (
          <section className="py-12">
            <NearbyPlaces places={nearbyPlaces} currentPlaceId={place._id} />
          </section>
        )}

          {/* Add Vibe Rating Section - Simple and integrated */}
        <VibeRatingSection
          placeId={placeId}
          placeName={place.name}
          userRating={userRating}
          onRatingComplete={handleRatingComplete}
        />

      </main>
    </div>
  );
}