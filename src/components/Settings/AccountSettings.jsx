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
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { updateUserData } from '@/store/slices/authSlice';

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
  Plus,
  Trash2,
  Link as LinkIcon,
} from "lucide-react";
import { Loader2 } from "lucide-react";
import { SOCIAL_PLATFORMS_SETTINGS } from '@/constants/socialPlatforms';
const MAX_DESCRIPTION_LENGTH = 800;
export default function AccountSettings() {
  const {
    user,
    updateUser,
    uploadAvatar,
    uploadBanner,
    updateSocialLinks,
    loading: userLoading,
    service: userService
  } = useUser();

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    displayName: "",
    channelDescription: "",
    website: ""

  });

  const [socialLinks, setSocialLinks] = useState({
    youtube: "",
    twitter: "",
    instagram: "",
    facebook: "",
    twitch: "",

  });

  const [customLinks, setCustomLinks] = useState([]);

  const [imageFiles, setImageFiles] = useState({
    avatar: null,
    banner: null
  });

  const [imagePreviews, setImagePreviews] = useState({
    avatar: "",
    banner: ""
  });

  const [loading, setLoading] = useState(false);
  const [changesMade, setChangesMade] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    images: true,
    channel: true,
    social: false,
    account: false
  });

  const [descriptionCharCount, setDescriptionCharCount] = useState(0);

  // Initialize form when user data loads
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        channelDescription: user.channelDescription || "",
        website: user.website || "",
        displayName: user.displayName || ""
      });

      setImagePreviews({
        avatar: user.avatarUrl || "",
        banner: user.bannerUrl || ""
      });

      // Load social links if they exist
      if (user.socialLinks) {
        setSocialLinks(prev => ({
          ...prev,
          ...user.socialLinks
        }));
      }

      if (user.customLinks) {
        setCustomLinks(user.customLinks);
      }
    }
  }, [user]);

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Update the description change handler
  const handleInputChange = (field, value) => {
    if (field === 'channelDescription' && value.length > MAX_DESCRIPTION_LENGTH) {
      return; // Don't update if exceeds limit
    }
    setFormData(prev => ({ ...prev, [field]: value }));
    setChangesMade(true);

    // Update character count for description
    if (field === 'channelDescription') {
      setDescriptionCharCount(value.length);
    }
  };

  const handleSocialLinkChange = (platform, value) => {
    setSocialLinks(prev => ({
      ...prev,
      [platform]: value
    }));
    setChangesMade(true);
  };

  const handleCustomLinkChange = (index, field, value) => {
    const updatedLinks = [...customLinks];
    updatedLinks[index] = {
      ...updatedLinks[index],
      [field]: value
    };
    setCustomLinks(updatedLinks);
    setChangesMade(true);
  };

  const addCustomLink = () => {
    setCustomLinks(prev => [...prev, { title: "", url: "" }]);
    setChangesMade(true);
  };

  const removeCustomLink = (index) => {
    setCustomLinks(prev => prev.filter((_, i) => i !== index));
    setChangesMade(true);
  };

  const handleImageSelect = (field, file) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error("Please select an image file");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size should be less than 5MB");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setImageFiles(prev => ({
      ...prev,
      [field]: file
    }));

    setImagePreviews(prev => ({
      ...prev,
      [field]: previewUrl
    }));

    setChangesMade(true);
    toast.info(`${field === 'avatar' ? 'Avatar' : 'Banner'} selected. Click 'Save Changes' to upload.`);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!changesMade) return;
    // Client-side validation
    if (formData.channelDescription.length > MAX_DESCRIPTION_LENGTH) {
      toast.error(`Channel description cannot exceed ${MAX_DESCRIPTION_LENGTH} characters`);
      return;
    }
    setLoading(true);
    try {
      const uploadPromises = [];
      if (imageFiles.avatar) {
        uploadPromises.push(uploadAvatar(imageFiles.avatar));
      }
      if (imageFiles.banner) {
        uploadPromises.push(uploadBanner(imageFiles.banner));
      }

      if (uploadPromises.length > 0) {
        await Promise.all(uploadPromises);
      }

      // Update profile data
      const updateData = Object.fromEntries(
        Object.entries(formData).filter(([_, value]) => value !== "" && value !== null)
      );

      if (Object.keys(updateData).length > 0) {
        await updateUser(updateData);
      }

      // Update social links if any changes
      const hasSocialLinks = Object.values(socialLinks).some(link => link !== "") || customLinks.length > 0;
      if (hasSocialLinks) {
        await updateSocialLinks({
          socialLinks,
          customLinks: customLinks.filter(link => link.title && link.url)
        });

      }

      setImageFiles({ avatar: null, banner: null });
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
        website: user.website || ""
      });

      setImagePreviews({
        avatar: user.avatarUrl || "",
        banner: user.bannerUrl || ""
      });

      setSocialLinks(user.socialLinks || {
        youtube: "",
        twitter: "",
        instagram: "",
        facebook: "",
        github: "",
        linkedin: "",
        twitch: ""
      });

      setCustomLinks(user.customLinks || []);

      setImageFiles({ avatar: null, banner: null });

      const avatarInput = document.getElementById('avatar-upload');
      const bannerInput = document.getElementById('banner-upload');
      if (avatarInput) avatarInput.value = '';
      if (bannerInput) bannerInput.value = '';

      setChangesMade(false);
      toast.info("Changes reset");
    }
  };

  const handleLogout = () => {
    navigate("/logout");
  };

  const getDisplayImage = (field) => {
    return imagePreviews[field] || user?.[field === 'avatar' ? 'avatarUrl' : 'bannerUrl'] || "";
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
    <section className="space-y-6 max-w-4xl mx-auto sm:px-4">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Account Settings
        </h1>
        <p className="text-muted-foreground">
          Manage your channel information and appearance
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Images Section */}
        <Card className="border border-muted/50">
          <CardHeader
            className="pb-3 cursor-pointer hover:bg-muted/20 transition-colors rounded-t-lg"
            onClick={() => toggleSection('images')}
          >
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Image className="h-4 w-4" />
                Profile Images
              </CardTitle>
              <div className="transform transition-transform">
                {expandedSections.images ? '−' : '+'}
              </div>
            </div>
            <CardDescription className="text-sm">
              Customize how your channel appears to viewers
            </CardDescription>
          </CardHeader>
          {expandedSections.images && (
            <CardContent className="space-y-4 pt-4">
              {/* Banner Upload */}
              <div className="space-y-2">
                <Label htmlFor="banner-upload" className="text-sm font-medium">
                  Channel Banner
                  {imageFiles.banner && (
                    <span className="ml-2 text-xs text-yellow-600 font-normal">
                      (Unsaved)
                    </span>
                  )}
                </Label>
                <div className="relative group">
                  <div className="aspect-video w-full rounded-md border border-dashed border-muted-foreground/25 overflow-hidden bg-muted/20">
                    {getDisplayImage('banner') ? (
                      <img
                        src={getDisplayImage('banner')}
                        alt="Banner preview"
                        className="w-full h-24 object-cover"
                      />
                    ) : (
                      <div className="w-full h-24 flex items-center justify-center text-muted-foreground">
                        <Image className="h-6 w-6 opacity-50" />
                      </div>
                    )}
                  </div>
                  <input
                    id="banner-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageSelect('banner', e.target.files[0])}
                    disabled={loading}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      className="flex items-center gap-1 text-xs"
                      onClick={() => document.getElementById('banner-upload').click()}
                      disabled={loading}
                    >
                      <Upload className="h-3 w-3" />
                      {imageFiles.banner ? "Change" : "Select"}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Avatar Upload */}
              <div className="space-y-2">
                <Label htmlFor="avatar-upload" className="text-sm font-medium">
                  Profile Picture
                  {imageFiles.avatar && (
                    <span className="ml-2 text-xs text-yellow-600 font-normal">
                      (Unsaved)
                    </span>
                  )}
                </Label>
                <div className="flex items-center gap-4">
                  <div className="relative group">
                    <div className="w-16 h-16 rounded-full border-2 border-background shadow-sm overflow-hidden bg-muted/20">
                      {getDisplayImage('avatar') ? (
                        <img
                          src={getDisplayImage('avatar')}
                          alt="Avatar preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <User className="h-6 w-6 opacity-50" />
                        </div>
                      )}
                    </div>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                      <label htmlFor="avatar-upload" className="cursor-pointer">
                        <Edit3 className="h-3 w-3 text-white" />
                      </label>
                    </div>
                    <input
                      id="avatar-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleImageSelect('avatar', e.target.files[0])}
                      disabled={loading}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">
                      Click to select a new profile picture. Recommended: 400x400px.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          )}
        </Card>

        {/* Channel Information Section */}
        <Card className="border border-muted/50">
          <CardHeader
            className="pb-3 cursor-pointer hover:bg-muted/20 transition-colors rounded-t-lg"
            onClick={() => toggleSection('channel')}
          >
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <User className="h-4 w-4" />
                Channel Information
              </CardTitle>
              <div className="transform transition-transform">
                {expandedSections.channel ? '−' : '+'}
              </div>
            </div>
            <CardDescription className="text-sm">
              Update your channel name, description, and links
            </CardDescription>
          </CardHeader>
          {expandedSections.channel && (
            <CardContent className="space-y-4 pt-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="username" className="text-sm font-medium">
                    Username *
                  </Label>
                  <Input
                    id="username"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    placeholder="Enter your username"
                    className="h-9 text-sm"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="displayName" className="text-sm font-medium">
                    Display Name *
                  </Label>
                  <Input
                    id="displayName"
                    value={formData.displayName}
                    onChange={(e) => handleInputChange('displayName', e.target.value)}
                    placeholder="Enter your Display Name"
                    className="h-9 text-sm"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website" className="text-sm font-medium flex items-center gap-1">
                    <Globe className="h-3 w-3" />
                    Website
                  </Label>
                  <Input
                    id="website"
                    type="url"
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    placeholder="https://your-website.com"
                    className="h-9 text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="channelDescription" className="text-sm font-medium">
                    Channel Description
                  </Label>
                  <span className={`text-xs ${descriptionCharCount > MAX_DESCRIPTION_LENGTH
                    ? 'text-red-500'
                    : 'text-muted-foreground'
                    }`}>
                    {descriptionCharCount}/{MAX_DESCRIPTION_LENGTH}
                  </span>
                </div>
                <Textarea
                  id="channelDescription"
                  value={formData.channelDescription}
                  onChange={(e) => handleInputChange('channelDescription', e.target.value)}
                  placeholder="Tell viewers about your channel..."
                  rows={3}
                  className={`resize-none text-sm ${descriptionCharCount > MAX_DESCRIPTION_LENGTH
                    ? 'border-red-300 focus:border-red-500 focus:ring-red-200'
                    : ''
                    }`}
                />
                {descriptionCharCount > MAX_DESCRIPTION_LENGTH && (
                  <p className="text-xs text-red-500">
                    Channel description cannot exceed {MAX_DESCRIPTION_LENGTH} characters
                  </p>
                )}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Social Links Section */}
        <Card className="border border-muted/50">
          <CardHeader
            className="pb-3 cursor-pointer hover:bg-muted/20 transition-colors rounded-t-lg"
            onClick={() => toggleSection('social')}
          >
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <LinkIcon className="h-4 w-4" />
                Social Links
              </CardTitle>
              <div className="transform transition-transform">
                {expandedSections.social ? '−' : '+'}
              </div>
            </div>
            <CardDescription className="text-sm">
              Add your social media profiles and custom links
            </CardDescription>
          </CardHeader>
          {expandedSections.social && (
            <CardContent className="space-y-4 pt-4">
              {/* Platform Links */}
              <div className="grid gap-3 md:grid-cols-2">
                {Object.entries(SOCIAL_PLATFORMS_SETTINGS).map(([platform, config]) => {
                  const IconComponent = config.icon;
                  return (
                    <div key={platform} className="space-y-2">
                      <Label htmlFor={platform} className="text-sm font-medium flex items-center gap-1">
                        <IconComponent className="h-3 w-3" />
                        {config.label}
                      </Label>
                      <Input
                        id={platform}
                        type="url"
                        value={socialLinks[platform]}
                        onChange={(e) => handleSocialLinkChange(platform, e.target.value)}
                        placeholder={config.placeholder}
                        className="h-9 text-sm"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Custom Links */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium">Custom Links</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addCustomLink}
                    className="flex items-center gap-1 h-7 text-xs"
                  >
                    <Plus className="h-3 w-3" />
                    Add Link
                  </Button>
                </div>

                {customLinks.map((link, index) => (
                  <div key={index} className="flex gap-2 items-start">
                    <div className="flex-1 grid grid-cols-2 gap-2">
                      <Input
                        placeholder="Link title"
                        value={link.title}
                        onChange={(e) => handleCustomLinkChange(index, 'title', e.target.value)}
                        className="h-9 text-sm"
                      />
                      <Input
                        type="url"
                        placeholder="https://example.com"
                        value={link.url}
                        onChange={(e) => handleCustomLinkChange(index, 'url', e.target.value)}
                        className="h-9 text-sm"
                      />
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => removeCustomLink(index)}
                      className="h-9 px-2 text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                ))}

                {customLinks.length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-2">
                    No custom links added yet
                  </p>
                )}
              </div>
            </CardContent>
          )}
        </Card>

        {/* Account Information Section */}
        <Card className="border border-muted/50 bg-muted/5">
          <CardHeader
            className="pb-3 cursor-pointer hover:bg-muted/10 transition-colors rounded-t-lg"
            onClick={() => toggleSection('account')}
          >
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Mail className="h-4 w-4" />
                Account Information
              </CardTitle>
              <div className="transform transition-transform">
                {expandedSections.account ? '−' : '+'}
              </div>
            </div>
          </CardHeader>
          {expandedSections.account && (
            <CardContent className="pt-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  value={user?.email || ""}
                  disabled
                  placeholder="you@example.com"
                  className="h-9 text-sm bg-muted/20 opacity-70 cursor-not-allowed"
                />
              </div>
            </CardContent>
          )}
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-center pt-4 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={handleLogout}
            className="flex items-center gap-2 text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 text-sm h-9"
          >
            <LogOut className="h-3 w-3" />
            Sign Out
          </Button>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={!changesMade || loading}
              className="flex items-center gap-2 text-sm h-9 px-4"
            >
              <X className="h-3 w-3" />
              Reset
            </Button>

            <Button
              type="submit"
              disabled={!changesMade || loading}
              className="flex items-center gap-2 px-6 text-sm h-9 min-w-28"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="h-3 w-3" />
                  Save
                </>
              )}
            </Button>
          </div>
        </div>
      </form>

      {changesMade && (
        <div className="fixed bottom-4 right-4 bg-primary text-primary-foreground px-3 py-1.5 rounded-full shadow-lg animate-pulse text-xs">
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            Unsaved changes
          </div>
        </div>
      )}
    </section>
  );
}