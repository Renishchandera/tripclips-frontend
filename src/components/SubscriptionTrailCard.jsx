import { NavLink } from "react-router";
import { Button } from "./ui/button";

export default function SubscriptionTrailCard({ trail }) {
  return (
    <div className="flex-shrink-0 w-52 bg-card rounded-xl p-3 shadow hover:shadow-lg transition-shadow">
      <NavLink to={`/trail/${trail.id}`} className="flex flex-col items-center justify-center">
        <img
          src={trail.avatar}
          alt={trail.name}
          className="w-16 h-16 rounded-full mb-2"
        />
        <h3 className="font-semibold text-foreground text-center truncate w-full">{trail.name}</h3>
        <p className="text-xs text-muted-foreground">{trail.followers.toLocaleString()} followers</p>
      </NavLink>
      <Button className="mt-3 w-full text-sm py-1">
        Visit Trail
      </Button>
    </div>
  );
}
