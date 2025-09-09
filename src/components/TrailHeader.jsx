import { Button } from "@/components/ui/button";
import { MapPin, UserPlus, Edit3 } from "lucide-react";
import { Link } from "react-router";
export default function TrailHeader({ trailData, isCurrentUser = false }) {
  trailData = trailData || {
    bannerUrl: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1400&q=80",
    profileUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    trailName: "TravelWithAlex",
    location: "Tokyo, Japan",
    followers: 15230,
    videosCount: 48,
    countriesVisited: ["Japan", "Switzerland", "France", "Italy"],
    totalViews: 1204300,
    memberSince: "Jan 2022",
    website: "https://travelwithalex.com",
  };

  return (
    <div className="w-full mb-6">
      {/* Banner */}
      <div className="relative w-full h-44 md:h-60 rounded-xl shadow-lg overflow-hidden">
        <img
          src={trailData.bannerUrl}
          alt="Banner"
          className="w-full h-full object-cover"
        />
        {isCurrentUser && (
          <button className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-md flex items-center gap-1 hover:bg-black/70 transition">
            <Edit3 size={16} /> Edit Banner
          </button>
        )}
      </div>

      {/* Profile Image overlapping banner */}
      <div className="relative w-full flex justify-start px-4 md:px-8 -mt-12 md:-mt-16">
        <div className="relative">
          <img
            src={trailData.profileUrl}
            alt="Trail Profile"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-md"
          />
          {isCurrentUser && (
            <button className="absolute bottom-0 right-0 bg-black/50 p-1 rounded-full hover:bg-black/70 transition">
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
              {trailData.trailName}
            </h2>

            <div className="flex items-center text-sm md:text-base text-muted-foreground space-x-2 mt-1">
              <MapPin size={16} />
              <span>{trailData.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-sm md:text-base text-muted-foreground mt-1">
              <span>{trailData.followers.toLocaleString()} followers</span>
              <span>• {trailData.videosCount} videos</span>
            </div>

            {trailData.countriesVisited?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {trailData.countriesVisited.map((country, i) => (
                  <span
                    key={i}
                    className="bg-primary/10 text-primary text-xs md:text-sm px-2 py-1 rounded-full font-medium"
                  >
                    {country}
                  </span>
                ))}
              </div>
            )}

            {trailData.website && (
              <a
                href={trailData.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm md:text-base text-link-blue hover:underline mt-1 inline-block"
              >
                {new URL(trailData.website).hostname}
              </a>
            )}
          </div>

          {!isCurrentUser && (
            <div className="mt-4 md:mt-0">
              <Button className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <UserPlus size={18} /> Subscribe
              </Button>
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
