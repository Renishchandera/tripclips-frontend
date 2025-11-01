// src/components/places/VibeRatingSection.jsx
import { useState } from 'react';
import { Sparkles, ThumbsUp, Star, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import VibeRater from './VibeRater';

export default function VibeRatingSection({ placeId, placeName, userRating, onRatingComplete }) {
  const [showRater, setShowRater] = useState(false);

  const handleRatingComplete = () => {
    setShowRater(false);
    if (onRatingComplete) onRatingComplete();
  };

  if (showRater) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
        <VibeRater
          placeId={placeId}
          onClose={() => setShowRater(false)}
          onRatingComplete={handleRatingComplete}
        />
      </div>
    );
  }

  return (
    <section className="py-8 border-t">
      <div className="max-w-2xl mx-auto text-center">
        {/* Header */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full mb-4">
          <Sparkles className="h-4 w-4" />
          <span className="text-sm font-medium">Share Your Experience</span>
        </div>
        
        <h3 className="text-2xl font-bold mb-3 text-foreground">
          How was the vibe?
        </h3>
        
        <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm">
          Rate the different vibes and share what made this place special
        </p>

        {/* User Stats */}
        {userRating && (
          <div className="inline-flex items-center gap-3 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm mb-4 border border-green-200">
            <Star className="h-3 w-3 fill-current" />
            <span>You rated this place</span>
            {userRating.comment && (
              <>
                <div className="w-1 h-1 bg-green-400 rounded-full" />
                <MessageCircle className="h-3 w-3" />
                <span>With a comment</span>
              </>
            )}
          </div>
        )}

        {/* CTA Button */}
        <Button
          onClick={() => setShowRater(true)}
          size="lg"
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
        >
          <ThumbsUp className="h-5 w-5 mr-2" />
          {userRating ? 'Update Review' : 'Share Your Review'}
        </Button>

        {/* Benefits */}
        <div className="flex justify-center gap-6 mt-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full" />
            <span>Help fellow travelers</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-pink-500 rounded-full" />
            <span>Quick & meaningful</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            <span>Share insights</span>
          </div>
        </div>
      </div>
    </section>
  );
}