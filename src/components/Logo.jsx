// src/components/Logo.jsx
import { Link } from "react-router";
import logo from "../assets/images/logo_blue.png";

export default function Logo({ className = "", showText = true, size = "md", href = "/" }) {
  const sizeClasses = {
    sm: "w-6 h-6 text-lg",
    md: "w-8 h-8 text-2xl",
    lg: "w-12 h-12 text-3xl",
    xl: "w-16 h-16 text-4xl"
  };

  return (
    <Link 
      to={href}
      className={`flex items-center space-x-2 font-bold text-foreground hover:opacity-90 transition-opacity ${className}`}
    >
      <img 
        src={logo} 
        className={sizeClasses[size]} 
        alt="TripClips Logo" 
      />
      {showText && (
        <span className={`tracking-tight font-bold ${sizeClasses[size].split(' ')[2]}`}>
          TripClips
        </span>
      )}
    </Link>
  );
}