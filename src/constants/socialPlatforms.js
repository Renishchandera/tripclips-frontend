// src/constants/socialPlatforms.js
import {
  Globe,
  Link2,
  Youtube,
  Twitter,
  Instagram,
  Facebook,
  Github,
  Linkedin,
  Twitch,
  X
} from "lucide-react";

export const SOCIAL_PLATFORMS = {
  website: { 
    icon: Globe, 
    label: "Website", 
    color: "text-blue-600 dark:text-blue-400",
    placeholder: "https://your-website.com" 
  },
  youtube: { 
    icon: Youtube, 
    label: "YouTube", 
    color: "text-red-600 dark:text-red-400",
    placeholder: "https://youtube.com/username" 
  },
  twitter: { 
    icon: X, 
    label: "X", 
    color: "text-gray-800 dark:text-gray-200",
    placeholder: "https://twitter.com/username" 
  },
  instagram: { 
    icon: Instagram, 
    label: "Instagram", 
    color: "text-pink-600 dark:text-pink-400",
    placeholder: "https://instagram.com/username" 
  },
  facebook: { 
    icon: Facebook, 
    label: "Facebook", 
    color: "text-blue-600 dark:text-blue-400",
    placeholder: "https://facebook.com/username" 
  },
  github: { 
    icon: Github, 
    label: "GitHub", 
    color: "text-gray-800 dark:text-gray-200",
    placeholder: "https://github.com/username" 
  },
  linkedin: { 
    icon: Linkedin, 
    label: "LinkedIn", 
    color: "text-blue-700 dark:text-blue-500",
    placeholder: "https://linkedin.com/in/username" 
  },
  twitch: { 
    icon: Twitch, 
    label: "Twitch", 
    color: "text-purple-600 dark:text-purple-400",
    placeholder: "https://twitch.com/username" 
  },
  discord: { 
    icon: null, 
    label: "Discord", 
    color: "text-indigo-600 dark:text-indigo-400",
    placeholder: "https://discord.gg/username" 
  },
  custom: {
    icon: Link2,
    label: "Custom Link",
    color: "text-blue-600 dark:text-blue-400",
    placeholder: "https://example.com"
  }
};

// Export platforms for settings (without website/custom since they're handled separately)
export const SOCIAL_PLATFORMS_SETTINGS = {
  youtube: SOCIAL_PLATFORMS.youtube,
  twitter: SOCIAL_PLATFORMS.twitter,
  instagram: SOCIAL_PLATFORMS.instagram,
  facebook: SOCIAL_PLATFORMS.facebook,
  // github: SOCIAL_PLATFORMS.github,
  // linkedin: SOCIAL_PLATFORMS.linkedin,
  twitch: SOCIAL_PLATFORMS.twitch,
};