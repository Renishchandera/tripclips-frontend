// src/components/places/VibeExperience.jsx
import { useState } from 'react';
import { Sparkles, TrendingUp, Heart, Camera, Star, Mountain, Castle, Palette } from 'lucide-react';

const vibeConfig = {
  serene: { 
    label: 'Serene & Peaceful', 
    emoji: '😌',
    icon: Mountain,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    textColor: 'text-blue-700',
    description: 'Tranquil atmosphere perfect for relaxation'
  },
  adventurous: { 
    label: 'Adventurous', 
    emoji: '🧗',
    icon: TrendingUp,
    color: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
    textColor: 'text-green-700',
    description: 'Thrilling experiences and exciting activities'
  },
  cultural: { 
    label: 'Cultural', 
    emoji: '🎭',
    icon: Castle,
    color: 'from-purple-500 to-violet-500',
    bgColor: 'bg-purple-50',
    textColor: 'text-purple-700',
    description: 'Rich heritage and traditional experiences'
  },
  romantic: { 
    label: 'Romantic', 
    emoji: '💕',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    textColor: 'text-pink-700',
    description: 'Perfect for couples and special moments'
  },
  familyFriendly: { 
    label: 'Family Friendly', 
    emoji: '👨‍👩‍👧‍👦',
    color: 'from-orange-500 to-amber-500',
    bgColor: 'bg-orange-50',
    textColor: 'text-orange-700',
    description: 'Great for visitors of all ages'
  },
  luxury: { 
    label: 'Luxury', 
    emoji: '💎',
    icon: Star,
    color: 'from-amber-500 to-yellow-500',
    bgColor: 'bg-amber-50',
    textColor: 'text-amber-700',
    description: 'Premium experiences and high-end amenities'
  },
  instaFamous: { 
    label: 'Instagrammable', 
    emoji: '📸',
    icon: Camera,
    color: 'from-rose-500 to-red-500',
    bgColor: 'bg-rose-50',
    textColor: 'text-rose-700',
    description: 'Picture-perfect spots for amazing photos'
  },
  authentic: { 
    label: 'Authentic', 
    emoji: '🌟',
    icon: Sparkles,
    color: 'from-yellow-500 to-orange-500',
    bgColor: 'bg-yellow-50',
    textColor: 'text-yellow-700',
    description: 'Genuine local experiences'
  },
  mindBlowing: { 
    label: 'Mind-blowing', 
    emoji: '🤯',
    color: 'from-indigo-500 to-purple-500',
    bgColor: 'bg-indigo-50',
    textColor: 'text-indigo-700',
    description: 'Awe-inspiring and unforgettable'
  },
  electrifying: { 
    label: 'Electrifying', 
    emoji: '⚡',
    color: 'from-cyan-500 to-blue-500',
    bgColor: 'bg-cyan-50',
    textColor: 'text-cyan-700',
    description: 'High-energy and vibrant atmosphere'
  }
};

