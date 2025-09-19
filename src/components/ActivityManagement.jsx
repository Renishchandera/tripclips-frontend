// components/ActivityManagement.jsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, Trash2, GripVertical, Clock, MapPin } from "lucide-react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import api from "./utils/axiosInstance";
import { toast } from "sonner";

export default function ActivityManagement({ activities, dayId, itineraryId, onUpdate }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newActivity, setNewActivity] = useState({
    customPlaceName: "",
    startTime: "",
    endTime: "",
    notes: "",
    transportation: { mode: "", duration: "" },
    estimatedCost: 0,
    status: "planned"
  });

  const addActivity = async () => {
    try {
      const response = await api.post(
        `/itineraries/${itineraryId}/days/${dayId}/activities`,
        newActivity
      );
      onUpdate();
      setNewActivity({
        customPlaceName: "",
        startTime: "",
        endTime: "",
        notes: "",
        transportation: { mode: "", duration: "" },
        estimatedCost: 0,
        status: "planned"
      });
      setIsAdding(false);
      toast.success("Activity added successfully");
    } catch (error) {
      console.error('Error adding activity:', error);
      toast.error("Failed to add activity");
    }
  };

  const updateActivity = async (activityId, updates) => {
    try {
      await api.put(
        `/itineraries/${itineraryId}/days/${dayId}/activities/${activityId}`,
        updates
      );
      onUpdate();
    } catch (error) {
      console.error('Error updating activity:', error);
      toast.error("Failed to update activity");
    }
  };

  const deleteActivity = async (activityId) => {
    if (!confirm("Are you sure you want to delete this activity?")) return;
    
    try {
      await api.delete(
        `/itineraries/${itineraryId}/days/${dayId}/activities/${activityId}`
      );
      onUpdate();
      toast.success("Activity deleted successfully");
    } catch (error) {
      console.error('Error deleting activity:', error);
      toast.error("Failed to delete activity");
    }
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const reorderedActivities = Array.from(activities);
    const [movedActivity] = reorderedActivities.splice(result.source.index, 1);
    reorderedActivities.splice(result.destination.index, 0, movedActivity);

    // Update order on server
    try {
      await api.put(
        `/itineraries/${itineraryId}/days/${dayId}/activities/reorder`,
        {
          activityIds: reorderedActivities.map(activity => activity._id)
        }
      );
      onUpdate();
    } catch (error) {
      console.error('Error reordering activities:', error);
      toast.error("Failed to reorder activities");
    }
  };

  return (
    <div className="mt-4">
      <div className="flex justify-between items-center mb-3">
        <h5 className="text-sm font-medium text-muted-foreground">Activities</h5>
        <Button size="sm" onClick={() => setIsAdding(!isAdding)}>
          <Plus className="h-3 w-3 mr-1" /> Add Activity
        </Button>
      </div>

      {isAdding && (
        <Card className="mb-4">
          <CardContent className="pt-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Place Name</Label>
                <Input
                  placeholder="e.g., Colosseum"
                  value={newActivity.customPlaceName}
                  onChange={(e) => setNewActivity({
                    ...newActivity,
                    customPlaceName: e.target.value
                  })}
                />
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select
                  value={newActivity.status}
                  onValueChange={(value) => setNewActivity({
                    ...newActivity,
                    status: value
                  })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="idea">Idea</SelectItem>
                    <SelectItem value="planned">Planned</SelectItem>
                    <SelectItem value="booked">Booked</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Start Time</Label>
                <Input
                  type="time"
                  value={newActivity.startTime}
                  onChange={(e) => setNewActivity({
                    ...newActivity,
                    startTime: e.target.value
                  })}
                />
              </div>
              <div className="space-y-2">
                <Label>End Time</Label>
                <Input
                  type="time"
                  value={newActivity.endTime}
                  onChange={(e) => setNewActivity({
                    ...newActivity,
                    endTime: e.target.value
                  })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Activity notes..."
                value={newActivity.notes}
                onChange={(e) => setNewActivity({
                  ...newActivity,
                  notes: e.target.value
                })}
                rows={2}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Transportation Mode</Label>
                <Input
                  placeholder="e.g., Walking, Taxi, Train"
                  value={newActivity.transportation.mode}
                  onChange={(e) => setNewActivity({
                    ...newActivity,
                    transportation: {
                      ...newActivity.transportation,
                      mode: e.target.value
                    }
                  })}
                />
              </div>
              <div className="space-y-2">
                <Label>Transportation Duration</Label>
                <Input
                  placeholder="e.g., 15 mins"
                  value={newActivity.transportation.duration}
                  onChange={(e) => setNewActivity({
                    ...newActivity,
                    transportation: {
                      ...newActivity.transportation,
                      duration: e.target.value
                    }
                  })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Estimated Cost ($)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={newActivity.estimatedCost}
                onChange={(e) => setNewActivity({
                  ...newActivity,
                  estimatedCost: parseFloat(e.target.value) || 0
                })}
              />
            </div>

            <div className="flex gap-2">
              <Button size="sm" onClick={addActivity}>Add Activity</Button>
              <Button size="sm" variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId={`activities-${dayId}`}>
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
              {activities.map((activity, index) => (
                <Draggable key={activity._id} draggableId={activity._id} index={index}>
                  {(provided) => (
                    <Card
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className="relative"
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start justify-between">
                          <div {...provided.dragHandleProps} className="cursor-move p-1 mr-2">
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                          </div>
                          
                          <div className="flex-1 space-y-1">
                            <div className="flex items-center gap-2">
                              <h6 className="font-medium">
                                {activity.customPlaceName || activity.placeId?.name || `Activity ${index + 1}`}
                              </h6>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                activity.status === 'completed' ? 'bg-green-100 text-green-800' :
                                activity.status === 'booked' ? 'bg-blue-100 text-blue-800' :
                                activity.status === 'planned' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>
                                {activity.status}
                              </span>
                            </div>
                            
                            {(activity.startTime || activity.endTime) && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {activity.startTime} {activity.endTime && `- ${activity.endTime}`}
                              </div>
                            )}
                            
                            {activity.transportation.mode && (
                              <div className="text-xs text-muted-foreground">
                                Transportation: {activity.transportation.mode}
                                {activity.transportation.duration && ` (${activity.transportation.duration})`}
                              </div>
                            )}
                            
                            {activity.estimatedCost > 0 && (
                              <div className="text-xs text-muted-foreground">
                                Estimated: ${activity.estimatedCost}
                              </div>
                            )}
                            
                            {activity.notes && (
                              <p className="text-xs text-muted-foreground mt-1">{activity.notes}</p>
                            )}
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteActivity(activity._id)}
                            className="ml-2 h-6 w-6"
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}