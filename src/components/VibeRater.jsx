// src/components/places/VibeRater.jsx
import { useState, useEffect } from 'react';
import { Sparkles, X, Send, CheckCircle, MessageCircle, ThumbsUp } from 'lucide-react';
import { useVibeRating } from './hooks/useVibeRating';
import { Button } from './ui/button';
import vibeConfig from './utils/vibeConfig';
// const vibeConfig = {
//   serene: { 
//     label: 'Serene', 
//     emoji: '😌',
//     color: '#3b82f6',
//     question: 'How peaceful?'
//   },
//   adventurous: { 
//     label: 'Adventurous', 
//     emoji: '🧗',
//     color: '#10b981',
//     question: 'How exciting?'
//   },
//   cultural: { 
//     label: 'Cultural', 
//     emoji: '🎭',
//     color: '#8b5cf6',
//     question: 'How cultural?'
//   },
//   romantic: { 
//     label: 'Romantic', 
//     emoji: '💕',
//     color: '#ec4899',
//     question: 'How romantic?'
//   },
//   familyFriendly: { 
//     label: 'Family', 
//     emoji: '👨‍👩‍👧‍👦',
//     color: '#f59e0b',
//     question: 'How family-friendly?'
//   },
//   luxury: { 
//     label: 'Luxury', 
//     emoji: '💎',
//     color: '#fbbf24',
//     question: 'How luxurious?'
//   },
//   instaFamous: { 
//     label: 'Instagram', 
//     emoji: '📸',
//     color: '#f43f5e',
//     question: 'How Instagrammable?'
//   },
//   authentic: { 
//     label: 'Authentic', 
//     emoji: '🌟',
//     color: '#eab308',
//     question: 'How authentic?'
//   },
//   mindBlowing: { 
//     label: 'Mind-blowing', 
//     emoji: '🤯',
//     color: '#6366f1',
//     question: 'How mind-blowing?'
//   },
//   electrifying: { 
//     label: 'Electrifying', 
//     emoji: '⚡',
//     color: '#06b6d4',
//     question: 'How energetic?'
//   }
// };

