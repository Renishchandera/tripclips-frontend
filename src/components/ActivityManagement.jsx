// components/ActivityManagement.jsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, Trash2, GripVertical, Clock, MapPin, Search, X } from "lucide-react";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Badge } from "./ui/badge";
import { usePlaceSearch } from "./hooks/usePlaceSearch";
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
    status: "planned",
    place: null
  });

  const [placeSearchOpen, setPlaceSearchOpen] = useState(false);
  const [placeSearchQuery, setPlaceSearchQuery] = useState("");
  const { searchResults, loading, searchPlaces, clearResults } = usePlaceSearch();

  const addActivity = async () => {
    if (!newActivity.customPlaceName.trim()) {
      toast.error("Please enter a place name");
      return;
    }

    try {
      const activityData = {
        customPlaceName: newActivity.customPlaceName,
        startTime: newActivity.startTime,
        endTime: newActivity.endTime,
        notes: newActivity.notes,
        estimatedCost: newActivity.estimatedCost,
        status: newActivity.status,
        ...(newActivity.place && { place: newActivity.place._id })
      };

      // Only include transportation if mode is provided
      if (newActivity.transportation.mode.trim()) {
        activityData.transportation = newActivity.transportation;
      }

      const response = await api.post(
        `/itineraries/${itineraryId}/days/${dayId}/activities`,
        activityData
      );
      onUpdate();
      setNewActivity({
        customPlaceName: "",
        startTime: "",
        endTime: "",
        notes: "",
        transportation: { mode: "", duration: "" },
        estimatedCost: 0,
        status: "planned",
        place: null
      });
      setIsAdding(false);
      clearResults();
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

  const handlePlaceSelect = (place) => {
    setNewActivity(prev => ({
      ...prev,
      place: place,
      customPlaceName: place.name
    }));
    setPlaceSearchOpen(false);
    setPlaceSearchQuery("");
    clearResults();
  };

  const handlePlaceSearch = (query) => {
    setPlaceSearchQuery(query);
    if (query.length >= 2) {
      searchPlaces(query);
    } else {
      clearResults();
    }
  };

  const clearSelectedPlace = () => {
    setNewActivity(prev => ({
      ...prev,
      place: null,
      customPlaceName: ""
    }));
    setPlaceSearchQuery("");
    clearResults();
  };

  const getPlaceTypeIcon = (type) => {
    const icons = {
      attraction: MapPin,
      landmark: MapPin,
      museum: MapPin,
      park: MapPin,
      beach: MapPin,
      restaurant: MapPin,
      cafe: MapPin,
      hotel: MapPin,
      shopping: MapPin,
      hiking_trail: MapPin,
      historical: MapPin,
      natural: MapPin
    };
    return icons[type] || MapPin;
  };

  // Safe access to transportation object
  const getTransportationMode = (activity) => {
    return activity.transportation?.mode || "";
  };

  const getTransportationDuration = (activity) => {
    return activity.transportation?.duration || "";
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
            {/* Place Search */}
            <div className="space-y-2">
              <Label>Search and Select Place (Optional)</Label>
              <Popover open={placeSearchOpen} onOpenChange={setPlaceSearchOpen}>
                <PopoverTrigger asChild>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Search for places from database..."
                        value={placeSearchQuery}
                        onChange={(e) => handlePlaceSearch(e.target.value)}
                        className="pl-10"
                        onFocus={() => setPlaceSearchOpen(true)}
                      />
                    </div>
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-[400px] p-0" align="start">
                  <Command>
                    <CommandInput 
                      placeholder="Search places..." 
                      value={placeSearchQuery}
                      onValueChange={handlePlaceSearch}
                    />
                    <CommandList>
                      <CommandEmpty>
                        {loading ? "Searching..." : "No places found. You can type a custom name below."}
                      </CommandEmpty>
                      <CommandGroup>
                        {searchResults.map((place) => {
                          const IconComponent = getPlaceTypeIcon(place.type);
                          return (
                            <CommandItem
                              key={place._id}
                              value={place.name}
                              onSelect={() => handlePlaceSelect(place)}
                              className="cursor-pointer"
                            >
                              <IconComponent className="mr-2 h-4 w-4" />
                              <div className="flex flex-col">
                                <span>{place.name}</span>
                                <span className="text-xs text-muted-foreground">
                                  {place.type} • {place.address?.formatted || place.location || 'No address'}
                                </span>
                              </div>
                            </CommandItem>
                          );
                        })}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>

              {newActivity.place && (
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="secondary" className="flex items-center gap-2 py-1.5">
                    <MapPin className="h-3 w-3" />
                    <span>{newActivity.place.name}</span>
                    <button
                      type="button"
                      onClick={clearSelectedPlace}
                      className="ml-1 rounded-full hover:bg-muted p-0.5"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                  <span className="text-xs text-muted-foreground">Place selected from database</span>
                </div>
              )}
            </div>

            {/* Custom Place Name */}
            <div className="space-y-2">
              <Label>Place Name *</Label>
              <Input
                placeholder="e.g., Colosseum, Museum of Art, Central Park"
                value={newActivity.customPlaceName}
                onChange={(e) => setNewActivity({
                  ...newActivity,
                  customPlaceName: e.target.value,
                  // Clear place if user starts typing manually
                  place: e.target.value !== newActivity.place?.name ? null : newActivity.place
                })}
              />
              <p className="text-xs text-muted-foreground">
                {newActivity.place 
                  ? "You can modify the name if needed" 
                  : "Enter a custom name or search above to select from database"
                }
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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
                    <SelectItem value="planned">Planned</SelectItem>
                    <SelectItem value="booked">Booked</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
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
                  min="0"
                  step="0.01"
                />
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
                placeholder="Activity notes, reservations, important details..."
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
                <Label>Transportation Mode (Optional)</Label>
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
                <Label>Transportation Duration (Optional)</Label>
                <Input
                  placeholder="e.g., 15 mins, 2 hours"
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

            <div className="flex gap-2 pt-2">
              <Button size="sm" onClick={addActivity}>Add Activity</Button>
              <Button size="sm" variant="outline" onClick={() => {
                setIsAdding(false);
                clearResults();
                setPlaceSearchQuery("");
              }}>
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
                                {activity.customPlaceName || activity.place?.name || `Activity ${index + 1}`}
                              </h6>
                              {activity.place && (
                                <Badge variant="outline" className="text-xs">
                                  From DB
                                </Badge>
                              )}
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
                            
                            {getTransportationMode(activity) && (
                              <div className="text-xs text-muted-foreground">
                                Transportation: {getTransportationMode(activity)}
                                {getTransportationDuration(activity) && ` (${getTransportationDuration(activity)})`}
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