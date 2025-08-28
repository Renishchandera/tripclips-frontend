import { Input } from "@/components/ui/input";
import {
  Bell,
  CirclePlus,
  Search,
  User
} from "lucide-react";
import logo from "../assets/images/logo_blue.png";

export default function Topbar() {
  return (
    <header className="fixed top-0 left-0 w-full h-16 z-50 flex items-center justify-between px-6 bg-background/90 backdrop-blur-md border-b border-border shadow-sm">
      
      {/* Logo */}
      <div className="flex items-center space-x-2 font-bold text-2xl text-foreground">
        <a href="/" className="flex items-center space-x-2 hover:opacity-90 transition">
          <img src={logo} className="w-8 h-8" alt="TripClips Logo" />
          <span className="tracking-tight">TripClips</span>
        </a>
      </div>

      {/* Search */}
      <div className="flex-1 max-w-xl mx-6 hidden md:flex items-center justify-center">
        <div className="relative w-full">
          <Input
            type="text"
            placeholder="Search travel videos, trails..."
            className="w-full bg-card text-foreground placeholder-muted-foreground border-2 focus:ring-0 rounded-full px-4 py-2 pr-12 text-sm transition-shadow focus:shadow-md"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary cursor-pointer transition-colors" size={22} />
        </div>
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-4 md:space-x-6">
        <CirclePlus className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" size={22} />
        <Bell className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" size={22} />
        {/* <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-accent transition-colors shadow-sm">
          <User className="text-muted-foreground hover:text-primary" size={20} />
        </div> */}
      </div>
    </header>
  );
}
