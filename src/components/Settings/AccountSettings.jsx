// src/components/AccountSettings.jsx
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { useUser } from "../hooks/useUser";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import {
  User,
  Mail,
  Edit3,
  Image,
  Globe,
  LogOut,
  Save,
  X,
  Upload,
  Eye,
  EyeOff
} from "lucide-react";
import { Loader2 } from "lucide-react";

export default function AccountSettings() {
  const { user, updateUser, loading: userLoading } = useUser();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    channelDescription: "",
    avatarUrl: "",
    bannerUrl: "",
    website: ""
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [changesMade, setChangesMade] = useState(false);

  

  // FIX: Use useEffect to initialize form when user data loads
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        channelDescription: user.channelDescription || "",
        avatarUrl: user.avatarUrl || "",
        bannerUrl: user.bannerUrl || "",
        website: user.website || ""
      });
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setChangesMade(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!changesMade) return;

    setLoading(true);
    try {
      // Filter out empty strings and null values
      const updateData = Object.fromEntries(
        Object.entries(formData).filter(([_, value]) => value !== "" && value !== null)
      );

      await updateUser(updateData);
      toast.success("Profile updated successfully! 🎉");
      setChangesMade(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      const errorMessage = error.response?.data?.message || "Failed to update profile";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (user) {
      setFormData({
        username: user.username || "",
        channelDescription: user.channelDescription || "",
        avatarUrl: user.avatarUrl || "",
        bannerUrl: user.bannerUrl || "",
        website: user.website || ""
      });
      setChangesMade(false);
      toast.info("Changes reset");
    }
  };

  const handleLogout = () => {
    navigate("/logout");
  };

  const handleImageUpload = async (field, file) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error("Please select an image file");
      return;
    }

    // Validate file size (5MB max)
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    // In a real app, you would upload to your server and get back a URL
    // For now, we'll create a local URL for preview
    const imageUrl = URL.createObjectURL(file);
    handleInputChange(field, imageUrl);
    toast.info(`New ${field === 'avatarUrl' ? 'avatar' : 'banner'} selected`);
  };

  if (userLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Account Settings
        </h1>
        <p className="text-muted-foreground text-lg">
          Manage your channel information and appearance
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Profile Images Section */}
        <Card className="border-2 border-muted/50 hover:border-muted/80 transition-colors">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Image className="h-5 w-5" />
              Profile Images
            </CardTitle>
            <CardDescription>
              Customize how your channel appears to viewers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Banner Preview & Upload - SIMPLER FIX */}
            <div className="space-y-3">
              <Label htmlFor="banner-upload" className="text-base font-medium">
                Channel Banner
              </Label>
              <div className="relative group">
                <div className="aspect-video w-full rounded-lg border-2 border-dashed border-muted-foreground/25 overflow-hidden bg-muted/30">
                  {formData.bannerUrl ? (
                    <img
                      src={formData.bannerUrl}
                      alt="Banner preview"
                      className="w-full h-32 object-cover"
                    />
                  ) : (
                    <div className="w-full h-32 flex items-center justify-center text-muted-foreground">
                      <Image className="h-8 w-8 opacity-50" />
                    </div>
                  )}
                </div>

                <input
                  id="banner-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleImageUpload('bannerUrl', e.target.files[0])}
                />

                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="flex items-center gap-2"
                    onClick={() => document.getElementById('banner-upload').click()}
                  >
                    <Upload className="h-4 w-4" />
                    Change Banner
                  </Button>
                </div>
              </div>
            </div>
            {/* Avatar Preview & Upload */}
            <div className="space-y-3">
              <Label htmlFor="avatar-upload" className="text-base font-medium">
                Profile Picture
              </Label>
              <div className="flex items-center gap-6">
                <div className="relative group">
                  <div className="w-20 h-20 rounded-full border-4 border-background shadow-lg overflow-hidden bg-muted/30">
                    {formData.avatarUrl ? (
                      <img
                        src={formData.avatarUrl}
                        alt="Avatar preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <User className="h-8 w-8 opacity-50" />
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                    <label htmlFor="avatar-upload" className="cursor-pointer">
                      <Edit3 className="h-4 w-4 text-white" />
                    </label>
                  </div>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageUpload('avatarUrl', e.target.files[0])}
                  />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">
                    Click the avatar to upload a new profile picture. Recommended: 400x400px, JPG or PNG.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Channel Information Section */}
        <Card className="border-2 border-muted/50 hover:border-muted/80 transition-colors">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <User className="h-5 w-5" />
              Channel Information
            </CardTitle>
            <CardDescription>
              Update your channel name, description, and links
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              {/* Username */}
              <div className="space-y-3">
                <Label htmlFor="username" className="text-base font-medium">
                  Username *
                </Label>
                <Input
                  id="username"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  placeholder="Enter your username"
                  className="h-11"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  This will be displayed as your channel name
                </p>
              </div>

              {/* Website */}
              <div className="space-y-3">
                <Label htmlFor="website" className="text-base font-medium flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Website
                </Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  placeholder="https://your-website.com"
                  className="h-11"
                />
                <p className="text-xs text-muted-foreground">
                  Link to your personal website or blog
                </p>
              </div>
            </div>

            {/* Channel Description */}
            <div className="space-y-3">
              <Label htmlFor="channelDescription" className="text-base font-medium">
                Channel Description
              </Label>
              <Textarea
                id="channelDescription"
                value={formData.channelDescription}
                onChange={(e) => handleInputChange('channelDescription', e.target.value)}
                placeholder="Tell viewers about your channel and the content you create..."
                rows={4}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground">
                {formData.channelDescription.length}/500 characters
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Read-only Email Section */}
        <Card className="border-2 border-muted/50 bg-muted/10">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Mail className="h-5 w-5" />
              Account Information
            </CardTitle>
            <CardDescription>
              Secure account details (contact support to change email)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Label htmlFor="email" className="text-base font-medium">
                Email Address
              </Label>
              <Input
                id="email"
                value={user?.email || ""}
                disabled
                placeholder="you@example.com"
                className="h-11 bg-muted/30 opacity-70 cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground">
                Contact support if you need to change your email address
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center pt-6 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={handleLogout}
            className="flex items-center gap-2 text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={!changesMade || loading}
              className="flex items-center gap-2"
            >
              <X className="h-4 w-4" />
              Reset
            </Button>

            <Button
              type="submit"
              disabled={!changesMade || loading}
              className="flex items-center gap-2 px-8 min-w-32"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </div>
      </form>

      {/* Changes Indicator */}
      {changesMade && (
        <div className="fixed bottom-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full shadow-lg animate-pulse">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-white rounded-full animate-ping" />
            Unsaved changes
          </div>
        </div>
      )}
    </section>
  );
}