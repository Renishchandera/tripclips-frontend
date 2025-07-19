import { Input } from "@/components/ui/input"
import { Bell, CirclePlus, User } from "lucide-react"
import logo from '../assets/images/logo_blue.png'
import TopbarStyles from '../css/TopbarStyles.module.css';

export default function Topbar() {
  return (
    <div className={`${TopbarStyles["tcdAppTopbar"]} fixed h-15 z-1505 top-0 left-0 w-full flex items-center justify-between px-6 py-3 bg-background border-b border-border`}>
      {/* Logo */}
      <div className="flex items-center space-x-2 text-foreground font-bold text-2xl">
        <a href="/" className="flex items-center space-x-2 hover:opacity-90 transition">
          <img src={logo} className="w-7 h-7" alt="TripClips Logo" />
          <span>TripClips</span>
        </a>
      </div>

      {/* Search */}
      <div className="flex-1 mx-8">
        <Input
          type="text"
          placeholder="Search"
          className="w-full bg-card text-foreground placeholder-muted-foreground border-none focus:ring-0 rounded-full px-4"
        />
      </div>

      {/* Icons */}
      <div className="flex items-center space-x-6">
        <CirclePlus className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" size={22} />
        <Bell className="text-muted-foreground hover:text-primary cursor-pointer transition-colors" size={22} />
        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center cursor-pointer hover:bg-accent transition-colors">
          <User className="text-muted-foreground hover:text-primary" size={18} />
          {/* Profile photo of user in future */}
        </div>
      </div>
    </div>
  )
}
