// src/components/TrailHeader.jsx
import { Button } from "@/components/ui/button";
import { MapPin, UserPlus, UserMinus, Edit3 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import SubscribeButton from "./SubscribeButton"; // Import the new component
export default function TrailHeader({trailData, isCurrentUser = false }) {
  const navigate = useNavigate();
  //console.log(trailData);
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
  
  return (
    <div className="w-full mb-6">
      {/* Banner */}
      <div className="relative w-full h-44 md:h-60 rounded-xl shadow-lg overflow-hidden">
        <img
          src={safeTrailData.bannerUrl}
          alt="Banner"
          className="w-full h-full object-cover"
        />
        {isCurrentUser && (
          <button className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-md flex items-center gap-1 hover:bg-black/70 transition" onClick={handleEditClick}>
            <Edit3 size={16} /> Edit Banner
          </button>
        )}
      </div>

      {/* Profile Image overlapping banner */}
      <div className="relative w-full flex justify-start px-4 md:px-8 -mt-12 md:-mt-16">
        <div className="relative">
          <img
            src={safeTrailData.avatarUrl}
            alt="Trail Profile"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-md"
          />
          {isCurrentUser && (
            <button
              className="absolute bottom-0 right-0 bg-black/50 p-1 rounded-full hover:bg-black/70 transition"
              onClick={handleEditClick}
            >
              <Edit3 size={16} color="white" />
            </button>
          )}
        </div>
      </div>

      {/* Trail Info */}
      <div className="px-4 md:px-8 mt-2 md:mt-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div className="flex flex-col space-y-1">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              {safeTrailData.username}
            </h2>

            <div className="flex flex-wrap items-center gap-2 text-sm md:text-base text-muted-foreground mt-1">
              <span>{safeTrailData.subscribersCount?.toLocaleString()} subscribers</span>
              {/* <span>• {safeTrailData.videosCount} videos</span> */}
            </div>

            {/* Channel Description Section */}
            {safeTrailData.channelDescription && (
              <section className="mt-2 text-sm md:text-base text-foreground max-w-lg">
                {safeTrailData.channelDescription}
              </section>
            )}
          </div>

          {!isCurrentUser && (
            <div className="mt-4 md:mt-0">
              <SubscribeButton
                channelId={safeTrailData._id}
                initialSubscribed={()=> {
                  safeTrailData.isSignedIn ? safeTrailData.initialSubscribed : false
                }}
                isCurrentUser={isCurrentUser}
              />
            </div>
          )}
          {isCurrentUser && (
            <Button asChild className="bg-primary text-primary-foreground hover:brightness-105 mt-4">
              <Link to="/upload">Upload New Video</Link>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}