// src/components/places/VibeExperience.jsx
import { useState, useMemo } from 'react';
import { Sparkles, ChevronDown, ChevronUp, TrendingUp, Zap, Award, Star } from 'lucide-react';
import vibeConfig from '../utils/vibeConfig';

// Vibe Intensity with better visual
const VibeIntensity = ({ score, size = "md", showLabel = false }) => {
  const sizes = {
    sm: "w-16 h-2",
    md: "w-24 h-2.5", 
    lg: "w-32 h-3",
    xl: "w-40 h-3"
  };

  const getIntensityColor = (score) => {
    if (score < 30) return 'from-gray-400 to-gray-500';
    if (score < 60) return 'from-yellow-400 to-orange-400';
    if (score < 80) return 'from-orange-400 to-red-400';
    return 'from-red-400 to-purple-600';
  };

  return (
    <div className="flex items-center gap-3">
      {showLabel && (
        <div className="text-xs text-muted-foreground font-medium min-w-12">
          {score}% intense
        </div>
      )}
      <div className={`${sizes[size]} bg-muted rounded-full overflow-hidden flex-1`}>
        <div 
          className={`h-full rounded-full bg-gradient-to-r ${getIntensityColor(score)} transition-all duration-1000 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
};

// Enhanced Vibe Card for expanded view
const VibeCard = ({ vibe, score, isExpanded, onClick }) => {
  const config = vibeConfig[vibe];
  
  return (
    <div 
      className={`
        bg-background dark:bg-card rounded-xl border-2 transition-all duration-300 cursor-pointer group
        ${isExpanded ? 'shadow-lg scale-105' : 'shadow-md hover:shadow-lg'}
        ${isExpanded ? config.borderColor : 'border-border dark:border-muted hover:border-muted-foreground/30'}
        ${isExpanded ? config.bgColor : 'hover:bg-accent dark:hover:bg-muted'}
      `}
      onClick={onClick}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{config.emoji}</span>
            <div className="text-left">
              <div className={`font-bold text-lg ${config.textColor}`}>
                {config.label}
              </div>
              <div className="text-sm text-muted-foreground font-medium">{score}% intensity</div>
            </div>
          </div>
          <div className="text-2xl">{config.icon}</div>
        </div>
        
        <VibeIntensity score={score} size="md" />
        
        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-border dark:border-muted">
            <p className="text-sm text-foreground leading-relaxed">{config.description}</p>
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-muted-foreground">Community rated</span>
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Enhanced Vibe Summary - More prominent and informative
const VibeSummary = ({ topVibes, totalVibes, onExpand }) => {
  if (!topVibes.length) return null;

  const topVibe = topVibes[0];
  const secondVibe = topVibes[1];
  const thirdVibe = topVibes[2];

  return (
    <div className="bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-pink-900/20 rounded-2xl p-6 border-2 border-purple-100 dark:border-purple-800/30 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Vibe Experience</h3>
              <p className="text-muted-foreground">Feel the energy of this place</p>
            </div>
          </div>
          
          {/* Top Vibe Highlight */}
          <div className="bg-background dark:bg-card rounded-xl p-4 shadow-sm border border-border dark:border-muted mb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{vibeConfig[topVibe[0]].emoji}</span>
                <div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wide font-semibold">Dominant Vibe</div>
                  <div className="text-xl font-bold text-foreground">{vibeConfig[topVibe[0]].label}</div>
                  <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {topVibe[1]}% intensity
                  </div>
                </div>
              </div>
              <VibeIntensity score={topVibe[1]} size="lg" showLabel={false} />
            </div>
          </div>
        </div>
        
        <button
          onClick={onExpand}
          className="flex items-center gap-2 bg-background dark:bg-card text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 px-4 py-2 rounded-lg font-semibold shadow-sm hover:shadow-md transition-all border border-purple-200 dark:border-purple-800 group-hover:border-purple-300 dark:group-hover:border-purple-700"
        >
          Explore All Vibes
          <ChevronDown className="h-4 w-4 group-hover:transform group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>

      {/* Secondary Vibes */}
      <div className="grid grid-cols-2 gap-3">
        {secondVibe && (
          <div className="bg-background/80 dark:bg-card/80 rounded-lg p-3 border border-border dark:border-muted">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{vibeConfig[secondVibe[0]].emoji}</span>
              <span className="font-semibold text-foreground text-sm">{vibeConfig[secondVibe[0]].label}</span>
            </div>
            <VibeIntensity score={secondVibe[1]} size="sm" />
          </div>
        )}
        
        {thirdVibe && (
          <div className="bg-background/80 dark:bg-card/80 rounded-lg p-3 border border-border dark:border-muted">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{vibeConfig[thirdVibe[0]].emoji}</span>
              <span className="font-semibold text-foreground text-sm">{vibeConfig[thirdVibe[0]].label}</span>
            </div>
            <VibeIntensity score={thirdVibe[1]} size="sm" />
          </div>
        )}
      </div>

      {/* Stats Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-200 dark:border-purple-800">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span>{totalVibes} vibes detected</span>
          </div>
          <div className="flex items-center gap-1">
            <Zap className="h-4 w-4 text-yellow-500" />
            <span>Community powered</span>
          </div>
        </div>
        <div className="text-xs text-muted-foreground bg-background dark:bg-card px-2 py-1 rounded-full border border-border dark:border-muted">
          Click to explore deeper
        </div>
      </div>
    </div>
  );
};

export default function VibeExperience({ vibeRatings }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedVibe, setSelectedVibe] = useState(null);

  // Process vibe data
  const { averageScores, activeVibes, totalIntensity } = useMemo(() => {
    if (!vibeRatings) return { averageScores: {}, activeVibes: [], totalIntensity: 0 };

    const scores = {};
    Object.keys(vibeConfig).forEach(vibeType => {
      if (vibeRatings[vibeType] && typeof vibeRatings[vibeType] === 'object') {
        scores[vibeType] = Math.round(vibeRatings[vibeType].average || 0);
      } else if (typeof vibeRatings[vibeType] === 'number') {
        scores[vibeType] = Math.round(vibeRatings[vibeType]);
      } else {
        scores[vibeType] = 0;
      }
    });

    const active = Object.entries(scores)
      .filter(([_, score]) => score > 0)
      .sort(([_, a], [__, b]) => b - a);

    const totalIntensity = active.reduce((sum, [_, score]) => sum + score, 0) / active.length;

    return { 
      averageScores: scores, 
      activeVibes: active,
      totalIntensity: Math.round(totalIntensity)
    };
  }, [vibeRatings]);

  if (!vibeRatings || activeVibes.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900/20 dark:to-blue-900/20 rounded-2xl p-8 text-center border-2 border-border dark:border-muted">
        <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full mb-4 shadow-lg">
          <Sparkles className="h-6 w-6" />
          <span className="font-bold text-lg">Vibe Experience</span>
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-3">No Vibes Yet</h3>
        <p className="text-muted-foreground text-lg max-w-md mx-auto mb-6">
          Be the first to map the energy signature of this place!
        </p>
        <div className="inline-flex gap-2 bg-background/80 dark:bg-card/80 rounded-full px-6 py-3 border border-border dark:border-muted">
          <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse" />
          <div className="w-3 h-3 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Collapsed View - Now much more prominent */}
      {!isExpanded && (
        <VibeSummary 
          topVibes={activeVibes}
          totalVibes={activeVibes.length}
          onExpand={() => setIsExpanded(true)} 
        />
      )}

      {/* Expanded View */}
      {isExpanded && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-3xl font-bold text-foreground flex items-center gap-3">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-xl">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                Vibe Experience
              </h3>
              <p className="text-muted-foreground text-lg mt-2">
                Explore the complete energy signature of this place
              </p>
            </div>
            
            <button
              onClick={() => setIsExpanded(false)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-semibold bg-background dark:bg-card px-4 py-2 rounded-lg border border-border dark:border-muted shadow-sm hover:shadow-md transition-all"
            >
              <ChevronUp className="h-5 w-5" />
              Collapse
            </button>
          </div>

          {/* Overall Intensity */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm opacity-90 mb-1">Overall Vibe Intensity</div>
                <div className="text-4xl font-bold">{totalIntensity}%</div>
                <div className="text-sm opacity-90 mt-1">{activeVibes.length} unique vibes detected</div>
              </div>
              <div className="text-right">
                <div className="text-5xl">🎯</div>
                <div className="text-sm opacity-90">Energy Signature</div>
              </div>
            </div>
          </div>

          {/* All Vibes Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeVibes.map(([vibe, score]) => (
              <VibeCard
                key={vibe}
                vibe={vibe}
                score={score}
                isExpanded={selectedVibe === vibe}
                onClick={() => setSelectedVibe(selectedVibe === vibe ? null : vibe)}
              />
            ))}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-4 gap-4 text-center">
            <div className="bg-background dark:bg-card rounded-xl p-4 border-2 border-purple-100 dark:border-purple-800 shadow-sm">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{activeVibes.length}</div>
              <div className="text-sm text-muted-foreground font-medium">Total Vibes</div>
            </div>
            <div className="bg-background dark:bg-card rounded-xl p-4 border-2 border-pink-100 dark:border-pink-800 shadow-sm">
              <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">{totalIntensity}%</div>
              <div className="text-sm text-muted-foreground font-medium">Avg Intensity</div>
            </div>
            <div className="bg-background dark:bg-card rounded-xl p-4 border-2 border-blue-100 dark:border-blue-800 shadow-sm">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{activeVibes[0][1]}%</div>
              <div className="text-sm text-muted-foreground font-medium">Top Vibe</div>
            </div>
            <div className="bg-background dark:bg-card rounded-xl p-4 border-2 border-green-100 dark:border-green-800 shadow-sm">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                {activeVibes.length >= 2 ? activeVibes[1][1] : 0}%
              </div>
              <div className="text-sm text-muted-foreground font-medium">2nd Vibe</div>
            </div>
          </div>
        </div>
      )}

      {/* Vibe Detail Modal */}
      {selectedVibe && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedVibe(null)}
        >
          <div 
            className="bg-background dark:bg-card rounded-2xl max-w-md w-full p-6 shadow-2xl border-2 border-purple-100 dark:border-purple-800"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <span className="text-6xl mb-4 block">{vibeConfig[selectedVibe].emoji}</span>
              <h3 className="text-2xl font-bold mb-2 text-foreground">{vibeConfig[selectedVibe].label}</h3>
              <p className="text-muted-foreground mb-4 text-lg">{vibeConfig[selectedVibe].description}</p>
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                {averageScores[selectedVibe]}% Intensity
              </div>
              <VibeIntensity score={averageScores[selectedVibe]} size="xl" showLabel={false} />
              <button
                onClick={() => setSelectedVibe(null)}
                className="mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl"
              >
                Amazing!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}