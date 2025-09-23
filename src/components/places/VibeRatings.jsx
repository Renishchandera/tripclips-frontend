// components/places/VibeRatings.jsx
import { Star, TrendingUp } from 'lucide-react';

const vibeCategories = {
  serene: { label: 'Serene', emoji: '😌', color: 'bg-blue-100 text-blue-800' },
  adventurous: { label: 'Adventurous', emoji: '🧗', color: 'bg-green-100 text-green-800' },
  cultural: { label: 'Cultural', emoji: '🎭', color: 'bg-purple-100 text-purple-800' },
  romantic: { label: 'Romantic', emoji: '💕', color: 'bg-pink-100 text-pink-800' },
  familyFriendly: { label: 'Family Friendly', emoji: '👨‍👩‍👧‍👦', color: 'bg-orange-100 text-orange-800' },
  luxury: { label: 'Luxury', emoji: '💎', color: 'bg-amber-100 text-amber-800' },
  instaFamous: { label: 'Instagrammable', emoji: '📸', color: 'bg-rose-100 text-rose-800' },
  authentic: { label: 'Authentic', emoji: '🌟', color: 'bg-yellow-100 text-yellow-800' },
  mindBlowing: { label: 'Mind-blowing', emoji: '🤯', color: 'bg-indigo-100 text-indigo-800' },
  electrifying: { label: 'Electrifying', emoji: '⚡', color: 'bg-cyan-100 text-cyan-800' }
};

export default function VibeRatings({ vibeRatings }) {
  if (!vibeRatings) return null;

  const activeVibes = Object.entries(vibeRatings)
    .filter(([_, score]) => score > 0)
    .sort(([_, a], [__, b]) => b - a)
    .slice(0, 6); // Show top 6 vibes

  if (activeVibes.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 mb-8">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="text-purple-600" size={20} />
        <h3 className="text-lg font-semibold text-gray-900">Vibe Check</h3>
      </div>
      
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {activeVibes.map(([vibe, score]) => {
          const vibeInfo = vibeCategories[vibe];
          if (!vibeInfo) return null;

          return (
            <div key={vibe} className="bg-white rounded-lg p-4 shadow-sm border">
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{vibeInfo.emoji}</span>
                <span className="text-sm font-semibold text-gray-600">{score}%</span>
              </div>
              <div className="text-sm font-medium text-gray-900">{vibeInfo.label}</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className={`h-2 rounded-full ${vibeInfo.color.split(' ')[1]}`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}