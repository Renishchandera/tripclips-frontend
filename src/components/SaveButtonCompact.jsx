// src/components/SaveButtonCompact.jsx
import { useState, useEffect } from 'react';
import { Bookmark, Check, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { saveService } from './services/saveService';
import { useSave } from './hooks/useSave';
import { toast } from 'sonner';

export default function SaveButtonCompact({ 
  entityType, 
  entityId, 
  variant = "ghost", 
  size = "icon",
  className = "" 
}) {
  const [savedStatus, setSavedStatus] = useState([]);
  const [isChecking, setIsChecking] = useState(false);
  const { saveEntity, unsaveEntity, loading: saveLoading } = useSave();

  // Check if entity is already saved
  useEffect(() => {
    const checkSavedStatus = async () => {
      if (!entityId || !entityType) return;
      
      try {
        setIsChecking(true);
        const response = await saveService.checkSavedStatus(entityType, entityId);
        setSavedStatus(response.data.data?.saves || []);
      } catch (error) {
        console.error('Error checking saved status:', error);
      } finally {
        setIsChecking(false);
      }
    };

    checkSavedStatus();
  }, [entityType, entityId]);

  const handleQuickSave = async () => {
    try {
      if (savedStatus.length > 0) {
        // Unsave from first collection
        await unsaveEntity(savedStatus[0]._id);
        setSavedStatus([]);
        toast.success('Removed from collection');
      } else {
        // Quick save to default collection
        const saveData = {
          entityType,
          entityId,
          note: ''
        };
        await saveEntity(saveData);
        
        // Update local state
        const newSave = {
          _id: Date.now().toString(),
          collection: { _id: null },
          ...saveData
        };
        setSavedStatus([newSave]);
        toast.success('Saved!');
      }
    } catch (error) {
      // Error is handled in the useSave hook
    }
  };

  const isSaved = savedStatus.length > 0;

  if (isChecking) {
    return (
      <Button variant={variant} size={size} disabled className={className}>
        <Loader2 className="h-4 w-4 animate-spin" />
      </Button>
    );
  }

  return (
    <Button 
      variant={isSaved ? "default" : variant} 
      size={size}
      onClick={handleQuickSave}
      disabled={saveLoading}
      className={className}
      title={isSaved ? 'Remove from saved' : 'Save to collection'}
    >
      {saveLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : isSaved ? (
        <Check className="h-4 w-4" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
    </Button>
  );
}