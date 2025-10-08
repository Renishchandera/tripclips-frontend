// src/hooks/usePlaceComments.js
import { useState, useEffect, useCallback } from 'react';
import { placeService } from '../services/placeService';

export function usePlaceComments(placeId) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalComments: 0,
    hasNext: false,
    hasPrev: false
  });

  const fetchComments = useCallback(async (page = 1, append = false) => {
    if (!placeId) return;

    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      
      setError(null);

      const data = await placeService.getPlaceComments(placeId, page, 10);

      if (append) {
        setComments(prev => [...prev, ...data.comments]);
      } else {
        setComments(data.comments);
      }

      setPagination(data.pagination);
    } catch (err) {
      setError(err.message || 'Failed to fetch comments');
      console.error('Error fetching comments:', err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [placeId]);

  // Initial load
  useEffect(() => {
    if (placeId) {
      fetchComments(1, false);
    }
  }, [placeId, fetchComments]);

  const refreshComments = useCallback(() => {
    fetchComments(1, false);
  }, [fetchComments]);

  const loadMore = useCallback(() => {
    if (pagination.hasNext && !loadingMore && !loading) {
      fetchComments(pagination.currentPage + 1, true);
    }
  }, [pagination, loadingMore, loading, fetchComments]);

  return {
    comments,
    loading,
    loadingMore,
    error,
    pagination,
    refreshComments,
    loadMore,
    hasMore: pagination.hasNext
  };
}