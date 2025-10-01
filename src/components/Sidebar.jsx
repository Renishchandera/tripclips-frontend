import Navbar from "./navigation/Navbar";
import { Settings, UserPlus, Crown } from "lucide-react";
import { useLocation, Link } from "react-router";

// Centralized navigation configuration
const navigationConfig = [
  {
    sectionName: "Wander With World",
    navButtons: [
      { navigationName: "Explore", iconName: "Earth", path: "/" },
      { navigationName: "Subscriptions", iconName: "CalendarHeart", path: "/subscriptions" },
      { navigationName: "View Places", iconName: "GalleryThumbnails", path: "/places" },
    ]
  },
  {
    sectionName: "Your World",
    navButtons: [
      { navigationName: "Your Trail", iconName: "User", path: "/my-trail" },
      { navigationName: "Itineraries", iconName: "CalendarHeart", path: "/itineraries" },
      // { navigationName: "Saved Videos", iconName: "LucideGalleryHorizontalEnd", path: "/saved" },
    ]
  }
];

// Footer navigation items
const footerNavItems = [
  { name: "Settings", icon: Settings, path: "/settings" },
  { name: "Upgrade Account", icon: UserPlus, path: "/upgrade", premium: true },


];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="tcdAppSidebar flex flex-col h-full">
      {/* Scrollable nav section */}
      <div className="sidebar-nav flex-1 overflow-y-auto">
        {navigationConfig.map((section, index) => (
          <Navbar
            key={section.sectionName}
            navbarName={section.sectionName}
            navButtons={section.navButtons}
            vertical
          />
        ))}
      </div>

      {/* Fixed footer */}
      <div className="sidebar-footer border-t border-border pt-3 mt-auto mb-12">
        {footerNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            // In your Sidebar component footer section
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-2 text-sm font-medium px-2 py-2 rounded-md transition-colors mb-1 last:mb-0 ${isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted-foreground/30'
                } ${item.premium ? 'text-amber-600 hover:bg-amber-50' : ''}`}
            >
              <Icon size={18} />
              {item.name}
              {item.premium && <Crown size={14} className="ml-auto" />}
            </Link>
          );
        })}
      </div>
    </aside>
  );
}