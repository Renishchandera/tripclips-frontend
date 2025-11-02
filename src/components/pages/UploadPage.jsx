// src/components/pages/UploadPage.jsx - FIXED LOCATION PREVIEW & ADDED LINK/MENTION FEATURES
import { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Upload, MessageCircle, Hash, Clock, MapPin, Search, Plus, Loader2, X, 
  ExternalLink, AtSign 
} from "lucide-react";
import api from "../utils/axiosInstance";
import { Badge } from "../ui/badge";
import { CATEGORIES_ARRAY as categories} from "@/constants/videoCategories";
import { usePlaceSearch } from "../hooks/usePlaceSearch";

// Enhanced description tips focused on hashtags, mentions, and links
const DESCRIPTION_TIPS = [
  "Use #hashtags for discovery (e.g., #travel, #adventure, #wanderlust)",
  "Mention @usernames to tag other creators or channels",
  "Add links to related content or resources",
  "Use line breaks for better readability",
  "Include timestamps if needed (0:00 - Introduction)",
  "Mention equipment, locations, or travel tips"
];

export default function UploadPage() {
  const [videoFile, setVideoFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    categories: [],
    places: [], // Array of { _id, name, displayName, address, type }
    duration: 0,
  });
  const [status, setStatus] = useState(null);
  const [showDescriptionTips, setShowDescriptionTips] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);

  const videoInputRef = useRef(null);
  const locationSearchRef = useRef(null);

  // Use the place search hook
  const { searchResults, loading: searchLoading, error: searchError, searchPlaces, clearResults } = usePlaceSearch();

  // Handle location search input changes
  useEffect(() => {
    if (locationSearch) {
      searchPlaces(locationSearch);
    } else {
      clearResults();
    }
  }, [locationSearch]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (locationSearchRef.current && !locationSearchRef.current.contains(event.target)) {
        setShowLocationSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Function to extract video duration
  const getVideoDuration = (file) => {
    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      
      video.onloadedmetadata = function() {
        window.URL.revokeObjectURL(video.src);
        resolve(Math.round(video.duration));
      };
      
      video.onerror = function() {
        window.URL.revokeObjectURL(video.src);
        resolve(0);
      };
      
      video.src = URL.createObjectURL(file);
    });
  };

  // Extract hashtags from description for preview
  const extractHashtags = (text) => {
    if (!text) return [];
    const hashtags = text.match(/#[\w]+/g) || [];
    return [...new Set(hashtags)];
  };

  // Extract mentions from description for preview
  const extractMentions = (text) => {
    if (!text) return [];
    const mentions = text.match(/@[\w]+/g) || [];
    return [...new Set(mentions)];
  };

  // Extract links from description for preview
  const extractLinks = (text) => {
    if (!text) return [];
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const links = text.match(urlRegex) || [];
    return [...new Set(links)];
  };

  // Format location for display
  const formatLocationDisplay = (place) => {
    if (!place.address) return place.name;
    
    const { city, state, country } = place.address;
    const locationParts = [];
    
    if (city) locationParts.push(city);
    if (state && state !== city) locationParts.push(state);
    if (country) locationParts.push(country);
    
    return locationParts.length > 0 
      ? `${place.name} (${locationParts.join(', ')})`
      : place.name;
  };

  // Handle file changes
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      
      try {
        const duration = await getVideoDuration(file);
        setFormData(prev => ({ ...prev, duration }));
      } catch (error) {
        console.error('Error getting video duration:', error);
        setFormData(prev => ({ ...prev, duration: 0 }));
      }
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("video/")) {
      setVideoFile(file);
      
      try {
        const duration = await getVideoDuration(file);
        setFormData(prev => ({ ...prev, duration }));
      } catch (error) {
        console.error('Error getting video duration:', error);
        setFormData(prev => ({ ...prev, duration: 0 }));
      }
    }
  };

  // Format duration for display
  const formatDuration = (seconds) => {
    if (!seconds || seconds === 0) return '';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Category selection handler
  const handleCategoryToggle = (categoryId) => {
    let newCategories = [...formData.categories];
    
    if (newCategories.includes(categoryId)) {
      newCategories = newCategories.filter(c => c !== categoryId);
    } else {
      if (newCategories.length >= 3) {
        alert("You can select up to 3 categories only");
        return;
      }
      newCategories.push(categoryId);
    }
    
    setFormData({ ...formData, categories: newCategories });
  };

  // Location handlers
  const handleAddPlace = (place) => {
    // Check if place already exists
    if (formData.places.some(p => p._id === place._id)) {
      return;
    }
    
    // Add place to the list
    setFormData(prev => ({
      ...prev,
      places: [...prev.places, place]
    }));
    
    setLocationSearch("");
    setShowLocationSuggestions(false);
    clearResults();
  };

  const handleRemovePlace = (placeId) => {
    setFormData(prev => ({
      ...prev,
      places: prev.places.filter(p => p._id !== placeId)
    }));
  };

  // Generate location string for backward compatibility
  const generateLocationString = () => {
    if (formData.places.length === 0) return "";
    
    const placeNames = formData.places.map(place => 
      place.address?.city || place.address?.country || place.name
    );
    
    return [...new Set(placeNames)].join(', ');
  };

  const uploadVideo = async () => {
    if (!videoFile || !formData.title) return;

    try {
      setUploading(true);
      setStatus(null);

      // 1. Get Cloudinary signature
      const sigRes = await api.get("/videos/cloudinary-signature");
      const { timestamp, signature, cloudName, apiKey } = sigRes.data;

      // 2. Upload video
      const data = new FormData();
      data.append("file", videoFile);
      data.append("api_key", apiKey);
      data.append("timestamp", timestamp);
      data.append("signature", signature);
      data.append("folder", "travel_videos");

      const cloudRes = await axios.post(
        `https://api.cloudinary.com/v1_1/${cloudName}/video/upload`,
        data,
        {
          headers: { "Content-Type": "multipart/form-data" },
          onUploadProgress: (e) =>
            setUploadProgress(Math.round((e.loaded * 100) / e.total)),
        }
      );

      // 3. Save metadata with multiple places
      await api.post("/videos", {
        title: formData.title,
        description: formData.description,
        categories: formData.categories,
        places: formData.places.map(place => place._id), // Send array of place IDs
        location: generateLocationString(), // For backward compatibility
        videoUrl: cloudRes.data.secure_url,
        publicId: cloudRes.data.public_id,
        duration: formData.duration,
      });

      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setUploading(false);
      setUploadProgress(0);
      setVideoFile(null);
      setFormData({ 
        title: "", 
        description: "", 
        categories: [], 
        places: [],
        duration: 0 
      });
      clearResults();
    }
  };

  const currentHashtags = extractHashtags(formData.description);
  const currentMentions = extractMentions(formData.description);
  const currentLinks = extractLinks(formData.description);

  return (
    <main className="w-full max-w-4xl mx-auto py-10 px-4">
      <Card className="bg-card border border-border shadow-md">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">
            Upload Travel Video 🌍
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Video Upload */}
          <div
            className="border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:bg-muted/40 transition"
            onClick={() => videoInputRef.current.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            {videoFile ? (
              <div className="space-y-2">
                <p className="text-sm text-foreground">
                  Selected: <strong>{videoFile.name}</strong>
                </p>
                {formData.duration > 0 && (
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Clock size={16} />
                    <span>Duration: {formatDuration(formData.duration)}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-2 text-muted-foreground">
                <Upload size={36} />
                <p className="text-sm">
                  Drag & drop your video here or click to select
                </p>
              </div>
            )}
            <input
              type="file"
              name="file"
              accept="video/*"
              hidden
              ref={videoInputRef}
              onChange={handleFileChange}
            />
          </div>

          {/* Form Fields */}
          <div className="space-y-6">
            <Input
              placeholder="Video Title *"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            
            {/* Enhanced Description Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MessageCircle size={16} />
                  Description
                </label>
                <div className="flex items-center gap-2">
                  <span className={`text-xs ${formData.description.length > 2000 ? 'text-red-500' : 'text-muted-foreground'}`}>
                    {formData.description.length}/2000
                  </span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDescriptionTips(!showDescriptionTips)}
                    className="h-6 px-2 text-xs"
                  >
                    💡 Tips
                  </Button>
                </div>
              </div>

              <Textarea
                placeholder="Tell viewers about your video. Use #hashtags for discovery, @mentions to tag creators, and include links to related content..."
                rows={6}
                value={formData.description}
                onChange={(e) => {
                  if (e.target.value.length <= 2000) {
                    setFormData({ ...formData, description: e.target.value });
                  }
                }}
                className="resize-none text-sm"
              />

              {/* Description Tips */}
              {showDescriptionTips && (
                <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <h4 className="text-sm font-medium mb-2">Description Tips:</h4>
                  <ul className="text-xs space-y-1 text-blue-800 dark:text-blue-300">
                    {DESCRIPTION_TIPS.map((tip, index) => (
                      <li key={index}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Character Count */}
              {formData.description.length > 1800 && (
                <p className="text-xs text-amber-600 dark:text-amber-400">
                  {2000 - formData.description.length} characters remaining
                </p>
              )}

              {/* Content Preview Section */}
              {(currentHashtags.length > 0 || currentMentions.length > 0 || currentLinks.length > 0) && (
                <div className="border rounded-lg p-3 bg-muted/30 space-y-3">
                  {/* Hashtags Preview */}
                  {currentHashtags.length > 0 && (
                    <div>
                      <p className="text-xs font-medium mb-2 flex items-center gap-2">
                        <Hash size={14} />
                        Hashtags ({currentHashtags.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {currentHashtags.map((hashtag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center gap-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-2 py-1 rounded-md text-xs"
                          >
                            <Hash size={10} />
                            {hashtag.slice(1)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mentions Preview */}
                  {currentMentions.length > 0 && (
                    <div>
                      <p className="text-xs font-medium mb-2 flex items-center gap-2">
                        <AtSign size={14} />
                        Mentions ({currentMentions.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {currentMentions.map((mention, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center gap-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-md text-xs"
                          >
                            <AtSign size={10} />
                            {mention.slice(1)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Links Preview */}
                  {currentLinks.length > 0 && (
                    <div>
                      <p className="text-xs font-medium mb-2 flex items-center gap-2">
                        <ExternalLink size={14} />
                        Links ({currentLinks.length}):
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {currentLinks.map((link, index) => (
                          <a
                            key={index}
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded-md text-xs hover:underline max-w-[200px] truncate"
                          >
                            <ExternalLink size={10} />
                            {link.replace(/^https?:\/\//, '').split('/')[0]}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Enhanced Categories Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">Categories</label>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">
                    {formData.categories.length}/3 selected
                  </span>
                  {formData.categories.length > 0 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setFormData({ ...formData, categories: [] })}
                      className="h-6 px-2 text-xs text-red-500 hover:text-red-700"
                    >
                      Clear all
                    </Button>
                  )}
                </div>
              </div>

              {/* Selected Categories Preview */}
              {formData.categories.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.categories.map(categoryId => {
                    const category = categories.find(c => c.id === categoryId);
                    return (
                      <Badge 
                        key={categoryId}
                        variant="secondary"
                        className="px-3 py-1.5 text-sm flex items-center gap-2 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800"
                      >
                        <span>{category.emoji}</span>
                        <span>{category.name}</span>
                        <button
                          onClick={() => handleCategoryToggle(categoryId)}
                          className="ml-1 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </Badge>
                    );
                  })}
                </div>
              )}

              {/* Categories Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-80 overflow-y-auto p-3 border rounded-lg bg-muted/20">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 border ${
                      formData.categories.includes(category.id)
                        ? 'bg-blue-500 text-white border-blue-500 shadow-md scale-95'
                        : 'bg-background hover:bg-muted border-border hover:border-blue-300'
                    }`}
                    onClick={() => handleCategoryToggle(category.id)}
                  >
                    <span className="text-lg">{category.emoji}</span>
                    <span className="text-sm font-medium capitalize">{category.name}</span>
                    {formData.categories.includes(category.id) && (
                      <div className="ml-auto w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                ))}
              </div>
              
              {formData.categories.length >= 3 && (
                <p className="text-xs text-amber-600 text-center">
                  Maximum 3 categories selected. Remove one to add another.
                </p>
              )}
            </div>

            {/* Enhanced Multiple Locations Section */}
            <div className="space-y-4" ref={locationSearchRef}>
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MapPin size={16} />
                  Locations
                </label>
                <span className="text-xs text-muted-foreground">
                  {formData.places.length} selected
                </span>
              </div>

              {/* Selected Places Preview */}
              {formData.places.length > 0 && (
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {formData.places.map((place) => (
                      <Badge
                        key={place._id}
                        variant="secondary"
                        className="px-3 py-1.5 text-sm flex items-center gap-2 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800"
                      >
                        <MapPin size={12} />
                        <span className="max-w-[200px] truncate" title={formatLocationDisplay(place)}>
                          {formatLocationDisplay(place)}
                        </span>
                        <button
                          onClick={() => handleRemovePlace(place._id)}
                          className="ml-1 text-red-500 hover:text-red-700 flex-shrink-0"
                        >
                          <X size={12} />
                        </button>
                      </Badge>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Video will be linked to these {formData.places.length} verified places
                  </p>
                </div>
              )}

              {/* Location Search */}
              <div className="space-y-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search and add places from our database..."
                    value={locationSearch}
                    onChange={(e) => {
                      setLocationSearch(e.target.value);
                      setShowLocationSuggestions(true);
                    }}
                    onFocus={() => setShowLocationSuggestions(true)}
                    className="pl-10"
                  />
                  {searchLoading && (
                    <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 animate-spin text-muted-foreground" />
                  )}
                </div>

                {/* Location Suggestions from Database */}
                {showLocationSuggestions && locationSearch && (
                  <div className="border rounded-lg bg-background shadow-lg max-h-60 overflow-y-auto">
                    {searchLoading ? (
                      <div className="p-4 text-center text-sm text-muted-foreground">
                        <Loader2 className="h-4 w-4 animate-spin mx-auto mb-2" />
                        Searching places...
                      </div>
                    ) : searchError ? (
                      <div className="p-3 text-sm text-red-600 text-center">
                        Error searching places. Please try again.
                      </div>
                    ) : searchResults.length > 0 ? (
                      searchResults.map((place) => (
                        <div
                          key={place._id}
                          className={`p-3 hover:bg-muted cursor-pointer border-b last:border-b-0 transition-colors ${
                            formData.places.some(p => p._id === place._id) ? 'bg-blue-50' : ''
                          }`}
                          onClick={() => handleAddPlace(place)}
                        >
                          <div className="flex items-center gap-3">
                            <MapPin size={14} className="text-muted-foreground" />
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium truncate">{place.name}</div>
                              <div className="text-xs text-muted-foreground truncate">
                                {place.address?.formatted || 
                                 (place.address?.city && place.address?.country 
                                  ? `${place.address.city}, ${place.address.country}`
                                  : place.address?.city || place.address?.country || 'Location details unavailable'
                                 )}
                              </div>
                            </div>
                            <Badge variant="outline" className="text-xs capitalize flex-shrink-0">
                              {place.type}
                            </Badge>
                            {formData.places.some(p => p._id === place._id) && (
                              <Badge variant="default" className="text-xs bg-green-500 flex-shrink-0">
                                Added
                              </Badge>
                            )}
                          </div>
                        </div>
                      ))
                    ) : locationSearch.length >= 2 ? (
                      <div className="p-3 text-sm text-muted-foreground text-center">
                        No places found. Try a different search.
                      </div>
                    ) : (
                      <div className="p-3 text-sm text-muted-foreground text-center">
                        Type at least 2 characters to search...
                      </div>
                    )}
                  </div>
                )}

                {/* Search Tips */}
                {showLocationSuggestions && !locationSearch && (
                  <div className="border rounded-lg bg-muted/30 p-4">
                    <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                      <Search size={14} />
                      Search Tips
                    </h4>
                    <ul className="text-xs space-y-1 text-muted-foreground">
                      <li>• Search by place name, city, or country</li>
                      <li>• Type at least 2 characters to see results</li>
                      <li>• Add multiple locations featured in your video</li>
                      <li>• Videos linked to places get better discovery</li>
                    </ul>
                  </div>
                )}
              </div>

              {formData.places.length === 0 && (
                <div className="text-center py-4 border-2 border-dashed border-muted-foreground/20 rounded-lg">
                  <MapPin size={24} className="mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Add locations featured in your video for better discovery
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Upload Progress */}
          {uploading && (
            <div className="space-y-2">
              <Progress value={uploadProgress} />
              <p className="text-xs text-muted-foreground">
                Uploading... {uploadProgress}%
              </p>
            </div>
          )}

          {/* Status Alerts */}
          {status === "success" && (
            <Alert className="bg-green-50 border-green-300">
              <AlertDescription>
                ✅ Video uploaded successfully! {formData.places.length > 0 && `Linked to ${formData.places.length} places.`}
              </AlertDescription>
            </Alert>
          )}
          {status === "error" && (
            <Alert className="bg-red-50 border-red-300">
              <AlertDescription>
                ❌ Upload failed. Please try again.
              </AlertDescription>
            </Alert>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                setFormData({ 
                  title: "", 
                  description: "", 
                  categories: [], 
                  places: [],
                  duration: 0 
                });
                setVideoFile(null);
                setLocationSearch("");
                clearResults();
              }}
              disabled={uploading}
            >
              Reset
            </Button>
            <Button
              disabled={!videoFile || !formData.title || uploading || formData.categories.length === 0}
              onClick={uploadVideo}
            >
              {uploading ? "Uploading..." : "Publish Video"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}