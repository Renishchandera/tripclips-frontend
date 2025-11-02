import { useState, useEffect, useRef } from 'react';
import { placeService } from '../services/placeService';

export function usePlaceSearch() {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const debounceRef = useRef();

  const searchPlaces = async (query) => {
    if (!query || query.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await placeService.searchPlacesAutocomplete(query);
      setSearchResults(response.places || []);
    } catch (err) {
      setError(err.message);
      console.error('Error searching places:', err);
      setSearchResults([]);
    } finally {
      setLoading(false);
    }
  };

  // Debounced search function
  const debouncedSearch = (query) => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    
    debounceRef.current = setTimeout(() => {
      searchPlaces(query);
    }, 300); // 300ms debounce
  };

  // Clear results
  const clearResults = () => {
    setSearchResults([]);
    setError(null);
  };

  return {
    searchResults,
    loading,
    error,
    searchPlaces: debouncedSearch,
    clearResults
  };
}