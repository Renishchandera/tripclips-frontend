// src/components/places/VibeRatingSection.jsx
import { useState } from 'react';
import { Sparkles, ThumbsUp } from 'lucide-react';
import { Button } from './ui/button';
import VibeRater from './VibeRater';

export default function VibeRatingSection({ placeId, placeName, userRating, onRatingComplete }) {
  const [showRater, setShowRater] = useState(false);

  const handleRatingComplete = () => {
    setShowRater(false);
    if (onRatingComplete) {
      onRatingComplete();
    }
  };

  if (showRater) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <VibeRater
          placeId={placeId}
          placeName={placeName}
          onClose={() => setShowRater(false)}
          onRatingComplete={handleRatingComplete}
        />
      </div>
    );
  }

  return (
    <section className="py-8 border-t">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-muted-foreground mb-4">
          <Sparkles className="h-5 w-5" />
          <span className="font-medium">Help others discover this place</span>
        </div>
        
        <h3 className="text-2xl font-bold mb-4">
          How was your experience?
        </h3>
        
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Rate the vibes to help fellow travelers understand what makes this place special
        </p>

        <Button
          onClick={() => setShowRater(true)}
          size="lg"
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
        >
          <ThumbsUp className="h-5 w-5 mr-2" />
          {userRating ? 'Update Your Rating' : 'Rate the Vibes'}
        </Button>

        {userRating && (
          <p className="text-sm text-muted-foreground mt-3">
            You rated this place • Thanks for contributing!
          </p>
        )}
      </div>
    </section>
  );
}