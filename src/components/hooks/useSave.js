// src/hooks/useSave.js
import { useState, useCallback } from 'react';
import { saveService } from '../services/saveService';
import { toast } from 'sonner';

export function useSave() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Save/Unsave functionality
  const saveEntity = useCallback(async (saveData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await saveService.saveEntity(saveData);
      toast.success('Saved to collection!');
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to save item';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const unsaveEntity = useCallback(async (saveId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await saveService.unsaveEntity(saveId);
      toast.success('Removed from collection');
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to remove item';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Collection management
  const createCollection = useCallback(async (collectionData) => {
    try {
      setLoading(true);
      setError(null);
      const response = await saveService.createCollection(collectionData);
      toast.success('Collection created!');
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to create collection';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteCollection = useCallback(async (collectionId) => {
    try {
      setLoading(true);
      setError(null);
      const response = await saveService.deleteCollection(collectionId);
      toast.success('Collection deleted');
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to delete collection';
      setError(message);
      toast.error(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    loading,
    error,
    saveEntity,
    unsaveEntity,
    createCollection,
    deleteCollection,
  };
}