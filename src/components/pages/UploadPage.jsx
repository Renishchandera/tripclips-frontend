// src/components/pages/UploadPage.jsx
import { useState, useRef } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, MessageCircle, Hash, AtSign, ExternalLink, Clock, MapPin, Search, Plus } from "lucide-react";
import api from "../utils/axiosInstance";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";

// Expanded categories with emojis
const categories = [
  { id: "beaches", name: "Beaches", emoji: "🏖️" },
  { id: "mountains", name: "Mountains", emoji: "⛰️" },
  { id: "cities", name: "Cities", emoji: "🏙️" },
  { id: "cultural", name: "Cultural", emoji: "🎭" },
  { id: "adventure", name: "Adventure", emoji: "🧗" },
  { id: "wildlife", name: "Wildlife", emoji: "🐘" },
  { id: "food", name: "Food", emoji: "🍜" },
  { id: "historical", name: "Historical", emoji: "🏛️" },
  { id: "religious", name: "Religious", emoji: "🛕" },
  { id: "festivals", name: "Festivals", emoji: "🎪" },
  { id: "roadtrips", name: "Road Trips", emoji: "🚗" },
  { id: "hiking", name: "Hiking", emoji: "🥾" },
  { id: "scubadiving", name: "Scuba Diving", emoji: "🤿" },
  { id: "skiing", name: "Skiing", emoji: "⛷️" },
  { id: "camping", name: "Camping", emoji: "🏕️" },
  { id: "luxury", name: "Luxury", emoji: "💎" },
  { id: "budget", name: "Budget", emoji: "💰" },
  { id: "family", name: "Family", emoji: "👨‍👩‍👧‍👦" },
  { id: "solo", name: "Solo", emoji: "🎒" },
  { id: "couples", name: "Couples", emoji: "💑" },
  { id: "architecture", name: "Architecture", emoji: "🏛️" },
  { id: "streetart", name: "Street Art", emoji: "🎨" },
  { id: "markets", name: "Markets", emoji: "🛍️" },
  { id: "museums", name: "Museums", emoji: "🖼️" },
  { id: "parks", name: "Parks", emoji: "🌳" },
  { id: "islands", name: "Islands", emoji: "🏝️" },
  { id: "deserts", name: "Deserts", emoji: "🏜️" },
  { id: "forests", name: "Forests", emoji: "🌲" },
  { id: "lakes", name: "Lakes", emoji: "🏞️" },
  { id: "waterfalls", name: "Waterfalls", emoji: "🌊" }
];

// Sample popular locations (will be replaced with API call)
const sampleLocations = [
  "Paris, France",
  "Tokyo, Japan",
  "Bali, Indonesia",
  "New York, USA",
  "London, UK",
  "Sydney, Australia",
  "Dubai, UAE",
  "Rome, Italy",
  "Bangkok, Thailand",
  "Barcelona, Spain",
  "Singapore",
  "Istanbul, Turkey",
  "Seoul, South Korea",
  "Amsterdam, Netherlands",
  "Vancouver, Canada"
];

