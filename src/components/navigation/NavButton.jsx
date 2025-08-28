import {
  Earth, Search, X, Save, UserPlus, Rss, Podcast,
  CalendarHeart, LucideGalleryHorizontalEnd, Settings,
  User, GalleryThumbnails
} from 'lucide-react';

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
  const Icon = icons[iconName] || Earth;

  return (
    <a
      href={path}
      className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:bg-muted transition-colors"
    >
      <Icon size={20} className="text-muted-foreground" />
      {navigationName && <span>{navigationName}</span>}
    </a>
  );
}
