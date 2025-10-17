// src/components/TrailHeader.jsx
import { Button } from "@/components/ui/button";
import { MapPin, UserPlus, UserMinus, Edit3, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router";
import SubscribeButton from "./SubscribeButton";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function TrailHeader({ trailData, isCurrentUser = false }) {
  const navigate = useNavigate();
  const [showDescriptionModal, setShowDescriptionModal] = useState(false);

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
  };

  // Check if description is long enough to need truncation
  const shouldTruncateDescription = safeTrailData.channelDescription && 
    safeTrailData.channelDescription.length > 150;

  return (
    <div className="w-full mb-4">
      {/* Banner */}
      <div className="relative w-full h-32 md:h-40 rounded-lg overflow-hidden">
        <img
          src={safeTrailData.bannerUrl}
          alt="Banner"
          className="w-full h-full object-cover"
        />
        {isCurrentUser && (
          <button 
            className="absolute top-2 right-2 bg-black/60 text-white p-1.5 rounded flex items-center gap-1 hover:bg-black/80 transition text-xs"
            onClick={handleEditClick}
          >
            <Edit3 size={14} /> Edit
          </button>
        )}
      </div>

      {/* Profile and Info Section */}
      <div className="px-4 md:px-6 mt-3">
        <div className="flex items-start gap-3 md:gap-4">
          {/* Profile Image */}
          <div className="relative -mt-12 md:-mt-14 flex-shrink-0">
            <img
              src={safeTrailData.avatarUrl}
              alt="Trail Profile"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-background shadow-lg"
            />
            {isCurrentUser && (
              <button
                className="absolute -bottom-1 -right-1 bg-muted p-1 rounded-full border-2 border-background hover:bg-muted/80 transition shadow-sm"
                onClick={handleEditClick}
              >
                <Edit3 size={12} />
              </button>
            )}
          </div>

          {/* Channel Info */}
          <div className="flex-1 min-w-0 pt-2">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex-1 min-w-0">
                <h1 className="text-xl md:text-2xl font-bold text-foreground truncate">
                  {safeTrailData.username}
                </h1>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                  <span className="font-medium">{safeTrailData.subscribersCount?.toLocaleString()} subscribers</span>
                  {/* <span>• {safeTrailData.videosCount} videos</span> */}
                </div>

                {/* Channel Description */}
                {safeTrailData.channelDescription && (
                  <div className="mt-2 max-w-2xl">
                    <p className={`text-sm text-foreground ${
                      shouldTruncateDescription ? 'line-clamp-2' : ''
                    }`}>
                      {safeTrailData.channelDescription}
                    </p>
                    
                    {/* Show More Button */}
                    {shouldTruncateDescription && (
                      <button
                        onClick={() => setShowDescriptionModal(true)}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 mt-1"
                      >
                        Show more <ChevronDown size={14} />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 flex-shrink-0">
                {!isCurrentUser ? (
                  <SubscribeButton
                    channelId={safeTrailData._id}
                    initialSubscribed={() => safeTrailData.isSignedIn ? safeTrailData.initialSubscribed : false}
                    isCurrentUser={isCurrentUser}
                  />
                ) : (
                  <Button asChild size="sm" className="bg-primary hover:bg-primary/90">
                    <Link to="/upload">Upload Video</Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description Modal */}
      <Dialog open={showDescriptionModal} onOpenChange={setShowDescriptionModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg">Channel Description</DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <div className="bg-muted/50 rounded-lg p-4 max-h-60 overflow-y-auto">
              <p className="text-sm whitespace-pre-wrap">
                {safeTrailData.channelDescription}
              </p>
            </div>
            <div className="flex justify-end mt-4">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setShowDescriptionModal(false)}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}