// Enhanced description tips focused on hashtags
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
    location: "",
    duration: 0,
  });
  const [status, setStatus] = useState(null);
  const [showDescriptionTips, setShowDescriptionTips] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [showLocationSuggestions, setShowLocationSuggestions] = useState(false);
  const [locationMode, setLocationMode] = useState("custom"); // "custom" or "search"

  const videoInputRef = useRef(null);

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
        resolve(0); // Fallback if we can't get duration
      };
      
      video.src = URL.createObjectURL(file);
    });
  };

  // Extract hashtags from description for preview
  const extractHashtags = (text) => {
    if (!text) return [];
    const hashtags = text.match(/#[\w]+/g) || [];
    return [...new Set(hashtags)]; // Remove duplicates
  };

  // Handle file changes
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      
      // Extract duration from the video file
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
      
      // Extract duration from the video file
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
  const handleLocationSelect = (location) => {
    setFormData({ ...formData, location });
    setLocationSearch("");
    setShowLocationSuggestions(false);
  };

  const handleCustomLocationChange = (value) => {
    setFormData({ ...formData, location: value });
  };

  const filteredLocations = sampleLocations.filter(location =>
    location.toLowerCase().includes(locationSearch.toLowerCase())
  );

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

      // 3. Save metadata (with duration)
      await api.post("/videos", {
        title: formData.title,
        description: formData.description,
        categories: formData.categories,
        location: formData.location,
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
        location: "",
        duration: 0 
      });
    }
  };

  const currentHashtags = extractHashtags(formData.description);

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
                placeholder="Tell viewers about your video. Use #hashtags for discovery and @mentions to tag creators..."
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

              {/* Hashtags Preview */}
              {currentHashtags.length > 0 && (
                <div className="border rounded-lg p-3 bg-muted/30">
                  <p className="text-xs font-medium mb-2 flex items-center gap-2">
                    <Hash size={14} />
                    Hashtags in description ({currentHashtags.length}):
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

            {/* Enhanced Location Section */}
            <div className="space-y-4">
              <label className="text-sm font-medium flex items-center gap-2">
                <MapPin size={16} />
                Location
              </label>
              
              {/* Location Mode Toggle */}
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={locationMode === "custom" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLocationMode("custom")}
                  className="flex items-center gap-2"
                >
                  <Plus size={14} />
                  Custom Location
                </Button>
                <Button
                  type="button"
                  variant={locationMode === "search" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLocationMode("search")}
                  className="flex items-center gap-2"
                >
                  <Search size={14} />
                  Search Places
                </Button>
              </div>

              {/* Custom Location Input */}
              {locationMode === "custom" && (
                <Input
                  placeholder="Enter custom location (e.g., Hidden Beach, Mexico)"
                  value={formData.location}
                  onChange={(e) => handleCustomLocationChange(e.target.value)}
                />
              )}

              {/* Search Location Input */}
              {locationMode === "search" && (
                <div className="space-y-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search popular destinations..."
                      value={locationSearch}
                      onChange={(e) => {
                        setLocationSearch(e.target.value);
                        setShowLocationSuggestions(true);
                      }}
                      onFocus={() => setShowLocationSuggestions(true)}
                      className="pl-10"
                    />
                  </div>

                  {/* Location Suggestions */}
                  {showLocationSuggestions && locationSearch && (
                    <div className="border rounded-lg bg-background shadow-lg max-h-60 overflow-y-auto">
                      {filteredLocations.length > 0 ? (
                        filteredLocations.map((location, index) => (
                          <div
                            key={index}
                            className="p-3 hover:bg-muted cursor-pointer border-b last:border-b-0 transition-colors"
                            onClick={() => handleLocationSelect(location)}
                          >
                            <div className="flex items-center gap-3">
                              <MapPin size={14} className="text-muted-foreground" />
                              <span className="text-sm">{location}</span>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-3 text-sm text-muted-foreground text-center">
                          No locations found. Try a different search or use custom location.
                        </div>
                      )}
                    </div>
                  )}

                  {/* Popular Locations */}
                  {showLocationSuggestions && !locationSearch && (
                    <div className="border rounded-lg bg-muted/30 p-4">
                      <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                        <MapPin size={14} />
                        Popular Destinations
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {sampleLocations.slice(0, 8).map((location, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="cursor-pointer hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 transition-colors"
                            onClick={() => handleLocationSelect(location)}
                          >
                            {location}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Selected Location Preview */}
              {formData.location && (
                <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
                  <MapPin size={14} className="text-green-600" />
                  <span className="text-sm text-green-800 dark:text-green-200 font-medium">
                    {formData.location}
                  </span>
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
                ✅ Video uploaded successfully!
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
                  location: "",
                  duration: 0 
                });
                setVideoFile(null);
                setLocationMode("custom");
                setLocationSearch("");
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