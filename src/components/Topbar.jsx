import { Input } from "@/components/ui/input";
import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "./ui/button";
import {
  Bell,
  CirclePlus,
  Search,
  User,
  MenuIcon,
  Cross,
  X,
  DoorClosed,
  SidebarCloseIcon,
  SidebarClose,
  LucideSidebarClose,
  PanelRightClose,
  XSquare
} from "lucide-react";
import logo from "../assets/images/logo_blue.png";

export default function Topbar({toggleSidebar, isSidebarOpen}) {

  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full h-12 z-50 flex items-center justify-between px-1 md:px-6 bg-background/90 backdrop-blur-md border-b border-border shadow-sm">

      {/* SideBar Menu Button */}
      <div className="tcdAppMenuButton" onClick={() => {
        toggleSidebar();
      }}>
        {
          isSidebarOpen ?
          <XSquare className="mr-1"/>
          :
        <MenuIcon className="mr-1"/>
        }
      </div>
      {/* Logo */}
      <div className="flex items-center space-x-2 font-bold text-2xl text-foreground">
        <a href="/" className="flex items-center space-x-1 sm:space-x-2 hover:opacity-90 transition">
          <img src={logo} className="w-6 h-6 sm:w-8 sm:h-8" alt="TripClips Logo" />
          <span className="tracking-tight text-sm sm:text-xl">TripClips</span>
        </a>
      </div>

      {/* Search */}
     {/* Search */}
<div className="flex-1 max-w-xl mx-6 sm:flex items-center justify-center">
  {/* Mobile: Search Icon Button */}
  <div className="sm:hidden">
    <button
      onClick={() => setIsSearchOpen(!isSearchOpen)}
      className="p-2 text-muted-foreground hover:text-primary transition-colors"
    >
      <Search size={24} />
    </button>
  </div>

  {/* Desktop: Always Visible Search Bar */}
  <form
    onSubmit={handleSearch}
    className="hidden sm:block relative w-full max-w-md"
  >
    <Input
      type="text"
      placeholder="Search travel videos, places..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      className="w-full bg-card pr-10"
    />
    <button 
      type="submit"
      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
    >
      <Search size={20} />
    </button>
  </form>

  {/* Mobile: Expandable Search Bar */}
  {isSearchOpen && (
    <div className="sm:hidden absolute top-0 left-0 right-0 bg-background border-b p-4 z-50">
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            type="text"
            placeholder="Search travel videos, places..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-card pr-10"
            autoFocus
          />
          <button 
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Search size={20} />
          </button>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setIsSearchOpen(false)}
          className="shrink-0"
        >
          Cancel
        </Button>
      </form>
    </div>
  )}
</div>

      {/* Icons */}
      <div className="flex items-center space-x-4 md:space-x-6">
        <Link to="/upload">
          <CirclePlus
            className="text-muted-foreground hover:text-primary cursor-pointer transition-colors"
            size={22}
          />
        </Link>
        <Bell
          className="text-muted-foreground hover:text-primary cursor-pointer transition-colors"
          size={22}
        />
      </div>
    </header>
  );
}