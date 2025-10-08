// src/hooks/useSavedItems.js
import { useState, useEffect, useCallback } from 'react';
import { saveService } from '../services/saveService';
import { toast } from 'sonner';

export function useSavedItems() {
  const [savedItems, setSavedItems] = useState([]);
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('all');
  const [activeCollection, setActiveCollection] = useState(null);

  // Fetch all saved items
  const fetchSavedItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [savesResponse, collectionsResponse] = await Promise.all([
        saveService.getAllSaves(),
        saveService.getUserCollections()
      ]);

      setSavedItems(savesResponse.data.data?.saves || []);
      setCollections(collectionsResponse.data.data || []);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch saved items';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Fetch saved items error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch items for a specific collection
  const fetchCollectionItems = useCallback(async (collectionId) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await saveService.getCollection(collectionId);
      setSavedItems(response.data.data?.saves || []);
      setActiveCollection(collectionId);
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to fetch collection items';
      setError(errorMessage);
      toast.error(errorMessage);
      console.error('Fetch collection items error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Remove item from saved
  const removeSavedItem = useCallback(async (saveId) => {
    try {
      await saveService.unsaveEntity(saveId);
      setSavedItems(prev => prev.filter(item => item._id !== saveId));
      
      // Update collections count
      setCollections(prev => prev.map(collection => ({
        ...collection,
        savesCount: collection._id === activeCollection ? collection.savesCount - 1 : collection.savesCount
      })));
      
      toast.success('Item removed');
    } catch (err) {
      toast.error('Failed to remove item');
      console.error('Remove saved item error:', err);
    }
  }, [activeCollection]);

  // Refresh data
  const refresh = useCallback(() => {
    if (activeCollection) {
      fetchCollectionItems(activeCollection);
    } else {
      fetchSavedItems();
    }
  }, [activeCollection, fetchCollectionItems, fetchSavedItems]);

  // Filter by type
  const filterByType = useCallback((type) => {
    setActiveTab(type);
    if (type === 'all') {
      if (activeCollection) {
        fetchCollectionItems(activeCollection);
      } else {
        fetchSavedItems();
      }
    } else {
      // Client-side filtering
      const filterItems = (items) => items.filter(item => item.entityType === type);
      if (activeCollection) {
        fetchCollectionItems(activeCollection).then(() => {
          setSavedItems(prev => filterItems(prev));
        });
      } else {
        fetchSavedItems().then(() => {
          setSavedItems(prev => filterItems(prev));
        });
      }
    }
  }, [activeCollection, fetchCollectionItems, fetchSavedItems]);

  // Initial load
  useEffect(() => {
    fetchSavedItems();
  }, [fetchSavedItems]);

  return {
    savedItems,
    collections,
    loading,
    error,
    activeTab,
    activeCollection,
    setActiveTab,
    setActiveCollection,
    fetchSavedItems,
    fetchCollectionItems,
    filterByType,
    removeSavedItem,
    refresh,
  };
}