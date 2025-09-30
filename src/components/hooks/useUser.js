// src/hooks/useUser.js
import { useState, useEffect } from 'react';
import { userService } from '../services/userService';

export function useUser() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchUser() {
            try {
                setLoading(true);
                setError(null);
                const userData = await userService.getCurrentUserInfo();
                setUser(userData);
            } catch (err) {
                console.error('Error fetching user data:', err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchUser();
    }, []);

    const updateUser = async (updatedData) => {
        try {
            const updatedUser = await userService.updateCurrentUserInfo(updatedData);
            setUser(updatedUser);
            return updatedUser;
        } catch (err) {
            console.error('Error updating user data:', err);
            throw err;
        }
    };

    return { user, loading, error, updateUser };
}