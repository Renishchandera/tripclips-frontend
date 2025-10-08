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
  Clock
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
  const [theaterMode, setTheaterMode] = useState(false);
  const [previewTime, setPreviewTime] = useState(null);
  const [previewPosition, setPreviewPosition] = useState(0);

  // Use the view tracking hook
  const { startTracking, stopTracking } = useVideoViewTracking(videoId);

  // TODO: Thumbnail preview data (in a real app, this would come from the server)
  const previewThumbnails = Array.from({ length: 10 }, (_, i) => ({
    time: (duration / 10) * i,
    url: `https://picsum.photos/160/90?random=${i}`
  }));

  // Format time from seconds to HH:MM:SS or MM:SS
  const formatTime = useCallback((time) => {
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
        videoRef.current.play();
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
        setVolume(1);
        videoRef.current.volume = 1;
      }
    }
  }, [isMuted]);

  // Handle progress click and drag
  const handleProgressClick = useCallback((e) => {
    if (videoRef.current && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      const newTime = percent * duration;
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  }, [duration]);

  // Handle progress hover for preview
  const handleProgressHover = useCallback((e) => {
    if (progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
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

  // Toggle theater mode
  const toggleTheaterMode = useCallback(() => {
    setTheaterMode(!theaterMode);
  }, [theaterMode]);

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
      if (!videoRef.current || e.target.tagName === 'INPUT') return;

      switch (e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          togglePlay();
          break;
        case 'f':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 't':
          e.preventDefault();
          toggleTheaterMode();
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
          e.preventDefault();
          skipTime(5);
          break;
        case 'arrowleft':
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
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [togglePlay, toggleFullscreen, toggleMute, volume, toggleTheaterMode, togglePictureInPicture, skipTime, showChapters]);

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

  // Find current chapter
  const currentChapter = chapters.find((chapter, index) => {
    const nextChapter = chapters[index + 1];
    return currentTime >= chapter.startTime && (!nextChapter || currentTime < nextChapter.startTime);
  });

  return (
    <div
      ref={containerRef}
      className={`relative w-full bg-black group rounded-lg overflow-hidden shadow-2xl mx-auto transition-all duration-300 ${
        theaterMode ? 'fixed inset-0 z-50 rounded-none' : 'max-w-6xl aspect-video'
      } ${isFullscreen ? 'rounded-none' : ''}`}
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
        className="w-full h-full object-cover"
        onClick={togglePlay}
        {...props}
      />

      {/* Loading Indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-80">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mb-4"></div>
            <span className="text-white text-lg">Loading...</span>
          </div>
        </div>
      )}

      {/* Top Gradient & Info */}
      <div className={`absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/70 opacity-0 transition-all duration-500 ${showControls ? 'opacity-100' : ''}`}>
        
        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start">
          {/* Title and Chapter */}
          <div className="flex-1">
            {title && (
              <h2 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">{title}</h2>
            )}
            {currentChapter && (
              <div className="text-blue-300 text-lg font-medium drop-shadow-lg">
                {currentChapter.title}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="text-white hover:text-red-400 transition-colors" title="Like">
              <Heart size={24} />
            </button>
            <button className="text-white hover:text-blue-400 transition-colors" title="Share">
              <Share2 size={24} />
            </button>
            <button className="text-white hover:text-green-400 transition-colors" title="Download">
              <Download size={24} />
            </button>
            <button 
              className={`text-white hover:text-purple-400 transition-colors ${theaterMode ? 'text-purple-400' : ''}`}
              onClick={toggleTheaterMode}
              title="Theater Mode"
            >
              <Clock size={24} />
            </button>
          </div>
        </div>

        {/* Center Play Button */}
        {!isPlaying && (
          <button
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/60 rounded-full p-6 hover:bg-black/80 transition-all hover:scale-110"
            onClick={togglePlay}
          >
            <Play size={60} className="text-white ml-1" />
          </button>
        )}

        {/* Skip Buttons */}
        {showControls && (
          <>
            <button
              className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-black/60 rounded-full p-4 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110"
              onClick={() => skipTime(-10)}
              title="Rewind 10s"
            >
              <SkipBack size={32} className="text-white" />
            </button>
            <button
              className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-black/60 rounded-full p-4 opacity-0 group-hover:opacity-100 transition-all hover:bg-black/80 hover:scale-110"
              onClick={() => skipTime(10)}
              title="Forward 10s"
            >
              <SkipForward size={32} className="text-white" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Controls */}
      <div className={`absolute bottom-0 left-0 right-0 transition-all duration-500 ${
        showControls ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        
        {/* Progress Bar with Preview */}
        <div className="px-4 pb-2">
          <div
            ref={progressRef}
            className="relative h-3 bg-gray-700/80 rounded-full cursor-pointer group/progress"
            onClick={handleProgressClick}
            onMouseMove={handleProgressHover}
            onMouseLeave={() => setPreviewTime(null)}
          >
            {/* Buffered Progress */}
            <div
              className="absolute top-0 left-0 h-full bg-gray-500/50 rounded-full transition-all"
              style={{ width: `${(buffered / duration) * 100}%` }}
            />
            
            {/* Played Progress */}
            <div
              className="absolute top-0 left-0 h-full bg-red-600 rounded-full transition-all"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
            
            {/* Progress Handle */}
            <div
              className="absolute top-1/2 transform -translate-y-1/2 w-4 h-4 bg-red-600 rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity"
              style={{ left: `calc(${(currentTime / duration) * 100}% - 8px)` }}
            />

            {/* Time Preview */}
            {previewTime !== null && (
              <div 
                className="absolute bottom-full mb-2 transform -translate-x-1/2 bg-black/90 rounded-lg p-2 min-w-20 text-center"
                style={{ left: `${previewPosition}%` }}
              >
                <div className="text-white text-sm font-medium mb-1">
                  {formatTime(previewTime)}
                </div>
                <img 
                  src={previewThumbnails.find(thumb => 
                    Math.abs(thumb.time - previewTime) < duration / 20
                  )?.url || previewThumbnails[0].url} 
                  alt="Preview"
                  className="w-20 h-11 object-cover rounded"
                />
              </div>
            )}
          </div>
        </div>

        {/* Control Buttons Bar */}
        <div className="bg-gradient-to-t from-black/90 to-transparent px-4 pb-4">
          {/* Time Display */}
          <div className="flex justify-between items-center text-white text-sm mb-3 px-2">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Play/Pause */}
            <button
              className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10"
              onClick={togglePlay}
            >
              {isPlaying ? <Pause size={24} /> : <Play size={24} />}
            </button>

            {/* Volume Control */}
            <div 
              className="relative group/volume"
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              <button
                className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10"
                onClick={toggleMute}
              >
                {isMuted || volume === 0 ? <VolumeX size={24} /> : 
                 volume < 0.5 ? <Volume2 size={24} /> : <Volume2 size={24} />}
              </button>
              
              {/* Volume Slider */}
              <div className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-black/90 rounded-lg p-4 transition-all duration-300 ${
                showVolumeSlider ? 'opacity-100 visible' : 'opacity-0 invisible'
              }`}>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                  className="w-24 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                />
              </div>
            </div>

            {/* Time Display */}
            <div className="text-white text-sm font-mono">
              {formatTime(currentTime)} / {formatTime(duration)}
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Playback Rate */}
            <div className="relative">
              <button
                className="text-white hover:text-red-400 transition-colors text-sm font-medium px-3 py-1 rounded hover:bg-white/10"
                onClick={() => setShowSettings(!showSettings)}
              >
                {playbackRate}x
              </button>
            </div>

            {/* Subtitles */}
            {subtitles.length > 0 && (
              <button
                className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10"
                title="Subtitles"
              >
                <Captions size={20} />
              </button>
            )}

            {/* Picture in Picture */}
            <button
              className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10"
              onClick={togglePictureInPicture}
              title="Picture in Picture"
            >
              <PictureInPicture size={20} />
            </button>

            {/* Reset */}
            <button
              className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10"
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.currentTime = 0;
                  videoRef.current.play();
                  setIsPlaying(true);
                  startTracking();
                }
              }}
              title="Restart"
            >
              <RotateCcw size={20} />
            </button>

            {/* Settings Menu */}
            <div className="relative">
              <button
                className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10"
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings size={20} />
              </button>

              {showSettings && (
                <div className="absolute bottom-full right-0 mb-2 bg-gray-900 rounded-lg p-4 w-64 shadow-2xl">
                  <div className="text-white font-medium mb-3">Settings</div>
                  
                  <div className="space-y-4">
                    {/* Playback Speed */}
                    <div>
                      <div className="text-gray-300 text-sm mb-2">Playback Speed</div>
                      <div className="grid grid-cols-3 gap-2">
                        {[0.5, 0.75, 1, 1.25, 1.5, 2].map(rate => (
                          <button
                            key={rate}
                            className={`py-2 px-3 rounded text-sm transition-colors ${
                              playbackRate === rate 
                                ? 'bg-red-600 text-white' 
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

                    {/* Quality */}
                    <div>
                      <div className="text-gray-300 text-sm mb-2">Quality</div>
                      <select 
                        className="w-full bg-gray-800 text-white rounded px-3 py-2 text-sm"
                        value={videoQuality}
                        onChange={(e) => setVideoQuality(e.target.value)}
                      >
                        <option value="auto">Auto</option>
                        <option value="1080p">1080p</option>
                        <option value="720p">720p</option>
                        <option value="480p">480p</option>
                      </select>
                    </div>

                    {/* Subtitles */}
                    {subtitles.length > 0 && (
                      <div>
                        <div className="text-gray-300 text-sm mb-2">Subtitles</div>
                        <select 
                          className="w-full bg-gray-800 text-white rounded px-3 py-2 text-sm"
                          value={activeSubtitle || ''}
                          onChange={(e) => setActiveSubtitle(e.target.value)}
                        >
                          <option value="">Off</option>
                          {subtitles.map((sub, index) => (
                            <option key={index} value={sub.lang}>
                              {sub.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Chapters */}
            {chapters.length > 0 && (
              <button
                className={`text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10 ${
                  showChapters ? 'text-red-400' : ''
                }`}
                onClick={() => setShowChapters(!showChapters)}
                title="Chapters"
              >
                <div className="w-5 h-5 flex items-center justify-center text-xs font-bold">
                  {chapters.length}
                </div>
              </button>
            )}

            {/* Fullscreen */}
            <button
              className="text-white hover:text-red-400 transition-colors p-2 rounded-full hover:bg-white/10"
              onClick={toggleFullscreen}
            >
              {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Chapters Panel */}
      {showChapters && chapters.length > 0 && (
        <div className="absolute right-4 top-20 bottom-20 w-80 bg-black/95 rounded-lg p-4 overflow-y-auto">
          <h3 className="text-white text-lg font-bold mb-4">Chapters</h3>
          <div className="space-y-2">
            {chapters.map((chapter, index) => (
              <button
                key={index}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  currentChapter?.title === chapter.title 
                    ? 'bg-red-600 text-white' 
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
                onClick={() => {
                  videoRef.current.currentTime = chapter.startTime;
                  setShowChapters(false);
                }}
              >
                <div className="font-medium">{chapter.title}</div>
                <div className="text-sm text-gray-300">{formatTime(chapter.startTime)}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Hint */}
      {showControls && (
        <div className="absolute top-4 right-4 bg-black/80 text-white text-xs p-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity space-y-1">
          <div><kbd className="bg-gray-700 px-1 rounded">Space</kbd> Play/Pause</div>
          <div><kbd className="bg-gray-700 px-1 rounded">F</kbd> Fullscreen</div>
          <div><kbd className="bg-gray-700 px-1 rounded">T</kbd> Theater Mode</div>
          <div><kbd className="bg-gray-700 px-1 rounded">M</kbd> Mute</div>
          <div><kbd className="bg-gray-700 px-1 rounded">←→</kbd> Seek 5s</div>
          <div><kbd className="bg-gray-700 px-1 rounded">C</kbd> Chapters</div>
        </div>
      )}

      {/* Custom Subtitles */}
      {activeSubtitle && (
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-6 py-3 rounded-lg text-lg text-center max-w-2xl">
          {subtitles.find(sub => sub.lang === activeSubtitle)?.text}
        </div>
      )}
    </div>
  );
}