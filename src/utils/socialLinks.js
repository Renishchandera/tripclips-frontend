// src/utils/socialLinks.js
import { SOCIAL_PLATFORMS } from '@/constants/socialPlatforms';

export const getAvailableLinks = (userData) => {
  const links = [];
  
  if (!userData) return links;

  // Add website if available
  if (userData.website) {
    links.push({
      type: 'website',
      url: userData.website,
      ...SOCIAL_PLATFORMS.website
    });
  }
  
  // Add social links
  if (userData.socialLinks) {
    Object.entries(userData.socialLinks).forEach(([platform, url]) => {
      if (url && SOCIAL_PLATFORMS[platform] && platform !== 'customLinks') {
        links.push({
          type: platform,
          url,
          ...SOCIAL_PLATFORMS[platform]
        });
      }
    });
    
    // Add custom links
    if (userData.socialLinks.customLinks) {
      userData.socialLinks.customLinks.forEach((link, index) => {
        links.push({
          type: 'custom',
          url: link.url,
          title: link.title,
          ...SOCIAL_PLATFORMS.custom
        });
      });
    }
  }
  
  return links;
};

export const formatUrl = (url) => {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch {
    return url.length > 20 ? url.substring(0, 20) + '...' : url;
  }
};