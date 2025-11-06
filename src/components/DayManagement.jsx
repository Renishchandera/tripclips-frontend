// components/DayManagement.jsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, Plus, Trash2, GripVertical, MapPin } from "lucide-react";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import api from "./utils/axiosInstance";
import { toast } from "sonner";
import ActivityManagement from "./ActivityManagement";
import { Link } from "react-router";

export default function DayManagement({ days, itineraryId, onUpdate }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newDay, setNewDay] = useState({
    date: new Date(),
    title: "",
    notes: ""
  });

  const addDay = async () => {
    try {
      await api.post(`/itineraries/${itineraryId}/days`, newDay);
      onUpdate();
      setNewDay({ date: new Date(), title: "", notes: "" });
      setIsAdding(false);
      toast.success("Day added successfully");
    } catch (error) {
      console.error('Error adding day:', error);
      toast.error("Failed to add day");
    }
  };

  const updateDay = async (dayId, updates) => {
    try {
      await api.put(`/itineraries/${itineraryId}/days/${dayId}`, updates);
      onUpdate();
      toast.success("Day updated successfully");
    } catch (error) {
      console.error('Error updating day:', error);
      toast.error("Failed to update day");
    }
  };

  const deleteDay = async (dayId) => {
    if (!confirm("Are you sure you want to delete this day and all its activities?")) return;

    try {
      await api.delete(`/itineraries/${itineraryId}/days/${dayId}`);
      onUpdate();
      toast.success("Day deleted successfully");
    } catch (error) {
      console.error('Error deleting day:', error);
      toast.error("Failed to delete day");
    }
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const reorderedDays = Array.from(days);
    const [movedDay] = reorderedDays.splice(result.source.index, 1);
    reorderedDays.splice(result.destination.index, 0, movedDay);

    try {
      await api.put(`/itineraries/${itineraryId}/days/reorder`, {
        dayIds: reorderedDays.map(day => day._id)
      });
      onUpdate();
      toast.success("Days reordered successfully");
    } catch (error) {
      console.error('Error reordering days:', error);
      toast.error("Failed to reorder days");
    }
  };

  const getDayLocation = (day) => {
    if (day.location?.place) {
      return (
        <Link 
          to={`/places/${day.location.place._id}`}
          className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <MapPin className="h-3 w-3" />
          {day.location.place.name}
        </Link>
      );
    } else if (day.location?.customLocation) {
      return (
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3 w-3" />
          {day.location.customLocation}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Trip Itinerary</h3>
          <p className="text-sm text-muted-foreground">
            Organize your trip by days and activities
          </p>
        </div>
        <Button onClick={() => setIsAdding(!isAdding)}>
          <Plus className="h-4 w-4 mr-2" /> Add Day
        </Button>
      </div>

      {isAdding && (
        <Card className="border-2 border-dashed">
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !newDay.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {newDay.date ? format(newDay.date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={newDay.date}
                      onSelect={(date) => setNewDay({ ...newDay, date })}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-2">
                <Label>Title (Optional)</Label>
                <Input
                  placeholder="e.g., Exploring Rome, Beach Day"
                  value={newDay.title}
                  onChange={(e) => setNewDay({ ...newDay, title: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Notes for this day (weather, transportation, important reminders...)"
                value={newDay.notes}
                onChange={(e) => setNewDay({ ...newDay, notes: e.target.value })}
                rows={3}
              />
            </div>
            <div className="flex gap-2">
              <Button onClick={addDay}>Add Day</Button>
              <Button variant="outline" onClick={() => setIsAdding(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {days.length === 0 && !isAdding ? (
        <Card>
          <CardContent className="py-12 text-center">
            <CalendarIcon className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h4 className="font-semibold mb-2">No days planned yet</h4>
            <p className="text-muted-foreground mb-4">
              Start by adding days to your itinerary to organize your trip activities.
            </p>
            <Button onClick={() => setIsAdding(true)}>
              <Plus className="h-4 w-4 mr-2" /> Add First Day
            </Button>
          </CardContent>
        </Card>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="days">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-4">
                {days.map((day, index) => (
                  <Draggable key={day._id} draggableId={day._id} index={index}>
                    {(provided) => (
                      <Card
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className="relative hover:shadow-md transition-shadow"
                      >
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div {...provided.dragHandleProps} className="cursor-move p-2 mt-1 hover:bg-muted rounded">
                              <GripVertical className="h-5 w-5 text-muted-foreground" />
                            </div>

                            <div className="flex-1 space-y-4">
                              <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                  <h4 className="font-semibold text-lg">
                                    Day {index + 1}: {day.title || format(new Date(day.date), 'MMMM do')}
                                  </h4>
                                  <p className="text-sm text-muted-foreground">
                                    {format(new Date(day.date), 'EEEE, MMMM do, yyyy')}
                                  </p>
                                  {getDayLocation(day)}
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => deleteDay(day._id)}
                                  className="shrink-0 hover:bg-destructive/10 hover:text-destructive"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>

                              {day.notes && (
                                <div className="bg-muted/50 p-3 rounded-lg border">
                                  <p className="text-sm">{day.notes}</p>
                                </div>
                              )}

                              {/* Day Summary */}
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span>{day.activities?.length || 0} activities</span>
                                {day.estimatedBudget > 0 && (
                                  <span>${day.estimatedBudget} estimated</span>
                                )}
                              </div>

                              <ActivityManagement
                                activities={day.activities || []}
                                dayId={day._id}
                                itineraryId={itineraryId}
                                onUpdate={onUpdate}
                              />
                            </div>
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
      )}
    </div>
  );
}