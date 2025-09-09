import Navbar from "./navigation/Navbar";
import { Settings, UserPlus } from "lucide-react";

const navButtons1 = [
  { navigationName: "Explore", iconName: "Earth", path: "/" },
  { navigationName: "Subscriptions", iconName: "CalendarHeart", path: "/subscriptions" },
  { navigationName: "View Places", iconName: "GalleryThumbnails", path: "/" },

];

const navButtons2 = [
  { navigationName: "Your Trail", iconName: "User", path: "/my-trail" },
  { navigationName: "Itineraries", iconName: "CalendarHeart", path: "/iteneraries" },
  { navigationName: "Saved Videos", iconName: "LucideGalleryHorizontalEnd", path: "/saved" },
];

export default function Sidebar() {
  return (
    <aside className="tcdAppSidebar">
      {/* Scrollable nav section */}
      <div className="sidebar-nav">
        <Navbar navbarName="Wander With World" navButtons={navButtons1} vertical />
        <Navbar navbarName="Your World" navButtons={navButtons2} vertical />
      </div>

      {/* Footer always visible */}
      <div className="sidebar-footer">
        <a
          href="/settings"
          className="flex items-center gap-2 text-sm font-medium text-foreground hover:bg-muted-foreground/30 px-2 py-1 rounded-md transition-colors"
        >
          <Settings size={20} /> Settings
        </a>
        <a
          href="/upgrade"
          className="flex items-center gap-2 text-sm font-medium text-primary hover:bg-primary-foreground px-2 py-1 rounded-md transition-colors"
        >
          <UserPlus size={20} /> Upgrade Account
        </a>
      </div>
    </aside>
  );
}
