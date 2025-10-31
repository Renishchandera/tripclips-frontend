import {
  Earth, Search, X, Save, UserPlus, Rss, Podcast,
  CalendarHeart, LucideGalleryHorizontalEnd, Settings,
  User, GalleryThumbnails
} from 'lucide-react';
import { useLocation, Link } from 'react-router'; // Import Link

const icons = {
  Earth,
  Search,
  X,
  Save,
  UserPlus,
  Rss,
  Podcast,
  CalendarHeart,
  LucideGalleryHorizontalEnd,
  Settings,
  User,
  GalleryThumbnails
};

export default function NavButton({ navigationName, path, iconName }) {
  const location = useLocation();
  const Icon = icons[iconName] || Earth;

  // Check if current path matches the nav button path
  const isActive = location.pathname === path;

  // Handle nested routes - if you want parent routes to highlight when child is active
  // const isActive = location.pathname.startsWith(path) && path !== '/';

  return (
    <Link
      to={path}
      className={`flex items-center gap-2 px-1 sm:px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
          ? 'bg-secondary text-secondary-foreground shadow-sm'
          : 'text-foreground hover:bg-muted'
        }`}
    >
      <Icon
        size={20}
        className={isActive ? 'text-secondary-foreground' : 'text-muted-foreground'}
      />
      {navigationName && <span>{navigationName}</span>}
    </Link>
  );
}