export default function VibeExperience({ vibeRatings }) {
  const [selectedVibe, setSelectedVibe] = useState(null);

  // Debug log to see the actual structure
  console.log("Vibe ratings received:", vibeRatings);

  if (!vibeRatings) {
    console.log("No vibeRatings provided");
    return null;
  }

  // Extract average scores from the nested structure
  const getAverageScores = () => {
    const scores = {};
    Object.keys(vibeConfig).forEach(vibeType => {
      if (vibeRatings[vibeType] && typeof vibeRatings[vibeType] === 'object') {
        // Handle proper structure: { total, count, average }
        scores[vibeType] = vibeRatings[vibeType].average || 0;
      } else if (typeof vibeRatings[vibeType] === 'number') {
        // Handle if it's already a number (fallback)
        scores[vibeType] = vibeRatings[vibeType];
      } else {
        scores[vibeType] = 0;
      }
    });
    return scores;
  };

  const averageScores = getAverageScores();
  console.log("Processed average scores:", averageScores);

  // Filter out vibes with 0 score and sort by score
  const activeVibes = Object.entries(averageScores)
    .filter(([_, score]) => score > 0)
    .sort(([_, a], [__, b]) => b - a);

  console.log("Active vibes:", activeVibes);

  if (activeVibes.length === 0) {
    console.log("No active vibes found");
    return (
      <div className="max-w-6xl mx-auto text-center py-12">
        <div className="inline-flex items-center gap-3 bg-muted text-muted-foreground px-6 py-3 rounded-full mb-4">
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold text-lg">Vibe Experience</span>
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Vibe Ratings Coming Soon
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Be the first to rate the vibes of this place!
        </p>
      </div>
    );
  }

  const topVibe = activeVibes[0];
  const topVibeConfig = vibeConfig[topVibe[0]];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full mb-4">
          <Sparkles className="h-5 w-5" />
          <span className="font-semibold text-lg">Vibe Experience</span>
        </div>
        <h2 className="text-3xl font-bold text-foreground mb-2">
          Feel the Atmosphere
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Discover what makes this place truly special through its unique vibes and energy
        </p>
      </div>

      {/* Main Vibe Showcase */}
      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Dominant Vibe */}
        <div 
          className="lg:col-span-2 rounded-2xl p-8 text-white relative overflow-hidden group cursor-pointer transform hover:scale-[1.02] transition-all duration-300"
          onClick={() => setSelectedVibe(topVibe[0])}
        >
          <div className={`absolute inset-0 bg-gradient-to-br ${topVibeConfig.color} opacity-90`} />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{topVibeConfig.emoji}</span>
              <div>
                <div className="text-sm opacity-90">Dominant Vibe</div>
                <h3 className="text-2xl font-bold">{topVibeConfig.label}</h3>
              </div>
            </div>
            
            <p className="text-lg mb-6 opacity-95">{topVibeConfig.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="text-5xl font-bold">{topVibe[1]}%</div>
              <div className="text-right">
                <div className="text-sm opacity-90">Vibe Intensity</div>
                <div className="w-32 bg-white/30 rounded-full h-3">
                  <div 
                    className="bg-white rounded-full h-3 transition-all duration-1000"
                    style={{ width: `${topVibe[1]}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vibe Stats */}
        <div className="bg-muted/50 rounded-2xl p-6">
          <h4 className="font-semibold text-lg mb-4">Vibe Breakdown</h4>
          <div className="space-y-4">
            {activeVibes.slice(0, 4).map(([vibe, score]) => {
              const config = vibeConfig[vibe];
              return (
                <div 
                  key={vibe}
                  className="flex items-center justify-between p-3 rounded-lg bg-background hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedVibe(vibe)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{config.emoji}</span>
                    <div>
                      <div className="font-medium text-sm">{config.label}</div>
                      <div className="text-xs text-muted-foreground">{score}% match</div>
                    </div>
                  </div>
                  <div className="w-16 bg-muted rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full bg-gradient-to-r ${config.color}`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* All Vibes Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {activeVibes.map(([vibe, score]) => {
          const config = vibeConfig[vibe];
          const isSelected = selectedVibe === vibe;
          
          return (
            <div
              key={vibe}
              className={`rounded-xl p-4 text-center cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                isSelected 
                  ? `ring-2 ring-offset-2 ${config.bgColor.replace('bg-', 'ring-')}`
                  : 'bg-muted/30 hover:bg-muted/50'
              }`}
              onClick={() => setSelectedVibe(isSelected ? null : vibe)}
            >
              <div className="text-3xl mb-2">{config.emoji}</div>
              <div className={`font-semibold text-sm mb-1 ${config.textColor}`}>
                {config.label}
              </div>
              <div className="text-xs text-muted-foreground">{score}%</div>
              <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                <div 
                  className={`h-1.5 rounded-full bg-gradient-to-r ${config.color}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Vibe Detail Modal */}
      {selectedVibe && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-background rounded-2xl max-w-md w-full p-6">
            <div className="text-center">
              <span className="text-5xl mb-4 block">{vibeConfig[selectedVibe].emoji}</span>
              <h3 className="text-2xl font-bold mb-2">{vibeConfig[selectedVibe].label}</h3>
              <p className="text-muted-foreground mb-4">{vibeConfig[selectedVibe].description}</p>
              <div className="text-4xl font-bold text-primary mb-4">
                {averageScores[selectedVibe]}% Average
              </div>
              <button
                onClick={() => setSelectedVibe(null)}
                className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-semibold hover:bg-primary/90 transition-colors"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}