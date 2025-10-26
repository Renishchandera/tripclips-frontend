import React, { useState, useRef, useEffect, useCallback } from "react";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize, 
  SkipBack, 
  SkipForward, 
  Settings, 
  RotateCcw,
  Captions,
  PictureInPicture,
  Download,
  Heart,
  Share2,
  ChevronDown,
  Check
} from "lucide-react";
import { useVideoViewTracking } from "./hooks/useVideoVIewTracking";
export default function AdvancedVideoPlayer({ 
  url, 
  poster, 
  title, 
  videoId, 
  description,
  chapters = [],
  subtitles = [],
  ...props 
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const progressRef = useRef(null);
  const controlsTimeoutRef = useRef(null);
  
  // State management
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [buffered, setBuffered] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSeeking, setIsSeeking] = useState(false);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [activeSubtitle, setActiveSubtitle] = useState(null);
  const [showChapters, setShowChapters] = useState(false);
  const [videoQuality, setVideoQuality] = useState('auto');
  const [previewTime, setPreviewTime] = useState(null);
  const [previewPosition, setPreviewPosition] = useState(0);
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);

  // Use the view tracking hook
  const { startTracking, stopTracking } = useVideoViewTracking(videoId);

  // Format time from seconds to HH:MM:SS or MM:SS
  const formatTime = useCallback((time) => {
    if (isNaN(time)) return "0:00";
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = Math.floor(time % 60);
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }, []);

  // Handle play/pause
  const togglePlay = useCallback(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        stopTracking();
      } else {
        videoRef.current.play().catch(console.error);
        startTracking();
      }
      setIsPlaying(!isPlaying);
    }
  }, [isPlaying, startTracking, stopTracking]);

  // Handle volume change
  const handleVolumeChange = useCallback((e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setIsMuted(newVolume === 0);
    }
  }, []);

  // Toggle mute
  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      const newMutedState = !isMuted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
      if (newMutedState) {
        setVolume(0);
      } else {
        setVolume(videoRef.current.volume || 0.5);
      }
    }
  }, [isMuted]);

  // Handle progress click and drag
  const handleProgressClick = useCallback((e) => {
    if (videoRef.current && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const newTime = percent * duration;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }, [duration]);

  // Handle progress hover for preview
  const handleProgressHover = useCallback((e) => {
    if (progressRef.current && duration > 0) {
      const rect = progressRef.current.getBoundingClientRect();
      const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const hoverTime = percent * duration;
      setPreviewTime(hoverTime);
      setPreviewPosition(percent * 100);
    }
  }, [duration]);

  // Toggle fullscreen
  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  }, []);

  // Toggle picture in picture
  const togglePictureInPicture = useCallback(async () => {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (document.pictureInPictureEnabled && videoRef.current) {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (err) {
      console.error('Picture in Picture error:', err);
    }
  }, []);

  // Skip time
  const skipTime = useCallback((seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  }, []);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (!videoRef.current || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      switch (e.key.toLowerCase()) {
        case ' ':
        case 'k':
          e.preventDefault();
          togglePlay();
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'i':
          e.preventDefault();
          togglePictureInPicture();
          break;
        case 'm':
          e.preventDefault();
          toggleMute();
          break;
        case 'arrowright':
        case 'l':
          e.preventDefault();
          skipTime(5);
          break;
        case 'arrowleft':
        case 'j':
          e.preventDefault();
          skipTime(-5);
          break;
        case 'arrowup':
          e.preventDefault();
          handleVolumeChange({ target: { value: Math.min(volume + 0.1, 1) } });
          break;
        case 'arrowdown':
          e.preventDefault();
          handleVolumeChange({ target: { value: Math.max(volume - 0.1, 0) } });
          break;
        case 'c':
          e.preventDefault();
          setShowChapters(!showChapters);
          break;
        case 'escape':
          if (showSettings || showChapters) {
            e.preventDefault();
            setShowSettings(false);
            setShowChapters(false);
          }
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [togglePlay, toggleFullscreen, toggleMute, volume, togglePictureInPicture, skipTime, showChapters, showSettings]);

  // Handle video events
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
      setIsLoading(false);
    };

    const handleTimeUpdate = () => {
      if (!isSeeking) {
        setCurrentTime(video.currentTime);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      stopTracking(true);
    };

    const handleProgress = () => {
      if (video.buffered.length > 0) {
        setBuffered(video.buffered.end(0));
      }
    };

    const handleSeeking = () => setIsSeeking(true);
    const handleSeeked = () => setIsSeeking(false);

    const events = [
      ['loadedmetadata', handleLoadedMetadata],
      ['timeupdate', handleTimeUpdate],
      ['ended', handleEnded],
      ['progress', handleProgress],
      ['seeking', handleSeeking],
      ['seeked', handleSeeked],
      ['waiting', () => setIsLoading(true)],
      ['canplay', () => setIsLoading(false)],
      ['volumechange', () => {
        setIsMuted(video.muted);
        setVolume(video.volume);
      }]
    ];

    events.forEach(([event, handler]) => video.addEventListener(event, handler));

    return () => {
      events.forEach(([event, handler]) => video.removeEventListener(event, handler));
    };
  }, [videoId, isSeeking, stopTracking]);

  // Auto-hide controls
  useEffect(() => {
    if (!isPlaying) return;

    const hideControls = () => {
      if (showControls && isPlaying) {
        controlsTimeoutRef.current = setTimeout(() => {
          setShowControls(false);
        }, 3000);
      }
    };

    hideControls();

    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [showControls, isPlaying]);

  // Reset controls timeout on user interaction
  const resetControlsTimeout = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
  }, []);

  // Fullscreen change handler
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showSettings && !e.target.closest('.settings-menu')) {
        setShowSettings(false);
      }
      if (showQualityMenu && !e.target.closest('.quality-menu')) {
        setShowQualityMenu(false);
      }
      if (showSpeedMenu && !e.target.closest('.speed-menu')) {
        setShowSpeedMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showSettings, showQualityMenu, showSpeedMenu]);

  // Find current chapter
  const currentChapter = chapters.find((chapter, index) => {
    const nextChapter = chapters[index + 1];
    return currentTime >= chapter.startTime && (!nextChapter || currentTime < nextChapter.startTime);
  });

  // Quality options
  const qualityOptions = [
    { value: 'auto', label: 'Auto' },
    { value: '1080p', label: '1080p' },
    { value: '720p', label: '720p' },
    { value: '480p', label: '480p' },
    { value: '360p', label: '360p' }
  ];

  // Speed options
  const speedOptions = [
    { value: 0.25, label: '0.25x' },
    { value: 0.5, label: '0.5x' },
    { value: 0.75, label: '0.75x' },
    { value: 1, label: 'Normal' },
    { value: 1.25, label: '1.25x' },
    { value: 1.5, label: '1.5x' },
    { value: 2, label: '2x' }
  ];

  return (
    <div
      ref={containerRef}
      className={`relative w-full bg-black group rounded-lg overflow-hidden shadow-2xl mx-auto transition-all duration-300 ${
        isFullscreen ? 'fixed inset-0 z-50 rounded-none' : 'max-w-full aspect-video'
      }`}
      onMouseMove={resetControlsTimeout}
      onMouseLeave={() => {
        if (isPlaying) setShowControls(false);
      }}
    >
      {/* Video Element */}
      <video
        ref={videoRef}
        src={url}
        poster={poster}
        className="w-full h-full object-contain bg-black"
        onClick={togglePlay}
        playsInline
        {...props}
      />

      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-sky-500 mb-4"></div>
            <span className="text-white text-lg">Loading...</span>
          </div>
        </div>
      )}

      {/* Top Gradient & Info */}
      <div className={`absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70 opacity-0 transition-all duration-500 ${showControls ? 'opacity-100' : ''}`}>
        
        {/* Top Bar - Only show in fullscreen */}
        {isFullscreen && (
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start">
            {/* Title and Chapter */}
            <div className="flex-1 max-w-2xl">
              {title && (
                <h2 className="text-white text-2xl font-bold mb-2 drop-shadow-lg line-clamp-2">{title}</h2>
              )}
              {currentChapter && (
                <div className="text-sky-300 text-lg font-medium drop-shadow-lg">
                  {currentChapter.title}
                </div>
              )}
            </div>

            {/* Action Buttons - Only in fullscreen */}
            <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                className="text-white hover:text-sky-400 transition-colors p-2 rounded-full hover:bg-white/10"
                title="Like"
                aria-label="Like video"
              >
                <Heart size={24} />
              </button>
              <button 
                className="text-white hover:text-sky-400 transition-colors p-2 rounded-full hover:bg-white/10"
                title="Share"
                aria-label="Share video"
              >
                <Share2 size={24} />
              </button>
              <button 
                className="text-white hover:text-sky-400 transition-colors p-2 rounded-full hover:bg-white/10"
                title="Download"
                aria-label="Download video"
              >
                <Download size={24} />
              </button>
            </div>
          </div>
        )}

        {/* Center Play Button */}
        {!isPlaying && (
          <button
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/60 rounded-full p-4 md:p-6 hover:bg-black/80 transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sky-400"
            onClick={togglePlay}
            aria-label="Play video"
          >
            <Play size={48} className="text-white ml-1 md:ml-2" />
          </button>
        )}

        {/* Skip Buttons */}
        {showControls && (
          <>
            <button
              className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 bg-black/60 rounded-full p-3 md:p-4 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sky-400"
              onClick={() => skipTime(-10)}
              title="Rewind 10s"
              aria-label="Rewind 10 seconds"
            >
              <SkipBack size={24} className="text-white md:w-8 md:h-8" />
            </button>
            <button
              className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 bg-black/60 rounded-full p-3 md:p-4 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-sky-400"
              onClick={() => skipTime(10)}
              title="Forward 10s"
              aria-label="Forward 10 seconds"
            >
              <SkipForward size={24} className="text-white md:w-8 md:h-8" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Controls */}
      <div className={`absolute bottom-0 left-0 right-0 transition-all duration-500 ${
        showControls ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        
        {/* Progress Bar with Preview */}
        <div className="px-3 md:px-4 pb-2">
          <div
            ref={progressRef}
            className="relative h-2 md:h-3 bg-gray-600/80 rounded-full cursor-pointer group/progress"
            onClick={handleProgressClick}
            onMouseMove={handleProgressHover}
            onMouseLeave={() => setPreviewTime(null)}
            role="slider"
            aria-label="Video progress"
            aria-valuenow={currentTime}
            aria-valuemin={0}
            aria-valuemax={duration}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') skipTime(5);
              if (e.key === 'ArrowLeft') skipTime(-5);
            }}
          >
            {/* Buffered Progress */}
            <div
              className="absolute top-0 left-0 h-full bg-gray-400/50 rounded-full transition-all"
              style={{ width: `${duration ? (buffered / duration) * 100 : 0}%` }}
            />
            
            {/* Played Progress */}
            <div
              className="absolute top-0 left-0 h-full bg-sky-500 rounded-full transition-all"
              style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
            />
            
            {/* Progress Handle */}
            <div
              className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 md:w-4 md:h-4 bg-sky-500 rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
              style={{ left: `calc(${duration ? (currentTime / duration) * 100 : 0}% - 6px)` }}
            />

            {/* Time Preview */}
            {previewTime !== null && duration > 0 && (
              <div 
                className="absolute bottom-full mb-2 transform -translate-x-1/2 bg-black/90 rounded-lg p-2 min-w-20 text-center pointer-events-none"
                style={{ left: `${previewPosition}%` }}
              >
                <div className="text-white text-sm font-medium mb-1">
                  {formatTime(previewTime)}
                </div>
                <div className="w-20 h-11 bg-gray-700 rounded flex items-center justify-center text-white text-xs">
                  Thumbnail
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Control Buttons Bar */}
        <div className="bg-gradient-to-t from-black/90 to-transparent px-3 md:px-4 pb-3 md:pb-4">
          <div className="flex items-center justify-between space-x-2 md:space-x-4">
            {/* Left Controls */}
            <div className="flex items-center space-x-2 md:space-x-4 flex-1">
              {/* Play/Pause */}
              <button
                className="text-white hover:text-sky-400 transition-colors p-1 md:p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? <Pause size={20} className="md:w-6 md:h-6" /> : <Play size={20} className="md:w-6 md:h-6" />}
              </button>

              {/* Volume Control */}
              <div 
                className="relative group/volume"
                onMouseEnter={() => setShowVolumeSlider(true)}
                onMouseLeave={() => setShowVolumeSlider(false)}
              >
                <button
                  className="text-white hover:text-sky-400 transition-colors p-1 md:p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted || volume === 0 ? <VolumeX size={20} className="md:w-6 md:h-6" /> : 
                   volume < 0.5 ? <Volume2 size={20} className="md:w-6 md:h-6" /> : <Volume2 size={20} className="md:w-6 md:h-6" />}
                </button>
                
                {/* Volume Slider */}
                <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black/90 rounded-lg p-3 transition-all duration-300 ${
                  showVolumeSlider ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                    aria-label="Volume"
                  />
                </div>
              </div>

              {/* Time Display */}
              <div className="text-white text-xs md:text-sm font-mono min-w-20 md:min-w-24 text-center">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center space-x-1 md:space-x-2">
              {/* Playback Speed */}
              <div className="relative speed-menu">
                <button
                  className="text-white hover:text-sky-400 transition-colors text-xs md:text-sm font-medium px-2 md:px-3 py-1 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  onClick={() => {
                    setShowSpeedMenu(!showSpeedMenu);
                    setShowQualityMenu(false);
                    setShowSettings(false);
                  }}
                  aria-label="Playback speed"
                >
                  {playbackRate}x
                </button>
                
                {showSpeedMenu && (
                  <div className="absolute bottom-full right-0 mb-2 bg-gray-900 rounded-lg p-2 w-32 shadow-2xl z-10">
                    <div className="text-gray-300 text-xs font-medium mb-2 px-2">Playback Speed</div>
                    <div className="space-y-1 max-h-48 overflow-y-auto">
                      {speedOptions.map(option => (
                        <button
                          key={option.value}
                          className={`w-full text-left py-2 px-3 rounded text-sm transition-colors flex items-center justify-between ${
                            playbackRate === option.value 
                              ? 'bg-sky-600 text-white' 
                              : 'text-white hover:bg-gray-700'
                          }`}
                          onClick={() => {
                            videoRef.current.playbackRate = option.value;
                            setPlaybackRate(option.value);
                            setShowSpeedMenu(false);
                          }}
                        >
                          <span>{option.label}</span>
                          {playbackRate === option.value && <Check size={16} />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quality Selector */}
              <div className="relative quality-menu">
                <button
                  className="text-white hover:text-sky-400 transition-colors text-xs md:text-sm font-medium px-2 md:px-3 py-1 rounded hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  onClick={() => {
                    setShowQualityMenu(!showQualityMenu);
                    setShowSpeedMenu(false);
                    setShowSettings(false);
                  }}
                  aria-label="Video quality"
                >
                  {qualityOptions.find(q => q.value === videoQuality)?.label || 'Auto'}
                </button>
                
                {showQualityMenu && (
                  <div className="absolute bottom-full right-0 mb-2 bg-gray-900 rounded-lg p-2 w-32 shadow-2xl z-10">
                    <div className="text-gray-300 text-xs font-medium mb-2 px-2">Quality</div>
                    <div className="space-y-1">
                      {qualityOptions.map(option => (
                        <button
                          key={option.value}
                          className={`w-full text-left py-2 px-3 rounded text-sm transition-colors flex items-center justify-between ${
                            videoQuality === option.value 
                              ? 'bg-sky-600 text-white' 
                              : 'text-white hover:bg-gray-700'
                          }`}
                          onClick={() => {
                            setVideoQuality(option.value);
                            setShowQualityMenu(false);
                          }}
                        >
                          <span>{option.label}</span>
                          {videoQuality === option.value && <Check size={16} />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Subtitles */}
              {subtitles.length > 0 && (
                <button
                  className="text-white hover:text-sky-400 transition-colors p-1 md:p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  title="Subtitles"
                  aria-label="Subtitles"
                >
                  <Captions size={18} className="md:w-5 md:h-5" />
                </button>
              )}

              {/* Picture in Picture */}
              <button
                className="text-white hover:text-sky-400 transition-colors p-1 md:p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                onClick={togglePictureInPicture}
                title="Picture in Picture"
                aria-label="Picture in Picture"
              >
                <PictureInPicture size={18} className="md:w-5 md:h-5" />
              </button>

              {/* Settings Menu */}
              <div className="relative settings-menu">
                <button
                  className="text-white hover:text-sky-400 transition-colors p-1 md:p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  onClick={() => {
                    setShowSettings(!showSettings);
                    setShowQualityMenu(false);
                    setShowSpeedMenu(false);
                  }}
                  aria-label="Settings"
                >
                  <Settings size={18} className="md:w-5 md:h-5" />
                </button>

                {showSettings && (
                  <div className="absolute bottom-full right-0 mb-2 bg-gray-900 rounded-lg p-4 w-64 shadow-2xl z-20">
                    <div className="text-white font-medium mb-3 text-sm md:text-base">Settings</div>
                    
                    <div className="space-y-4">
                      {/* Playback Speed in Settings */}
                      <div>
                        <div className="text-gray-300 text-xs md:text-sm mb-2">Playback Speed</div>
                        <div className="grid grid-cols-3 gap-1 md:gap-2">
                          {[0.5, 1, 1.5, 2].map(rate => (
                            <button
                              key={rate}
                              className={`py-2 px-2 md:px-3 rounded text-xs md:text-sm transition-colors ${
                                playbackRate === rate 
                                  ? 'bg-sky-600 text-white' 
                                  : 'bg-gray-700 text-white hover:bg-gray-600'
                              }`}
                              onClick={() => {
                                videoRef.current.playbackRate = rate;
                                setPlaybackRate(rate);
                              }}
                            >
                              {rate}x
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Quality in Settings */}
                      <div>
                        <div className="text-gray-300 text-xs md:text-sm mb-2">Quality</div>
                        <div className="space-y-1">
                          {qualityOptions.map(option => (
                            <button
                              key={option.value}
                              className={`w-full text-left py-2 px-3 rounded text-xs md:text-sm transition-colors flex items-center justify-between ${
                                videoQuality === option.value 
                                  ? 'bg-sky-600 text-white' 
                                  : 'text-white hover:bg-gray-700'
                              }`}
                              onClick={() => setVideoQuality(option.value)}
                            >
                              <span>{option.label}</span>
                              {videoQuality === option.value && <Check size={16} />}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Subtitles in Settings */}
                      {subtitles.length > 0 && (
                        <div>
                          <div className="text-gray-300 text-xs md:text-sm mb-2">Subtitles</div>
                          <div className="space-y-1">
                            <button
                              className={`w-full text-left py-2 px-3 rounded text-xs md:text-sm transition-colors flex items-center justify-between ${
                                !activeSubtitle 
                                  ? 'bg-sky-600 text-white' 
                                  : 'text-white hover:bg-gray-700'
                              }`}
                              onClick={() => setActiveSubtitle(null)}
                            >
                              <span>Off</span>
                              {!activeSubtitle && <Check size={16} />}
                            </button>
                            {subtitles.map((sub, index) => (
                              <button
                                key={index}
                                className={`w-full text-left py-2 px-3 rounded text-xs md:text-sm transition-colors flex items-center justify-between ${
                                  activeSubtitle === sub.lang 
                                    ? 'bg-sky-600 text-white' 
                                    : 'text-white hover:bg-gray-700'
                                }`}
                                onClick={() => setActiveSubtitle(sub.lang)}
                              >
                                <span>{sub.label}</span>
                                {activeSubtitle === sub.lang && <Check size={16} />}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Chapters */}
              {chapters.length > 0 && (
                <button
                  className={`text-white hover:text-sky-400 transition-colors p-1 md:p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400 ${
                    showChapters ? 'text-sky-400' : ''
                  }`}
                  onClick={() => setShowChapters(!showChapters)}
                  title="Chapters"
                  aria-label="Chapters"
                >
                  <div className="w-4 h-4 md:w-5 md:h-5 flex items-center justify-center text-xs font-bold">
                    {chapters.length}
                  </div>
                </button>
              )}

              {/* Fullscreen */}
              <button
                className="text-white hover:text-sky-400 transition-colors p-1 md:p-2 rounded-full hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                {isFullscreen ? <Minimize size={18} className="md:w-5 md:h-5" /> : <Maximize size={18} className="md:w-5 md:h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Panel */}
      {showChapters && chapters.length > 0 && (
        <div className="absolute right-2 md:right-4 top-16 md:top-20 bottom-16 md:bottom-20 w-72 md:w-80 bg-black/95 rounded-lg p-3 md:p-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <h3 className="text-white text-base md:text-lg font-bold">Chapters</h3>
            <button 
              onClick={() => setShowChapters(false)}
              className="text-gray-400 hover:text-white"
              aria-label="Close chapters"
            >
              <ChevronDown size={20} />
            </button>
          </div>
          <div className="space-y-1 md:space-y-2">
            {chapters.map((chapter, index) => (
              <button
                key={index}
                className={`w-full text-left p-2 md:p-3 rounded-lg transition-colors ${
                  currentChapter?.title === chapter.title 
                    ? 'bg-sky-600 text-white' 
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
                onClick={() => {
                  videoRef.current.currentTime = chapter.startTime;
                  setShowChapters(false);
                }}
              >
                <div className="font-medium text-sm md:text-base">{chapter.title}</div>
                <div className="text-xs md:text-sm text-gray-300">{formatTime(chapter.startTime)}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Hint */}
      {showControls && isFullscreen && (
        <div className="absolute top-4 right-4 bg-black/80 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity space-y-1 hidden md:block">
          <div><kbd className="bg-gray-700 px-1 rounded">Space</kbd> Play/Pause</div>
          <div><kbd className="bg-gray-700 px-1 rounded">F</kbd> Fullscreen</div>
          <div><kbd className="bg-gray-700 px-1 rounded">M</kbd> Mute</div>
          <div><kbd className="bg-gray-700 px-1 rounded">←→</kbd> Seek 5s</div>
          <div><kbd className="bg-gray-700 px-1 rounded">C</kbd> Chapters</div>
        </div>
      )}

      {/* Custom Subtitles */}
      {activeSubtitle && (
        <div className="absolute bottom-24 md:bottom-32 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 md:px-6 py-2 md:py-3 rounded-lg text-base md:text-lg text-center max-w-xs md:max-w-2xl">
          {subtitles.find(sub => sub.lang === activeSubtitle)?.text}
        </div>
      )}
    </div>
  );
}