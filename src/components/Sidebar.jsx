// components/Sidebar.jsx
import Navbar from "./navigation/Navbar";
import { Settings, UserPlus, Crown, Shield, ChevronDown, ChevronRight } from "lucide-react";
import { useLocation, Link } from "react-router";
import { useState, useEffect } from "react";
import { useAdmin } from "./hooks/useAdmin";
import { Loader2 } from "lucide-react";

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
      { navigationName: "Saved", iconName: "LucideGalleryHorizontalEnd", path: "/saved" },
    ]
  }
];

// Admin navigation configuration
const adminNavigationConfig = [
  {
    sectionName: "Administration",
    navButtons: [
      { navigationName: "Dashboard", iconName: "BarChart3", path: "/admin" },
      { navigationName: "Video Management", iconName: "Film", path: "/admin/videos" },
      { navigationName: "User Management", iconName: "Users", path: "/admin/users" },
      { navigationName: "Analytics", iconName: "TrendingUp", path: "/admin/analytics" },
      { navigationName: "Content Moderation", iconName: "Flag", path: "/admin/moderation" },
      { navigationName: "System Settings", iconName: "Settings", path: "/admin/settings" },
      { navigationName: "Create Place", iconName: "Location", path: "/places/create"},
      { navigationName: "Edit Place", iconName: "Location", path: "/places/edit"}
    ]
  }
];

// Footer navigation items
const footerNavItems = [
  { name: "Settings", icon: Settings, path: "/settings" },
  { name: "Upgrade Account", icon: UserPlus, path: "/upgrade", premium: true },
];

export default function Sidebar({isVisible, isSidebarOpen, toggleSidebar}) {
  const location = useLocation();
  const [expandedSections, setExpandedSections] = useState({
    admin: location.pathname.startsWith('/admin')
  });
  const { isAdmin, isLoading } = useAdmin();

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  // Auto-expand admin section when on admin routes
  useEffect(() => {
    if (location.pathname.startsWith('/admin')) {
      setExpandedSections(prev => ({ ...prev, admin: true }));
    }
  }, [location.pathname]);

  // Custom admin nav item component
  const AdminNavSection = () => {
    const isActive = location.pathname.startsWith('/admin');
    
    return (
      <div className="mb-4 border-t border-border pt-4">
        {/* Admin Section Header */}
        <button
          onClick={() => toggleSection('admin')}
          className={`flex items-center justify-between w-full px-2 py-2 rounded-md transition-colors mb-1 ${
            isActive 
              ? 'bg-primary text-primary-foreground' 
              : 'text-foreground hover:bg-muted-foreground/30'
          }`}
        >
          <div className="flex items-center gap-2 text-sm font-medium">
            <Shield size={18} />
            Administration
          </div>
          {expandedSections.admin ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        </button>

        {/* Admin Sub-menu */}
        {expandedSections.admin && (
          <div className="ml-4 space-y-1 border-l border-border pl-2">
            {adminNavigationConfig[0].navButtons.map((item) => {
              const isSubItemActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 text-sm px-2 py-2 rounded-md transition-colors ${
                    isSubItemActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted-foreground/30'
                  }`}
                >
                  <span className="w-2 h-2 bg-current rounded-full opacity-60"></span>
                  {item.navigationName}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  if (isLoading) {
    return (
      <aside className={`tcdAppSidebar ${isSidebarOpen ? "tcdAppSidebarVisible" : "tcdAppSidebarHidden"} flex flex-col h-full`}>
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      </aside>
    );
  }
  
  return (
    <>   
      {/* Backdrop - Only show when sidebar is open */}
      {isSidebarOpen && (
        <div 
          className={`fixed inset-0 bg-black/50 z-40 lg:hidden`}
          onClick={toggleSidebar}
        />
      )}
      
      <aside className={`tcdAppSidebar ${isSidebarOpen ? "tcdAppSidebarVisible" : "tcdAppSidebarHidden"} flex flex-col h-full z-50`}>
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
          
          {/* Admin Section - Only show if user is admin */}
          {isAdmin && <AdminNavSection />}
        </div>

        {/* Fixed footer */}
        <div className="sidebar-footer border-t border-border pt-3 mt-auto mb-12">
          {footerNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-2 text-sm font-medium px-1 px-2 py-2 rounded-md transition-colors mb-1 last:mb-0 ${
                  isActive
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
    </>
  );
}