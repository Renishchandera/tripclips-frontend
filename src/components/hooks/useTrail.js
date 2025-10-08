// src/hooks/useTrail.js
import { useState, useEffect } from 'react';
import { trailService } from '../services/trailService';
import { useUser } from './useUser';

export function useTrail(username = null) {
    const [trailData, setTrailData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user: currentUser } = useUser();

    useEffect(() => {
        async function fetchTrail() {
            try {
                setLoading(true);
                setError(null);

                if (!username) {
                    setError("Username is required");
                    setLoading(false);
                    return;
                }

                const data = await trailService.getTrailByUsername(username);
                setTrailData(data);
                console.log("Fetching trail data:", data);
            } catch (err) {
                console.error('Error fetching trail data:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        if (username) {
            fetchTrail();
        }
    }, [username]);

    // Check if this is the current user's trail
    const isCurrentUser = currentUser && trailData && currentUser.username === trailData.username;

    const subscribe = async () => {
        if (!trailData || isCurrentUser) return;

        try {
            await trailService.subscribeToTrail(trailData._id);
            // Update local state
            setTrailData(prev => ({
                ...prev,
                isSubscribed: true,
                subscribersCount: prev.subscribersCount + 1
            }));
        } catch (err) {
            console.error('Error subscribing:', err);
            throw err;
        }
    };

    const unsubscribe = async () => {
        if (!trailData || isCurrentUser) return;

        try {
            await trailService.unsubscribeFromTrail(trailData._id);
            // Update local state
            setTrailData(prev => ({
                ...prev,
                isSubscribed: false,
                subscribersCount: prev.subscribersCount - 1
            }));
        } catch (err) {
            console.error('Error unsubscribing:', err);
            throw err;
        }
    };

    return {
        trailData,
        loading,
        error,
        isCurrentUser,
        subscribe,
        unsubscribe
    };
}