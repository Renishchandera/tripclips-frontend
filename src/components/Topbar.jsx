import { Input } from "@/components/ui/input";
import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Bell,
  CirclePlus,
  Search,
  User,
  MenuIcon
} from "lucide-react";
import logo from "../assets/images/logo_blue.png";

export default function Topbar({toggleSidebar}) {

  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full h-12 z-50 flex items-center justify-between px-6 bg-background/90 backdrop-blur-md border-b border-border shadow-sm">

      {/* SideBar Menu Button */}
      <div className="tcdAppMenuButton" onClick={() => {
        toggleSidebar();
      }}>
        <MenuIcon />
      </div>
      {/* Logo */}
      <div className="flex items-center space-x-2 font-bold text-2xl text-foreground">
        <a href="/" className="flex items-center space-x-2 hover:opacity-90 transition">
          <img src={logo} className="w-8 h-8" alt="TripClips Logo" />
          <span className="tracking-tight">TripClips</span>
        </a>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className="flex-1 max-w-xl mx-6 hidden md:flex items-center justify-center"
      >
        <div className="relative w-full max-w-md">
          <Input
            type="text"
            placeholder="Search travel videos, places..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-card pr-10" // Added right padding for the icon
          />
          <button 
            type="submit"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-primary transition-colors"
          >
            <Search size={20} />
          </button>
        </div>
      </form>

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