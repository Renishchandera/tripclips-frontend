// src/utils/categoryUtils.js
import { 
  CATEGORIES, 
  CATEGORIES_ARRAY, 
  getCategoryById, 
  getCategoryIcon, 
  getCategoryName, 
  getCategoryColorClasses,
  CATEGORY_COLORS 
} from '../constants/videoCategories';

// Main category utility functions
export const categoryUtils = {
  // Get all categories
  getAllCategories: () => CATEGORIES_ARRAY,
  
  // Get category by ID
  getCategory: (categoryId) => getCategoryById(categoryId),
  
  // Get category name
  getName: (categoryId) => getCategoryName(categoryId),
  
  // Get category emoji
  getEmoji: (categoryId) => getCategoryIcon(categoryId),
  
  // Get color classes for styling
  getColorClasses: (categoryId) => getCategoryColorClasses(categoryId),
  
  // Get complete badge info (most commonly used)
  getBadgeInfo: (categoryId) => {
    const category = getCategoryById(categoryId);
    const colorClasses = getCategoryColorClasses(categoryId);
    
    return {
      id: category.id,
      name: category.name,
      emoji: category.emoji,
      colorClasses,
      className: `inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-medium ${colorClasses}`
    };
  },
  
  // Get multiple categories by IDs
  getCategories: (categoryIds = []) => {
    return categoryIds.map(id => getCategoryById(id)).filter(Boolean);
  },
  
  // Check if category exists
  isValidCategory: (categoryId) => {
    return Boolean(CATEGORIES[categoryId]);
  },
  
  // Get categories for display (with limit)
  getDisplayCategories: (categoryIds = [], limit = null) => {
    const categories = categoryIds.map(id => getCategoryById(id)).filter(Boolean);
    return limit ? categories.slice(0, limit) : categories;
  },
  
  // Search categories by name
  searchCategories: (query = '') => {
    if (!query) return CATEGORIES_ARRAY;
    
    const lowerQuery = query.toLowerCase();
    return CATEGORIES_ARRAY.filter(category => 
      category.name.toLowerCase().includes(lowerQuery) ||
      category.description.toLowerCase().includes(lowerQuery)
    );
  }
};

// Default export for easy importing
export default categoryUtils;

// Named exports for specific use cases
export {
  CATEGORIES,
  CATEGORIES_ARRAY,
  getCategoryById,
  getCategoryIcon,
  getCategoryName,
  getCategoryColorClasses,
  CATEGORY_COLORS
};