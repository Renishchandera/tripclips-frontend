// src/hooks/usePlaces.js
import { useState, useEffect } from 'react';
import { placeService } from '../services/placeService';

export function usePlaces(filters = {}) {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setPlaces([]);
    setPage(1);
    setHasMore(true);
    loadPlaces(1, true);
  }, [filters.category, filters.sortBy]);

  const loadPlaces = async (pageNum = 1, reset = false) => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page: pageNum,
        limit: 12,
        sortBy: filters.sortBy || 'popularityScore',
        sortOrder: 'desc'
      };

      // Add category-specific filters
      if (filters.category && filters.category !== 'all') {
        switch (filters.category) {
          case 'popular':
            params.sortBy = 'popularityScore';
            break;
          case 'topRated':
            params.sortBy = 'averageRating';
            params.minRating = 4;
            break;
          case 'nature':
            params.type = ['park', 'beach', 'hiking_trail', 'natural'];
            break;
          case 'cultural':
            params.type = ['museum', 'temple', 'church', 'cultural', 'historical'];
            break;
          case 'food':
            params.type = ['restaurant', 'cafe', 'bar'];
            break;
          case 'adventure':
            params.type = ['adventure', 'hiking_trail', 'sports'];
            break;
          case 'attraction':
            params.type = ['attraction', 'landmark', 'viewpoint'];
            break;
          default:
            break;
        }
      }

      const response = await placeService.getPlaces(params);

      if (reset) {
        setPlaces(response.places || []);
      } else {
        setPlaces(prev => [...prev, ...(response.places || [])]);
      }

      setHasMore(response.hasMore || false);
      setPage(pageNum);
    } catch (err) {
      setError(err.message);
      console.error('Error loading places:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadMore = () => {
    if (!loading && hasMore) {
      loadPlaces(page + 1, false);
    }
  };

  return {
    places,
    loading,
    error,
    loadMore,
    hasMore,
    refresh: () => loadPlaces(1, true)
  };
}