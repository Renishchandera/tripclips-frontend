// src/components/TrailHeader.jsx
import { Button } from "@/components/ui/button";
import { Globe, Link2, ExternalLink, Users, Calendar, Video, Eye, Edit3 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import SubscribeButton from "./SubscribeButton";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Social platform icons and labels
const socialPlatforms = {
  website: { icon: Globe, label: "Website", color: "text-blue-600 dark:text-blue-400" },
  youtube: { icon: null, label: "YouTube", color: "text-red-600 dark:text-red-400" },
  twitter: { icon: null, label: "X", color: "text-gray-800 dark:text-gray-200" },
  instagram: { icon: null, label: "Instagram", color: "text-pink-600 dark:text-pink-400" },
  facebook: { icon: null, label: "Facebook", color: "text-blue-600 dark:text-blue-400" },
  tiktok: { icon: null, label: "TikTok", color: "text-gray-800 dark:text-gray-200" },
  linkedin: { icon: null, label: "LinkedIn", color: "text-blue-700 dark:text-blue-500" },
  github: { icon: null, label: "GitHub", color: "text-gray-800 dark:text-gray-200" },
  twitch: { icon: null, label: "Twitch", color: "text-purple-600 dark:text-purple-400" },
  discord: { icon: null, label: "Discord", color: "text-indigo-600 dark:text-indigo-400" }
};

export default function TrailHeader({ trailData, isCurrentUser = false }) {
  const navigate = useNavigate();
  const [showChannelInfoModal, setShowChannelInfoModal] = useState(false);

  const handleEditClick = () => {
    navigate("/settings?tab=account");
  };

  // Fallback data
  const safeTrailData = trailData || {
    bannerUrl: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1400&q=80",
    avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    username: "TravelWithAlex",
    subscribersCount: 15230,
    videosCount: 48,
    channelDescription: "Welcome to my travel channel! Join me as I explore the world and share amazing experiences.",
    website: "",
    socialLinks: {},
    createdAt: new Date().toISOString()
  };

  // Get all available links
  const getAvailableLinks = () => {
    const links = [];
    
    // Add website if available
    if (safeTrailData.website) {
      links.push({
        type: 'website',
        url: safeTrailData.website,
        ...socialPlatforms.website
      });
    }
    
    // Add social links
    if (safeTrailData.socialLinks) {
      Object.entries(safeTrailData.socialLinks).forEach(([platform, url]) => {
        if (url && socialPlatforms[platform] && platform !== 'customLinks') {
          links.push({
            type: platform,
            url,
            ...socialPlatforms[platform]
          });
        }
      });
      
      // Add custom links
      if (safeTrailData.socialLinks.customLinks) {
        safeTrailData.socialLinks.customLinks.forEach((link, index) => {
          links.push({
            type: 'custom',
            url: link.url,
            title: link.title,
            icon: Link2,
            color: "text-blue-600 dark:text-blue-400"
          });
        });
      }
    }
    
    return links;
  };

  const allLinks = getAvailableLinks();
  const hasLinks = allLinks.length > 0;
  const hasDescription = safeTrailData.channelDescription;
  const hasExtendedContent = hasDescription || hasLinks;

  // Format URL for display
  const formatUrl = (url) => {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname.replace('www.', '');
    } catch {
      return url.length > 20 ? url.substring(0, 20) + '...' : url;
    }
  };

  // Format join date
  const formatJoinDate = (dateString) => {
    if (!dateString) return "Unknown";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    });
  };

  return (
    <div className="w-full mb-6">
      {/* Banner */}
      <div className="relative w-full h-32 md:h-40 rounded-xl overflow-hidden bg-gradient-to-r from-primary/10 to-muted/30">
        <img
          src={safeTrailData.bannerUrl}
          alt="Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
        {isCurrentUser && (
          <button 
            className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm text-foreground p-2 rounded-lg flex items-center gap-1 hover:bg-background transition-all text-sm font-medium shadow-lg border border-border/50"
            onClick={handleEditClick}
          >
            <Edit3 size={16} /> Edit Channel
          </button>
        )}
      </div>

      {/* Profile and Info Section */}
      <div className="px-4 md:px-6 mt-3">
        <div className="flex items-start gap-4 md:gap-6">
          {/* Profile Image */}
          <div className="relative -mt-16 md:-mt-20 flex-shrink-0">
            <div className="relative">
              <img
                src={safeTrailData.avatarUrl}
                alt="Trail Profile"
                className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border-4 border-background shadow-xl bg-background"
              />
              {isCurrentUser && (
                <button
                  className="absolute -bottom-2 -right-2 bg-background p-1.5 rounded-full border-2 border-background hover:bg-accent transition-all shadow-lg hover:scale-110"
                  onClick={handleEditClick}
                >
                  <Edit3 size={14} className="text-muted-foreground" />
                </button>
              )}
            </div>
          </div>

          {/* Channel Info */}
          <div className="flex-1 min-w-0 pt-2">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
              <div className="flex-1 min-w-0 space-y-3">
                {/* Channel Name and Stats */}
                <div className="space-y-2">
                  <h1 className="text-2xl md:text-3xl font-bold text-foreground truncate">
                    {safeTrailData.username}
                  </h1>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Users size={16} />
                      <span>{safeTrailData.subscribersCount?.toLocaleString()} subscribers</span>
                    </div>
                    {safeTrailData.videosCount > 0 && (
                      <div className="flex items-center gap-1.5">
                        <Video size={16} />
                        <span>{safeTrailData.videosCount} videos</span>
                      </div>
                    )}
                    {hasExtendedContent && (
                      <button
                        onClick={() => setShowChannelInfoModal(true)}
                        className="flex items-center gap-1.5 text-primary hover:text-primary/80 transition-colors font-medium group"
                      >
                        <Eye size={16} />
                        <span className="group-hover:underline">View details</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Channel Preview - Only show first line of description and first 2 links */}
                {hasExtendedContent && (
                  <div className="max-w-3xl space-y-2">
                    {/* Description Preview */}
                    {hasDescription && (
                      <p className="text-sm text-foreground leading-relaxed line-clamp-1">
                        {safeTrailData.channelDescription}
                      </p>
                    )}
                    
                    {/* Links Preview */}
                    {hasLinks && (
                      <div className="flex flex-wrap items-center gap-2">
                        {allLinks.slice(0, 2).map((link, index) => {
                          const IconComponent = link.icon || Globe;
                          return (
                            <a
                              key={`${link.type}-${index}`}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`flex items-center gap-2 px-2 py-1 rounded-lg text-xs font-medium transition-all hover:scale-105 ${link.color} bg-accent/50 hover:bg-accent border border-border/50`}
                              title={link.title || link.label}
                            >
                              <IconComponent size={12} />
                              <span className="font-semibold">{link.title || formatUrl(link.url)}</span>
                            </a>
                          );
                        })}
                        
                        {/* Show more indicator */}
                        {(allLinks.length > 2 || hasDescription) && (
                          <button
                            onClick={() => setShowChannelInfoModal(true)}
                            className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
                          >
                            +{Math.max(allLinks.length - 2, 0)} more
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 flex-shrink-0">
                {!isCurrentUser ? (
                  <SubscribeButton
                    channelId={safeTrailData._id}
                    initialSubscribed={safeTrailData.isSubscribed || false}
                    isCurrentUser={isCurrentUser}
                  />
                ) : (
                  <div className="flex gap-3">
                    <Button asChild size="sm" className="bg-primary hover:bg-primary/90 shadow-lg px-6">
                      <Link to="/upload" className="flex items-center gap-2">
                        <Video size={16} />
                        Upload
                      </Link>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleEditClick}
                      className="border-border/50 hover:bg-accent"
                    >
                      <Edit3 size={16} />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unified Channel Info Modal */}
      <Dialog open={showChannelInfoModal} onOpenChange={setShowChannelInfoModal}>
        <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader className="flex-shrink-0">
            <DialogTitle className="text-xl flex items-center gap-3">
              <img
                src={safeTrailData.avatarUrl}
                alt={safeTrailData.username}
                className="w-12 h-12 rounded-lg"
              />
              <div>
                <div className="font-bold">{safeTrailData.username}</div>
                <div className="text-sm text-muted-foreground font-normal">
                  {safeTrailData.subscribersCount?.toLocaleString()} subscribers
                </div>
              </div>
            </DialogTitle>
          </DialogHeader>
          
          <div className="flex-1 overflow-y-auto space-y-6 py-2">
            {/* Description - Full */}
            {hasDescription && (
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">About</h3>
                <div className="bg-muted/30 rounded-xl p-4">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap text-foreground">
                    {safeTrailData.channelDescription}
                  </p>
                </div>
              </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-muted/30 rounded-xl p-4 text-center">
                <Users className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">{safeTrailData.subscribersCount?.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Subscribers</div>
              </div>
              {safeTrailData.videosCount > 0 && (
                <div className="bg-muted/30 rounded-xl p-4 text-center">
                  <Video className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{safeTrailData.videosCount}</div>
                  <div className="text-xs text-muted-foreground">Videos</div>
                </div>
              )}
              <div className="bg-muted/30 rounded-xl p-4 text-center">
                <Calendar className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-lg font-bold text-foreground">{formatJoinDate(safeTrailData.createdAt)}</div>
                <div className="text-xs text-muted-foreground">Joined</div>
              </div>
              {safeTrailData.viewsCount > 0 && (
                <div className="bg-muted/30 rounded-xl p-4 text-center">
                  <Eye className="w-6 h-6 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold text-foreground">{safeTrailData.viewsCount?.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">Views</div>
                </div>
              )}
            </div>

            {/* Links Section - Full */}
            {hasLinks && (
              <div className="space-y-3">
                <h3 className="font-semibold text-lg text-foreground">Links</h3>
                <div className="grid gap-2">
                  {allLinks.map((link, index) => {
                    const IconComponent = link.icon || Globe;
                    return (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all group"
                      >
                        <div className={`p-2 rounded-lg bg-background/50 ${link.color}`}>
                          <IconComponent size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {link.title || link.label}
                          </div>
                          <div className="text-sm text-muted-foreground truncate">
                            {link.url}
                          </div>
                        </div>
                        <ExternalLink size={16} className="text-muted-foreground flex-shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border flex-shrink-0">
            <Button 
              variant="outline" 
              onClick={() => setShowChannelInfoModal(false)}
              className="border-border/50"
            >
              Close
            </Button>
            {!isCurrentUser && (
              <SubscribeButton
                channelId={safeTrailData._id}
                initialSubscribed={safeTrailData.isSubscribed || false}
                isCurrentUser={isCurrentUser}
                className="min-w-24"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}