const VibeSlider = ({ vibe, value, onChange, color }) => {
  const intensityLabels = ['None', 'Slight', 'Moderate', 'Strong', 'Extreme'];
  
  return (
    <div className="space-y-4 p-4 rounded-xl bg-gray-50/50 dark:bg-gray-800/30 hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors">
      {/* Labels */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{vibeConfig[vibe].emoji}</span>
          <div>
            <div className="font-semibold text-foreground">{vibeConfig[vibe].label}</div>
            <div className="text-sm text-muted-foreground">{vibeConfig[vibe].question}</div>
          </div>
        </div>
        <div 
          className="text-lg font-bold px-3 py-1 rounded-full bg-white dark:bg-gray-800 shadow-sm border"
          style={{ color, borderColor: `${color}20` }}
        >
          {value}%
        </div>
      </div>

      {/* Slider */}
      <input
        type="range"
        min="0"
        max="100"
        step="25"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
        style={{
          background: `linear-gradient(to right, ${color}20, ${color})`
        }}
      />

      {/* Intensity Labels */}
      <div className="flex justify-between text-xs text-muted-foreground px-1">
        {intensityLabels.map((label, index) => (
          <span 
            key={index}
            className={`transition-all ${
              value >= index * 25 ? 'font-semibold' : ''
            }`}
            style={{ 
              color: value >= index * 25 ? color : undefined 
            }}
          >
            {label}
          </span>
        ))}
      </div>
    </div>
  );
};

const CommentSection = ({ comment, onChange, onBack, onSubmit, isSubmitting, hasRatings }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const quickComments = [
    "Absolutely loved the atmosphere!",
    "Perfect spot for photos",
    "Great for families",
    "Very peaceful and relaxing",
    "Worth the visit!",
    "Hidden gem 💎"
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3">
          <MessageCircle className="h-6 w-6 text-white" />
        </div>
        <h3 className="text-xl font-bold mb-2 text-foreground">Add a Comment</h3>
        <p className="text-muted-foreground text-sm">
          Help others with your experience (optional)
        </p>
      </div>

      {/* Quick Comments */}
      {!isExpanded && (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">Quick suggestions:</p>
          <div className="grid grid-cols-2 gap-2">
            {quickComments.map((quickComment, index) => (
              <button
                key={index}
                onClick={() => {
                  onChange(quickComment);
                  setIsExpanded(true);
                }}
                className="p-3 text-left text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg border border-transparent hover:border-gray-300 dark:hover:border-gray-600 transition-all"
              >
                {quickComment}
              </button>
            ))}
          </div>
          <button
            onClick={() => setIsExpanded(true)}
            className="w-full p-3 text-sm text-muted-foreground hover:text-foreground border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
          >
            Or write your own...
          </button>
        </div>
      )}

      {/* Expanded Textarea */}
      {isExpanded && (
        <div className="space-y-4">
          <textarea
            value={comment}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Share what made this place special..."
            className="w-full h-32 p-4 border border-gray-300 dark:border-gray-600 rounded-xl resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm bg-white dark:bg-gray-800 text-foreground placeholder:text-muted-foreground transition-all"
            autoFocus
          />
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>Your comment helps other travelers</span>
            <span>{comment.length}/200</span>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1 border-gray-300 dark:border-gray-600 text-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          Back to Ratings
        </Button>
        <Button
          onClick={onSubmit}
          disabled={!hasRatings || isSubmitting}
          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all"
        >
          {isSubmitting ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              Submit Review
            </>
          )}
        </Button>
      </div>
    </div>
  );
};

export default function VibeRater({ placeId, onClose, onRatingComplete }) {
  const { userRating, submitVibeRating, isSubmitting } = useVibeRating(placeId);
  const [ratings, setRatings] = useState({});
  const [comment, setComment] = useState('');
  const [showComment, setShowComment] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const vibeTypes = Object.keys(vibeConfig);
  const totalSteps = vibeTypes.length;

  // Initialize ratings
  useEffect(() => {
    const initialRatings = {};
    vibeTypes.forEach(vibe => {
      initialRatings[vibe] = userRating?.ratings?.[vibe] || 0;
    });
    setRatings(initialRatings);
    setComment(userRating?.comment || '');
  }, [userRating]);

  const handleRatingChange = (vibe, value) => {
    setRatings(prev => ({ ...prev, [vibe]: value }));
  };

  const handleSubmit = async () => {
    try {
      await submitVibeRating(ratings, comment);
      setIsComplete(true);
      setTimeout(() => {
        onClose();
        if (onRatingComplete) onRatingComplete();
      }, 1500);
    } catch (error) {
      // Error handled in hook
    }
  };

  const hasRatings = Object.values(ratings).some(rating => rating > 0);
  const completedCount = Object.values(ratings).filter(r => r > 0).length;
  const totalRating = Object.values(ratings).reduce((sum, rating) => sum + rating, 0) / completedCount;

  if (isComplete) {
    return (
      <div className="bg-background rounded-2xl p-8 max-w-md w-full mx-4 border shadow-lg text-center">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="h-8 w-8 text-white" />
        </div>
        <h3 className="text-xl font-bold mb-2 text-foreground">Review Submitted!</h3>
        <p className="text-muted-foreground mb-4">
          Thanks for sharing your experience
        </p>
        <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm">
          <ThumbsUp className="h-3 w-3" />
          {Math.round(totalRating)}% average rating
        </div>
      </div>
    );
  }

  if (showComment) {
    return (
      <div className="bg-background rounded-2xl p-6 max-w-md w-full mx-4 border shadow-lg">
        <CommentSection
          comment={comment}
          onChange={setComment}
          onBack={() => setShowComment(false)}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          hasRatings={hasRatings}
        />
      </div>
    );
  }

  return (
    <div className="bg-background rounded-2xl p-6 max-w-md w-full mx-4 border shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-500" />
          <span className="font-semibold text-foreground">Rate the Vibes</span>
        </div>
        <button
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>{completedCount} of {totalSteps} rated</span>
          <span>{Math.round((completedCount / totalSteps) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div 
            className="h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
            style={{ width: `${(completedCount / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Vibes Grid */}
      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {vibeTypes.map((vibe) => (
          <VibeSlider
            key={vibe}
            vibe={vibe}
            value={ratings[vibe]}
            onChange={(value) => handleRatingChange(vibe, value)}
            color={vibeConfig[vibe].color}
          />
        ))}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 mt-6">
        <Button
          onClick={() => setShowComment(true)}
          disabled={!hasRatings}
          variant={hasRatings ? "default" : "outline"}
          className="w-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-foreground border-gray-300 dark:border-gray-600"
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          {comment ? 'Edit Comment' : 'Add Comment'}
          {comment && (
            <span className="ml-2 text-xs bg-purple-500 text-white px-1.5 py-0.5 rounded-full">
              ✓
            </span>
          )}
        </Button>

        <Button
          onClick={handleSubmit}
          disabled={!hasRatings || isSubmitting}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-lg hover:shadow-xl transition-all"
        >
          {isSubmitting ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" />
              Submit Review
              {completedCount > 0 && (
                <span className="ml-2 text-xs bg-white/20 px-1.5 py-0.5 rounded-full">
                  {completedCount} rated
                </span>
              )}
            </>
          )}
        </Button>
      </div>

      {/* Quick Tips */}
      <div className="text-xs text-muted-foreground text-center mt-4 space-y-1">
        <p>✨ Slide to rate each vibe</p>
        <p>💬 Comments help other travelers discover great spots</p>
      </div>
    </div>
  );
}