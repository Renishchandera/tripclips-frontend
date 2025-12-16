import { useState, useEffect, useRef, useCallback } from 'react';
import { placeService } from '../services/placeService';

export function usePlaceSearch() {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);
  const debounceRef = useRef();

  // Load search history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('placeSearchHistory');
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch (err) {
        console.error('Error loading search history:', err);
      }
    }
  }, []);

  // Save to search history
  const saveToHistory = useCallback((query, result) => {
    const newHistory = [
      { query, result: result.name, id: result._id, timestamp: new Date().toISOString() },
      ...searchHistory.slice(0, 9) // Keep only last 10 searches
    ];
    setSearchHistory(newHistory);
    localStorage.setItem('placeSearchHistory', JSON.stringify(newHistory));
  }, [searchHistory]);

  const searchPlaces = async (query) => {
    if (!query || query.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await placeService.searchPlacesAutocomplete(query);
      const places = response.places || [];
      
      // Add recent searches from history if available
      const historyMatches = searchHistory
        .filter(item => 
          item.query.toLowerCase().includes(query.toLowerCase()) ||
          item.result.toLowerCase().includes(query.toLowerCase())
        )
        .map(item => ({
          _id: item.id,
          name: item.result,
          isFromHistory: true,
          type: 'history'
        }));

      setSearchResults([...places, ...historyMatches]);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Search failed');
      console.error('Error searching places:', err);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search function
  const debouncedSearch = useCallback((query) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      searchPlaces(query);
    }, 300);
  }, []);

  // Clear results
  const clearResults = () => {
    setSearchResults([]);
    setError(null);
  };

  // Clear search history
  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('placeSearchHistory');
  };

  return {
    searchResults,
    loading,
    error,
    searchHistory,
    searchPlaces: debouncedSearch,
    saveToHistory,
    clearResults,
    clearHistory
  };
}