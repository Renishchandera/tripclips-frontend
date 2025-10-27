// src/constants/categories.js

export const CATEGORIES = {
  beaches: {
    id: "beaches",
    name: "Beaches",
    emoji: "🏖️",
    color: "blue",
    description: "Sandy shores, ocean views, and coastal adventures"
  },
  mountains: {
    id: "mountains",
    name: "Mountains",
    emoji: "⛰️",
    color: "green",
    description: "Peak adventures, hiking trails, and mountain views"
  },
  cities: {
    id: "cities",
    name: "Cities",
    emoji: "🏙️",
    color: "purple",
    description: "Urban exploration, city life, and metropolitan adventures"
  },
  cultural: {
    id: "cultural",
    name: "Cultural",
    emoji: "🎭",
    color: "orange",
    description: "Local traditions, heritage sites, and cultural experiences"
  },
  adventure: {
    id: "adventure",
    name: "Adventure",
    emoji: "🧗",
    color: "red",
    description: "Thrilling activities and adrenaline-pumping experiences"
  },
  wildlife: {
    id: "wildlife",
    name: "Wildlife",
    emoji: "🐘",
    color: "amber",
    description: "Animal encounters, safaris, and nature conservation"
  },
  food: {
    id: "food",
    name: "Food",
    emoji: "🍜",
    color: "rose",
    description: "Culinary experiences, local cuisine, and food tours"
  },
  historical: {
    id: "historical",
    name: "Historical",
    emoji: "🏛️",
    color: "stone",
    description: "Ancient sites, monuments, and historical landmarks"
  },
  religious: {
    id: "religious",
    name: "Religious",
    emoji: "🛕",
    color: "violet",
    description: "Sacred sites, temples, and spiritual journeys"
  },
  festivals: {
    id: "festivals",
    name: "Festivals",
    emoji: "🎪",
    color: "pink",
    description: "Cultural celebrations, events, and festivals"
  },
  roadtrips: {
    id: "roadtrips",
    name: "Road Trips",
    emoji: "🚗",
    color: "indigo",
    description: "Scenic drives, road adventures, and journey stories"
  },
  hiking: {
    id: "hiking",
    name: "Hiking",
    emoji: "🥾",
    color: "emerald",
    description: "Trail walking, trekking, and outdoor exploration"
  },
  scubadiving: {
    id: "scubadiving",
    name: "Scuba Diving",
    emoji: "🤿",
    color: "cyan",
    description: "Underwater adventures and marine exploration"
  },
  skiing: {
    id: "skiing",
    name: "Skiing",
    emoji: "⛷️",
    color: "sky",
    description: "Snow sports, winter adventures, and mountain slopes"
  },
  camping: {
    id: "camping",
    name: "Camping",
    emoji: "🏕️",
    color: "lime",
    description: "Outdoor stays, nature immersion, and campfire stories"
  },
  luxury: {
    id: "luxury",
    name: "Luxury",
    emoji: "💎",
    color: "fuchsia",
    description: "Premium experiences and luxury travel"
  },
  budget: {
    id: "budget",
    name: "Budget",
    emoji: "💰",
    color: "teal",
    description: "Affordable travel and budget-friendly tips"
  },
  family: {
    id: "family",
    name: "Family",
    emoji: "👨‍👩‍👧‍👦",
    color: "amber",
    description: "Family-friendly destinations and activities"
  },
  solo: {
    id: "solo",
    name: "Solo",
    emoji: "🎒",
    color: "slate",
    description: "Solo travel experiences and tips"
  },
  couples: {
    id: "couples",
    name: "Couples",
    emoji: "💑",
    color: "pink",
    description: "Romantic getaways and couple adventures"
  },
  architecture: {
    id: "architecture",
    name: "Architecture",
    emoji: "🏛️",
    color: "stone",
    description: "Building design, landmarks, and architectural wonders"
  },
  streetart: {
    id: "streetart",
    name: "Street Art",
    emoji: "🎨",
    color: "purple",
    description: "Urban art, murals, and creative expressions"
  },
  markets: {
    id: "markets",
    name: "Markets",
    emoji: "🛍️",
    color: "yellow",
    description: "Local markets, shopping, and street vendors"
  },
  museums: {
    id: "museums",
    name: "Museums",
    emoji: "🖼️",
    color: "blue",
    description: "Art, history, and cultural exhibitions"
  },
  parks: {
    id: "parks",
    name: "Parks",
    emoji: "🌳",
    color: "green",
    description: "National parks, gardens, and natural reserves"
  },
  islands: {
    id: "islands",
    name: "Islands",
    emoji: "🏝️",
    color: "cyan",
    description: "Island getaways and tropical paradises"
  },
  deserts: {
    id: "deserts",
    name: "Deserts",
    emoji: "🏜️",
    color: "orange",
    description: "Desert landscapes and arid adventures"
  },
  forests: {
    id: "forests",
    name: "Forests",
    emoji: "🌲",
    color: "emerald",
    description: "Woodland adventures and forest exploration"
  },
  lakes: {
    id: "lakes",
    name: "Lakes",
    emoji: "🏞️",
    color: "blue",
    description: "Lake views, water activities, and serene waters"
  },
  waterfalls: {
    id: "waterfalls",
    name: "Waterfalls",
    emoji: "🌊",
    color: "cyan",
    description: "Waterfall adventures and natural water features"
  }
};

// Array format for easy iteration
export const CATEGORIES_ARRAY = Object.values(CATEGORIES);

// Helper functions
export const getCategoryById = (id) => CATEGORIES[id] || {
  id: "unknown",
  name: "Unknown",
  emoji: "📍",
  color: "gray",
  description: "Unknown category"
};

export const getCategoryIcon = (categoryId) => {
  return getCategoryById(categoryId).emoji;
};

export const getCategoryName = (categoryId) => {
  return getCategoryById(categoryId).name;
};

// Color mapping for UI components
export const CATEGORY_COLORS = {
  blue: {
    light: "border-blue-200 bg-blue-50 text-blue-700",
    dark: "dark:border-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
  },
  green: {
    light: "border-green-200 bg-green-50 text-green-700",
    dark: "dark:border-green-800 dark:bg-green-900/30 dark:text-green-300"
  },
  purple: {
    light: "border-purple-200 bg-purple-50 text-purple-700",
    dark: "dark:border-purple-800 dark:bg-purple-900/30 dark:text-purple-300"
  },
  orange: {
    light: "border-orange-200 bg-orange-50 text-orange-700",
    dark: "dark:border-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
  },
  red: {
    light: "border-red-200 bg-red-50 text-red-700",
    dark: "dark:border-red-800 dark:bg-red-900/30 dark:text-red-300"
  },
  // Add more colors as needed...
};

export const getCategoryColorClasses = (categoryId) => {
  const category = getCategoryById(categoryId);
  const color = CATEGORY_COLORS[category.color] || CATEGORY_COLORS.blue;
  return `${color.light} ${color.dark}`;
};