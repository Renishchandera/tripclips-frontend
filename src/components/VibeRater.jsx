// src/components/places/VibeRater.jsx
import { useState, useEffect } from 'react';
import { Sparkles, Heart, Camera, Star, Send, X } from 'lucide-react';
import { useVibeRating } from './hooks/useVibeRating';
import { Button } from './ui/button';

const vibeConfig = {
  serene: { 
    label: 'Serene & Peaceful', 
    emoji: '😌',
    color: 'from-blue-500 to-cyan-500',
    question: 'How peaceful was it?'
  },
  adventurous: { 
    label: 'Adventurous', 
    emoji: '🧗',
    color: 'from-green-500 to-emerald-500',
    question: 'How exciting was it?'
  },
  cultural: { 
    label: 'Cultural', 
    emoji: '🎭',
    color: 'from-purple-500 to-violet-500',
    question: 'How culturally rich?'
  },
  romantic: { 
    label: 'Romantic', 
    emoji: '💕',
    color: 'from-pink-500 to-rose-500',
    question: 'How romantic?'
  },
  familyFriendly: { 
    label: 'Family Friendly', 
    emoji: '👨‍👩‍👧‍👦',
    color: 'from-orange-500 to-amber-500',
    question: 'How family-friendly?'
  },
  luxury: { 
    label: 'Luxury', 
    emoji: '💎',
    color: 'from-amber-500 to-yellow-500',
    question: 'How luxurious?'
  },
  instaFamous: { 
    label: 'Instagrammable', 
    emoji: '📸',
    color: 'from-rose-500 to-red-500',
    question: 'How Instagram-worthy?'
  },
  authentic: { 
    label: 'Authentic', 
    emoji: '🌟',
    color: 'from-yellow-500 to-orange-500',
    question: 'How authentic?'
  },
  mindBlowing: { 
    label: 'Mind-blowing', 
    emoji: '🤯',
    color: 'from-indigo-500 to-purple-500',
    question: 'How mind-blowing?'
  },
  electrifying: { 
    label: 'Electrifying', 
    emoji: '⚡',
    color: 'from-cyan-500 to-blue-500',
    question: 'How energetic?'
  }
};

const ScoreButton = ({ score, isSelected, onSelect, color }) => {
  const getScoreLabel = (score) => {
    if (score <= 20) return 'Not at all';
    if (score <= 40) return 'Slightly';
    if (score <= 60) return 'Moderately';
    if (score <= 80) return 'Very';
    return 'Extremely';
  };

  return (
    <button
      className={`
        flex flex-col items-center p-3 rounded-xl transition-all duration-200 border-2
        ${isSelected 
          ? `bg-gradient-to-br ${color} text-white border-transparent shadow-md scale-105` 
          : 'bg-background text-foreground border-border hover:border-muted-foreground/30 hover:bg-accent/50 dark:bg-card dark:border-muted dark:hover:border-muted-foreground/50'
        }
      `}
      onClick={() => onSelect(score)}
    >
      <span className="text-xl font-bold mb-1">{score}</span>
      <span className="text-xs opacity-90">{getScoreLabel(score)}</span>
    </button>
  );
};

export default function VibeRater({ placeId, placeName, onClose, onRatingComplete }) {
  const { userRating, submitVibeRating, isSubmitting } = useVibeRating(placeId);
  const [currentStep, setCurrentStep] = useState(0);
  const [ratings, setRatings] = useState({});
  const [comment, setComment] = useState('');
  const [showComment, setShowComment] = useState(false);

  const vibeTypes = Object.keys(vibeConfig);
  const currentVibe = vibeTypes[currentStep];
  const currentConfig = vibeConfig[currentVibe];

  // Initialize with user's existing ratings
  useEffect(() => {
    if (userRating?.ratings) {
      setRatings(userRating.ratings);
    }
  }, [userRating]);

  const handleScoreSelect = (score) => {
    const newRatings = { ...ratings, [currentVibe]: score };
    setRatings(newRatings);

    // Auto-advance or show comment
    if (currentStep < vibeTypes.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      setShowComment(true);
    }
  };

  const handleSubmit = async () => {
    try {
      await submitVibeRating(ratings, comment);
      if (onRatingComplete) {
        onRatingComplete();
      }
      onClose();
    } catch (error) {
      // Error handling is done in the hook
    }
  };

  const progress = ((currentStep + 1) / vibeTypes.length) * 100;

  if (showComment) {
    return (
      <div className="bg-background dark:bg-card rounded-2xl p-6 max-w-md w-full mx-4 border border-border dark:border-muted shadow-lg">
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-foreground">Almost done! 🎉</h3>
          <p className="text-muted-foreground text-sm">
            Add a comment to help other travelers
          </p>
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What made this place special? (optional)"
          className="w-full h-24 p-3 border border-border dark:border-muted rounded-xl resize-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-background dark:bg-card text-foreground placeholder:text-muted-foreground"
        />

        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            onClick={() => setShowComment(false)}
            className="flex-1 border-border dark:border-muted text-foreground hover:bg-accent dark:hover:bg-muted"
          >
            Back
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isSubmitting ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Submit
              </>
            )}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background dark:bg-card rounded-2xl p-6 max-w-md w-full mx-4 border border-border dark:border-muted shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          <span className="font-semibold text-foreground">Rate the Vibes</span>
        </div>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>{currentStep + 1} of {vibeTypes.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Current Vibe */}
      <div className="text-center mb-6">
        <div className="text-4xl mb-3">{currentConfig.emoji}</div>
        <h3 className="text-lg font-semibold mb-1 text-foreground">{currentConfig.label}</h3>
        <p className="text-muted-foreground text-sm">{currentConfig.question}</p>
      </div>

      {/* Score Selection */}
      <div className="grid grid-cols-5 gap-2 mb-6">
        {[0, 25, 50, 75, 100].map(score => (
          <ScoreButton
            key={score}
            score={score}
            isSelected={ratings[currentVibe] === score}
            onSelect={handleScoreSelect}
            color={currentConfig.color}
          />
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="ghost"
          onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
          disabled={currentStep === 0}
          size="sm"
          className="text-foreground hover:bg-accent dark:hover:bg-muted"
        >
          Back
        </Button>
        
        <Button
          variant="ghost"
          onClick={() => setCurrentStep(Math.min(vibeTypes.length - 1, currentStep + 1))}
          size="sm"
          className="text-foreground hover:bg-accent dark:hover:bg-muted"
        >
          Skip
        </Button>
      </div>
    </div>
  );
}