// src/services/saveService.js
import axiosInstance from '../utils/axiosInstance';

export const saveService = {
  // Collections
  createCollection: (data) => axiosInstance.post('/saves/collections', data),
  getUserCollections: (includeSaves = false) => 
    axiosInstance.get(`/saves/collections?includeSaves=${includeSaves}`),
  getCollection: (collectionId) => axiosInstance.get(`/saves/collections/${collectionId}`),
  updateCollection: (collectionId, data) => 
    axiosInstance.put(`/saves/collections/${collectionId}`, data),
  deleteCollection: (collectionId) => 
    axiosInstance.delete(`/saves/collections/${collectionId}`),

  // Saves
  saveEntity: (data) => axiosInstance.post('/saves/save', data),
  unsaveEntity: (saveId) => axiosInstance.delete(`/saves/save/${saveId}`),
  updateSaveNote: (saveId, note) => 
    axiosInstance.patch(`/saves/save/${saveId}/note`, { note }),
  moveSave: (saveId, targetCollectionId) => 
    axiosInstance.patch(`/saves/save/${saveId}/move`, { targetCollectionId }),

  // Queries
  checkSavedStatus: (entityType, entityId) => 
    axiosInstance.get(`/saves/check-save/${entityType}/${entityId}`),
  getAllSaves: (params = {}) => axiosInstance.get('/saves/saves', { params }),
};