// src/components/pages/UploadPage.jsx
import { useState, useRef } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import api from "../utils/axiosInstance";
import { Checkbox } from "../ui/checkbox";

const categories = ["beaches", "mountains", "cities", "cultural", "adventure"];

export default function UploadPage() {
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    categories: [],
    tags: [],
    location: "",
  });
  const [tagInput, setTagInput] = useState("");
  const [status, setStatus] = useState(null); // success | error | null
  const videoInputRef = useRef(null);
  const thumbInputRef = useRef(null);

  // ---------- Handlers ----------
  const handleFileChange = (e, type) => {
    const file = e.target.files[0];
    if (type === "video") setVideoFile(file);
    else setThumbnailFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("video/")) {
      setVideoFile(file);
    }
  };

  const addTag = (e) => {
    e.preventDefault();
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, tagInput.trim()] });
    }
    setTagInput("");
  };

  const removeTag = (tag) => {
    setFormData({ ...formData, tags: formData.tags.filter((t) => t !== tag) });
  };

  const uploadVideo = async () => {
    if (!videoFile || !formData.title) return;

    try {
      setUploading(true);
      setStatus(null);

      // 1. Get Cloudinary signature
      const sigRes = await api.get("/videos/cloudinary-signature");
      console.log(sigRes);
      const { timestamp, signature, cloudName, apiKey } = sigRes.data;
        console.log(timestamp);
        console.log(signature);
        console.log(cloudName);
        console.log(apiKey);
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

      // 3. Save metadata
      await api.post("/videos", {
        title: formData.title,
        description: formData.description,
        // category: formData.category,
        categories: formData.categories,
        tags: formData.tags,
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
      setThumbnailFile(null);
      setFormData({ title: "", description: "", categories: [], tags: [], location: "" });
    }
  };

  // ---------- UI ----------
  return (
    <main className="w-full max-w-3xl mx-auto py-10 px-4">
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
              onChange={(e) => handleFileChange(e, "video")}
            />
          </div>

          {/* Thumbnail Upload */}
          {/* <div
            className="border-2 border-dashed border-border rounded-xl p-4 text-center cursor-pointer hover:bg-muted/40 transition"
            onClick={() => thumbInputRef.current.click()}
          >
            {thumbnailFile ? (
              <div className="flex flex-col items-center space-y-2">
                <img
                  src={URL.createObjectURL(thumbnailFile)}
                  alt="Thumbnail Preview"
                  className="max-h-40 rounded-lg object-cover"
                />
                <p className="text-sm text-foreground">
                  {thumbnailFile.name}
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center space-y-2 text-muted-foreground">
                <ImageIcon size={28} />
                <p className="text-xs">Optional thumbnail</p>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              hidden
              ref={thumbInputRef}
              onChange={(e) => handleFileChange(e, "thumbnail")}
            />
          </div> */}

          {/* Form Fields */}
          <div className="space-y-4">
            <Input
              placeholder="Video Title *"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <Textarea
              placeholder="Description"
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />

            {/* Category Select */}
            {/* <Select
              value={formData.category}
              onValueChange={(val) =>
                setFormData({ ...formData, category: val })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beaches">Beaches</SelectItem>
                <SelectItem value="mountains">Mountains</SelectItem>
                <SelectItem value="cities">Cities</SelectItem>
                <SelectItem value="cultural">Cultural</SelectItem>
                <SelectItem value="adventure">Adventure</SelectItem>
              </SelectContent>
            </Select> */}

            {/* Category Multi-Select (max 3) */}
<div>
  <p className="text-sm font-medium mb-2">Categories (up to 3)</p>
  <div className="grid grid-cols-2 gap-2">
    {categories.map((cat) => (
      <label
        key={cat}
        className="flex items-center gap-2 cursor-pointer"
      >
        <Checkbox
          checked={formData.categories?.includes(cat)}
          onCheckedChange={(checked) => {
            let newCats = [...(formData.categories || [])];
            if (checked) {
              if (newCats.length < 3) newCats.push(cat);
            } else {
              newCats = newCats.filter((c) => c !== cat);
            }
            setFormData({ ...formData, categories: newCats });
          }}
        />
        <span className="capitalize">{cat}</span>
      </label>
    ))}
  </div>
  {formData.categories?.length > 3 && (
    <p className="text-xs text-red-500 mt-1">
      You can select up to 3 categories only.
    </p>
  )}
</div>


            {/* Tags Input */}
            <div>
              <form onSubmit={addTag} className="flex gap-2">
                <Input
                  placeholder="Add a tag"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                />
                <Button type="submit" variant="secondary">
                  Add
                </Button>
              </form>
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1 bg-muted px-2 py-1 rounded-full text-xs"
                  >
                    {tag}
                    <X
                      size={12}
                      className="cursor-pointer hover:text-red-500"
                      onClick={() => removeTag(tag)}
                    />
                  </span>
                ))}
              </div>
            </div>

            <Input
              placeholder="Location (optional)"
              value={formData.location}
              onChange={(e) =>
                setFormData({ ...formData, location: e.target.value })
              }
            />
          </div>

          {/* Progress */}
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
                setFormData({ title: "", description: "", category: "", tags: [], location: "" });
                setVideoFile(null);
                setThumbnailFile(null);
              }}
              disabled={uploading}
            >
              Reset
            </Button>
            <Button
              disabled={!videoFile || !formData.title || uploading}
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
