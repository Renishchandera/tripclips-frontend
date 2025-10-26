// src/components/pages/UploadPage.jsx
import { useState, useRef } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, MessageCircle, Hash, AtSign, ExternalLink } from "lucide-react";
import api from "../utils/axiosInstance";
import { Checkbox } from "../ui/checkbox";

// Expanded categories
const categories = [
  "beaches", "mountains", "cities", "cultural", "adventure", 
  "wildlife", "food", "historical", "religious", "festivals",
  "roadtrips", "hiking", "scubadiving", "skiing", "camping",
  "luxury", "budget", "family", "solo", "couples",
  "architecture", "streetart", "markets", "museums", "parks",
  "islands", "deserts", "forests", "lakes", "waterfalls"
];

// Enhanced description tips focused on hashtags
const DESCRIPTION_TIPS = [
  "Use #hashtags for discovery (e.g., #travel, #adventure, #wanderlust)",
  "Mention @usernames to tag other creators or channels",
  "Add links to related content or resources",
  "Use line breaks for better readability",
  "Include timestamps if needed (0:00 - Introduction)",
  "Mention equipment, locations, or travel tips",
  "Popular hashtags: #travel #adventure #nature #explore #wanderlust"
];

// Popular hashtag suggestions
const POPULAR_HASHTAGS = [
  "travel", "adventure", "nature", "explore", "wanderlust",
  "vacation", "tourism", "landscape", "scenic", "journey",
  "destination", "trip", "outdoors", "culture", "heritage",
  "travelgram", "adventuretime", "naturelovers", "discoverearth", "travelphotography"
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
  });
  const [status, setStatus] = useState(null);
  const [showDescriptionTips, setShowDescriptionTips] = useState(false);
  const [showHashtagSuggestions, setShowHashtagSuggestions] = useState(false);

  const videoInputRef = useRef(null);

  // Extract hashtags from description for preview
  const extractHashtags = (text) => {
    if (!text) return [];
    const hashtags = text.match(/#[\w]+/g) || [];
    return [...new Set(hashtags)]; // Remove duplicates
  };

  // Add hashtag to description
  const addHashtag = (hashtag) => {
    const newDescription = formData.description 
      ? `${formData.description} #${hashtag}`
      : `#${hashtag}`;
    
    setFormData({ ...formData, description: newDescription });
  };

  // Handle file changes
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setVideoFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("video/")) {
      setVideoFile(file);
    }
  };

  // Category selection handler
  const handleCategoryToggle = (category) => {
    let newCategories = [...formData.categories];
    
    if (newCategories.includes(category)) {
      newCategories = newCategories.filter(c => c !== category);
    } else {
      if (newCategories.length >= 3) {
        alert("You can select up to 3 categories only");
        return;
      }
      newCategories.push(category);
    }
    
    setFormData({ ...formData, categories: newCategories });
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

      // 3. Save metadata (no tags field needed)
      await api.post("/videos", {
        title: formData.title,
        description: formData.description,
        categories: formData.categories,
        location: formData.location,
        videoUrl: cloudRes.data.secure_url,
        publicId: cloudRes.data.public_id,
      });

      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setUploading(false);
      setUploadProgress(0);
      setVideoFile(null);
      setFormData({ title: "", description: "", categories: [], location: "" });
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
              <p className="text-sm text-foreground">
                Selected: <strong>{videoFile.name}</strong>
              </p>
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
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowHashtagSuggestions(!showHashtagSuggestions)}
                    className="h-6 px-2 text-xs"
                  >
                    <Hash size={14} />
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

              {/* Hashtag Suggestions */}
              {showHashtagSuggestions && (
                <div className="border rounded-lg p-4 bg-muted/30">
                  <h4 className="text-sm font-medium mb-3 flex items-center gap-2">
                    <Hash size={16} />
                    Popular Hashtags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {POPULAR_HASHTAGS.map((hashtag) => (
                      <button
                        key={hashtag}
                        onClick={() => addHashtag(hashtag)}
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors ${
                          currentHashtags.includes(`#${hashtag}`)
                            ? 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 border border-blue-300 dark:border-blue-700'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }`}
                      >
                        <Hash size={10} />
                        {hashtag}
                        {currentHashtags.includes(`#${hashtag}`) && (
                          <span className="text-green-500 ml-1">✓</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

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
                  <p className="text-xs text-muted-foreground mt-2">
                    These hashtags will be clickable and help users discover your content
                  </p>
                </div>
              )}

              {/* Interactive Elements Preview */}
              {(formData.description.includes('http') || formData.description.includes('@')) && (
                <div className="border rounded-lg p-3 bg-muted/30">
                  <p className="text-xs font-medium mb-2 flex items-center gap-2">
                    <ExternalLink size={14} />
                    Interactive Elements Preview:
                  </p>
                  <div className="text-xs text-muted-foreground space-y-2">
                    {/* Links */}
                    {formData.description.split(/\s+/).filter(word => word.startsWith('http')).map((url, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span className="text-blue-500 break-all">{url}</span>
                        <span className="text-green-600 text-xs">✓ Clickable Link</span>
                      </div>
                    ))}
                    
                    {/* Mentions */}
                    {formData.description.split(/\s+/).filter(word => word.startsWith('@') && word.length > 1).map((mention, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <span className="text-green-500 break-all">{mention}</span>
                        <span className="text-green-600 text-xs">✓ Clickable Mention</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Categories Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-medium">Categories (max 3)</label>
                <span className="text-xs text-muted-foreground">
                  {formData.categories.length}/3 selected
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 max-h-60 overflow-y-auto p-2 border rounded-lg">
                {categories.map((category) => (
                  <label
                    key={category}
                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                      formData.categories.includes(category)
                        ? 'bg-blue-100 dark:bg-blue-900 border border-blue-300 dark:border-blue-700'
                        : 'bg-muted/50 hover:bg-muted'
                    }`}
                  >
                    <Checkbox
                      checked={formData.categories.includes(category)}
                      onCheckedChange={() => handleCategoryToggle(category)}
                    />
                    <span className="capitalize text-sm">{category}</span>
                  </label>
                ))}
              </div>
              {formData.categories.length >= 3 && (
                <p className="text-xs text-amber-600 mt-2">
                  Maximum 3 categories selected. Remove one to add another.
                </p>
              )}
            </div>

            <Input
              placeholder="Location (optional)"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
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
                setFormData({ title: "", description: "", categories: [], location: "" });
                setVideoFile(null);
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