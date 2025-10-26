import { NavLink } from "react-router";

export default function SubscriptionTrailCard({ trail }) {
  return (
    <div className="flex-shrink-0 w-20 sm:w-24 md:w-28 bg-card rounded-xl p-2 shadow-xs hover:shadow-sm transition-all duration-200 hover:scale-105 border border-border/20">
      <NavLink 
        to={`/trail/${trail._id}`} 
        className="flex flex-col items-center space-y-2"
      >
        {/* Elegant Avatar */}
        <div className="relative">
          <img
            src={trail.avatarUrl}
            alt={trail.username}
            className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full border-2 border-background shadow-sm hover:shadow-md transition-shadow"
          />
        </div>

        {/* Clean Text Info */}
        <div className="text-center w-full space-y-1">
          <h3 className="font-semibold text-foreground text-xs sm:text-sm leading-tight line-clamp-2 hover:text-primary transition-colors">
            {trail.username}
          </h3>
          <p className="text-[10px] sm:text-xs text-muted-foreground font-medium">
            {trail.subscribersCount?.toLocaleString()} subscribers
          </p>
        </div>
      </NavLink>
    </div>
  );
}