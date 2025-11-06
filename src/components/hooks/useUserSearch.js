import { useState, useEffect, useRef } from 'react';
import { userService } from '../services/userService';

export function useUserSearch() {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const debounceRef = useRef();

  const searchUsers = async (query) => {
    if (!query || query.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await userService.searchUsersAutoComplete(query);
      setSearchResults(response.users || []);
    } catch (err) {
      setError(err.message);
      console.error('Error searching users:', err);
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
      searchUsers(query);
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
    searchUsers: debouncedSearch,
    clearResults
  };
}