// components/ActivityManagement.jsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Plus, Trash2, GripVertical, Clock, MapPin, Search, X, DollarSign } from "lucide-react";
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
import { Link } from "react-router";

export default function ActivityManagement({ activities, dayId, itineraryId, onUpdate }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newActivity, setNewActivity] = useState({
    title: "",
    description: "",
    startTime: "",
    endTime: "",
    category: "sightseeing",
    status: "planned",
    estimatedCost: 0,
    notes: "",
    place: null,
    customPlace: null
  });

  const [placeSearchOpen, setPlaceSearchOpen] = useState(false);
  const [placeSearchQuery, setPlaceSearchQuery] = useState("");
  const { searchResults, loading, searchPlaces, clearResults } = usePlaceSearch();

  const addActivity = async () => {
    if (!newActivity.title.trim()) {
      toast.error("Please enter an activity title");
      return;
    }

    try {
      const activityData = {
        title: newActivity.title,
        description: newActivity.description,
        startTime: newActivity.startTime,
        endTime: newActivity.endTime,
        category: newActivity.category,
        status: newActivity.status,
        estimatedCost: newActivity.estimatedCost,
        notes: newActivity.notes,
        ...(newActivity.place && { place: newActivity.place._id }),
        ...(newActivity.customPlace && { customPlace: newActivity.customPlace })
      };

      const response = await api.post(
        `/itineraries/${itineraryId}/days/${dayId}/activities`,
        activityData
      );
      
      onUpdate();
      resetForm();
      toast.success("Activity added successfully");
    } catch (error) {
      console.error('Error adding activity:', error);
      toast.error("Failed to add activity");
    }
  };

  const resetForm = () => {
    setNewActivity({
      title: "",
      description: "",
      startTime: "",
      endTime: "",
      category: "sightseeing",
      status: "planned",
      estimatedCost: 0,
      notes: "",
      place: null,
      customPlace: null
    });
    setIsAdding(false);
    clearResults();
    setPlaceSearchQuery("");
  };

  const handlePlaceSelect = (place) => {
    setNewActivity(prev => ({
      ...prev,
      place: place,
      customPlace: null,
      title: place.name
    }));
    setPlaceSearchOpen(false);
    setPlaceSearchQuery("");
    clearResults();
  };

  const handleCustomPlace = () => {
    if (placeSearchQuery.trim()) {
      setNewActivity(prev => ({
        ...prev,
        customPlace: {
          name: placeSearchQuery,
          type: "other"
        },
        place: null,
        title: placeSearchQuery
      }));
      setPlaceSearchOpen(false);
      setPlaceSearchQuery("");
    }
  };

  const clearSelectedPlace = () => {
    setNewActivity(prev => ({
      ...prev,
      place: null,
      customPlace: null,
      title: ""
    }));
    setPlaceSearchQuery("");
    clearResults();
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
      default: MapPin
    };
    return icons[type] || icons.default;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      planned: { label: 'Planned', color: 'bg-yellow-100 text-yellow-800' },
      booked: { label: 'Booked', color: 'bg-blue-100 text-blue-800' },
      confirmed: { label: 'Confirmed', color: 'bg-green-100 text-green-800' },
      completed: { label: 'Completed', color: 'bg-gray-100 text-gray-800' },
      cancelled: { label: 'Cancelled', color: 'bg-red-100 text-red-800' }
    };
    return statusConfig[status] || { label: status, color: 'bg-gray-100 text-gray-800' };
  };

  const getCategoryBadge = (category) => {
    const categoryConfig = {
      accommodation: { label: 'Accommodation', color: 'bg-purple-100 text-purple-800' },
      dining: { label: 'Dining', color: 'bg-orange-100 text-orange-800' },
      sightseeing: { label: 'Sightseeing', color: 'bg-blue-100 text-blue-800' },
      activity: { label: 'Activity', color: 'bg-green-100 text-green-800' },
      shopping: { label: 'Shopping', color: 'bg-pink-100 text-pink-800' },
      transport: { label: 'Transport', color: 'bg-gray-100 text-gray-800' },
      other: { label: 'Other', color: 'bg-gray-100 text-gray-800' }
    };
    return categoryConfig[category] || { label: category, color: 'bg-gray-100 text-gray-800' };
  };

  return (
    <div className="mt-4">
      <div className="flex justify-between items-center mb-3">
        <h5 className="text-sm font-medium">Activities</h5>
        <Button size="sm" onClick={() => setIsAdding(true)}>
          <Plus className="h-3 w-3 mr-1" /> Add Activity
        </Button>
      </div>

      {isAdding && (
        <Card className="mb-4 border-2 border-dashed">
          <CardContent className="pt-4 space-y-4">
            {/* Place Search */}
            <div className="space-y-2">
              <Label>Search Place (Optional)</Label>
              <Popover open={placeSearchOpen} onOpenChange={setPlaceSearchOpen}>
                <PopoverTrigger asChild>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Search places from database..."
                        value={placeSearchQuery}
                        onChange={(e) => {
                          setPlaceSearchQuery(e.target.value);
                          if (e.target.value.length >= 2) searchPlaces(e.target.value);
                        }}
                        className="pl-10"
                      />
                    </div>
                    <Button type="button" onClick={handleCustomPlace} disabled={!placeSearchQuery.trim()}>
                      Use Custom
                    </Button>
                  </div>
                </PopoverTrigger>
                <PopoverContent className="w-[400px] p-0" align="start">
                  <Command>
                    <CommandInput placeholder="Search places..." />
                    <CommandList>
                      <CommandEmpty>
                        {loading ? "Searching..." : "No places found. Use custom name."}
                      </CommandEmpty>
                      <CommandGroup>
                        {searchResults.map((place) => {
                          const IconComponent = getPlaceTypeIcon(place.type);
                          return (
                            <CommandItem key={place._id} onSelect={() => handlePlaceSelect(place)}>
                              <IconComponent className="mr-2 h-4 w-4" />
                              <div className="flex flex-col">
                                <span className="font-medium">{place.name}</span>
                                <span className="text-xs text-muted-foreground">
                                  {place.type} • {place.address?.formatted || 'No address'}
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

            {/* Activity Title */}
            <div className="space-y-2">
              <Label>Activity Title *</Label>
              <Input
                placeholder="Enter activity title"
                value={newActivity.title}
                onChange={(e) => setNewActivity(prev => ({ ...prev, title: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select
                  value={newActivity.category}
                  onValueChange={(value) => setNewActivity(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sightseeing">Sightseeing</SelectItem>
                    <SelectItem value="dining">Dining</SelectItem>
                    <SelectItem value="accommodation">Accommodation</SelectItem>
                    <SelectItem value="activity">Activity</SelectItem>
                    <SelectItem value="shopping">Shopping</SelectItem>
                    <SelectItem value="transport">Transport</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select
                  value={newActivity.status}
                  onValueChange={(value) => setNewActivity(prev => ({ ...prev, status: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="planned">Planned</SelectItem>
                    <SelectItem value="booked">Booked</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Time</Label>
                <Input
                  type="time"
                  value={newActivity.startTime}
                  onChange={(e) => setNewActivity(prev => ({ ...prev, startTime: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label>End Time</Label>
                <Input
                  type="time"
                  value={newActivity.endTime}
                  onChange={(e) => setNewActivity(prev => ({ ...prev, endTime: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Estimated Cost ($)</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  type="number"
                  placeholder="0.00"
                  value={newActivity.estimatedCost}
                  onChange={(e) => setNewActivity(prev => ({ ...prev, estimatedCost: parseFloat(e.target.value) || 0 }))}
                  className="pl-9"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Activity description..."
                value={newActivity.description}
                onChange={(e) => setNewActivity(prev => ({ ...prev, description: e.target.value }))}
                rows={2}
              />
            </div>

            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Additional notes, reservations, important details..."
                value={newActivity.notes}
                onChange={(e) => setNewActivity(prev => ({ ...prev, notes: e.target.value }))}
                rows={2}
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button onClick={addActivity}>Add Activity</Button>
              <Button variant="outline" onClick={resetForm}>Cancel</Button>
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
                      className="relative hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div {...provided.dragHandleProps} className="cursor-move p-2 mr-2 hover:bg-muted rounded">
                            <GripVertical className="h-4 w-4 text-muted-foreground" />
                          </div>
                          
                          <div className="flex-1 space-y-2">
                            <div className="flex items-start justify-between">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h6 className="font-medium text-base">
                                    {activity.title}
                                  </h6>
                                  <Badge className={getStatusBadge(activity.status).color}>
                                    {getStatusBadge(activity.status).label}
                                  </Badge>
                                  <Badge variant="outline" className={getCategoryBadge(activity.category).color}>
                                    {getCategoryBadge(activity.category).label}
                                  </Badge>
                                </div>

                                {/* Place Link */}
                                {activity.place && (
                                  <Link 
                                    to={`/places/${activity.place._id}`}
                                    className="flex items-center gap-1 text-sm text-primary hover:underline"
                                  >
                                    <MapPin className="h-3 w-3" />
                                    {activity.place.name}
                                  </Link>
                                )}
                                {activity.customPlace && (
                                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                    <MapPin className="h-3 w-3" />
                                    {activity.customPlace.name}
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            {/* Time */}
                            {(activity.startTime || activity.endTime) && (
                              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {activity.startTime} {activity.endTime && `- ${activity.endTime}`}
                              </div>
                            )}
                            
                            {/* Description */}
                            {activity.description && (
                              <p className="text-sm text-muted-foreground">{activity.description}</p>
                            )}
                            
                            {/* Cost */}
                            {activity.estimatedCost > 0 && (
                              <div className="flex items-center gap-1 text-sm font-medium">
                                <DollarSign className="h-3 w-3" />
                                ${activity.estimatedCost}
                              </div>
                            )}
                            
                            {/* Notes */}
                            {activity.notes && (
                              <div className="bg-muted/50 p-2 rounded text-sm">
                                {activity.notes}
                              </div>
                            )}
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteActivity(activity._id)}
                            className="ml-2 hover:bg-destructive/10 hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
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