// src/hooks/useVibeRating.js
import { useState, useEffect } from 'react';
import { vibeRatingService } from '../services/vibeRatingService';

export function useVibeRating(placeId) {
  const [userRating, setUserRating] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load user's existing rating
  useEffect(() => {
    if (placeId) {
      loadUserRating();
    }
  }, [placeId]);

  const loadUserRating = async () => {
    try {
      setLoading(true);
      const rating = await vibeRatingService.getUserVibeRating(placeId);
      setUserRating(rating);
    } catch (err) {
      console.error('Error loading user rating:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const submitVibeRating = async (ratings, comment = '') => {
    try {
      setIsSubmitting(true);
      setError(null);

      const ratingData = {
        ratings,
        comment
      };

      // If user already has a rating, update it. Otherwise create new.
      let result;
      if (userRating) {
        result = await vibeRatingService.updateVibeRating(placeId, ratingData);
      } else {
        result = await vibeRatingService.addVibeRating(placeId, ratingData);
      }

      setUserRating(result.vibeRating);
      return result;
    } catch (err) {
      console.error('Error submitting vibe rating:', err);
      setError(err.message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteVibeRating = async () => {
    try {
      setIsSubmitting(true);
      await vibeRatingService.deleteVibeRating(placeId);
      setUserRating(null);
    } catch (err) {
      console.error('Error deleting vibe rating:', err);
      setError(err.message);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    userRating,
    loading,
    error,
    isSubmitting,
    submitVibeRating,
    deleteVibeRating,
    refresh: loadUserRating
  };
}