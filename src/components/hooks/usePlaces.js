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
  }, [filters.category, filters.search]);

  const loadPlaces = async (pageNum = 1, reset = false) => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page: pageNum,
        limit: 12,
        sortBy: 'popularityScore', // Default sort
        sortOrder: 'desc'
      };

      // Add search query if provided
      if (filters.search) {
        params.search = filters.search;
      }

      // Add category-specific filters - send to backend
      if (filters.category && filters.category !== 'all') {
        switch (filters.category) {
          case 'popular':
            params.sortBy = 'popularityScore';
            break;
          case 'topRated':
            params.sortBy = 'averageRating';
            break;
          case 'nature':
            params.type = 'natural';
            break;
          case 'cultural':
            params.type = 'cultural';
            break;
          case 'food':
            params.type = 'restaurant';
            break;
          case 'adventure':
            params.type = 'adventure';
            break;
          case 'attraction':
            params.type = 'attraction';
            break;
          case 'beach':
            params.type = 'beach';
            break;
          case 'mountain':
            params.type = 'hiking_trail';
            break;
          default:
            params.type = filters.category;
            break;
        }
      }

      const response = await placeService.getPlaces(params);

      if (reset) {
        setPlaces(response.places || []);
      } else {
        setPlaces(prev => [...prev, ...(response.places || [])]);
      }

      setHasMore(response.hasNext || response.hasMore || false);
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