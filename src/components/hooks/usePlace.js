// hooks/usePlace.js
import { useState, useEffect } from 'react';
import { placeService } from '../services/placeService';

export function usePlace(placeId) {
  const [place, setPlace] = useState(null);
  const [nearbyPlaces, setNearbyPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPlaceData() {
       
      if (!placeId) return;
  console.log("Checkpoint place hook 1");
      try {
        setLoading(true);
        setError(null);

        const placeData = await placeService.getPlaceById(placeId);
      
        setPlace(placeData);

        // Fetch nearby places if coordinates available
        if (placeData.coordinates) {
          try {
            const nearby = await placeService.getNearbyPlaces(
              placeData.coordinates.longitude,
              placeData.coordinates.latitude,
              5000 // 5km radius
            );
            setNearbyPlaces(nearby.slice(0, 6)); // Limit to 6 nearby places
          } catch (nearbyError) {
            console.error('Error fetching nearby places:', nearbyError);
            // Don't fail the entire request if nearby places fail
          }
        }
      } catch (err) {
        console.error('Error fetching place data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPlaceData();
  }, [placeId]);

  const addReview = async (reviewData) => {
    try {
      const updatedPlace = await placeService.addReview(placeId, reviewData);
      setPlace(updatedPlace);
      return updatedPlace;
    } catch (err) {
      console.error('Error adding review:', err);
      throw err;
    }
  };

  const refreshPlace = async () => {
    try {
      const placeData = await placeService.getPlaceById(placeId);
      setPlace(placeData);
    } catch (err) {
      console.error('Error refreshing place:', err);
      throw err;
    }
  };

  return {
    place,
    nearbyPlaces,
    loading,
    error,
    addReview,
    refreshPlace
  };
}