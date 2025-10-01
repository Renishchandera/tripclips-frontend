// src/components/NavigationProgress.jsx
import { useEffect, useState } from 'react';
import { useNavigation } from 'react-router';

export default function NavigationProgress() {
  const navigation = useNavigation();
  const [isAnimating, setIsAnimating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval;

    const startLoading = () => {
      setIsAnimating(true);
      setProgress(10);
      
      interval = setInterval(() => {
        setProgress(prev => {
          // Slow down as we approach 90%
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          const increment = prev < 50 ? 7 : 3;
          return Math.min(prev + increment, 90);
        });
      }, 200);
    };

    const completeLoading = () => {
      setProgress(100);
      setTimeout(() => {
        setIsAnimating(false);
        setProgress(0);
      }, 200);
    };

    if (navigation.state === 'loading') {
      startLoading();
    } else {
      if (isAnimating) {
        completeLoading();
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [navigation.state, isAnimating]);

  if (!isAnimating && progress === 0) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-[100]">
      <div 
        className="h-0.5 bg-gradient-to-r from-primary to-blue-400 transition-all duration-200 ease-out shadow-lg"
        style={{ 
          width: `${progress}%`,
          transform: `scaleX(${progress / 100})`,
          transformOrigin: 'left center'
        }}
      />
      {/* Glow effect */}
      <div 
        className="h-0.5 bg-primary blur-sm transition-all duration-200"
        style={{ 
          width: `${progress}%`,
          opacity: progress > 0 ? 0.6 : 0
        }}
      />
    </div>
  );
}