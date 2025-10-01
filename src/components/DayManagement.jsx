// components/DayManagement.jsx
import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, Plus, Trash2, GripVertical, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";
import api from "./utils/axiosInstance";
import { Toaster, toast } from "sonner";
import ActivityManagement from "./ActivityManagement";

export default function DayManagement({ days, itineraryId, onUpdate }) {
  const [isAdding, setIsAdding] = useState(false);
  const [newDay, setNewDay] = useState({
    date: new Date(),
    title: "",
    notes: ""
  });

  const addDay = async () => {
    try {
      const response = await api.post(`/itineraries/${itineraryId}/days`, newDay);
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
    if (!confirm("Are you sure you want to delete this day?")) return;

    try {
      await api.delete(`/itineraries/${itineraryId}/days/${dayId}`);
      onUpdate();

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
    console.log("=== FRONTEND DEBUG ===");
    console.log("Itinerary ID:", itineraryId);
    console.log("Day IDs to reorder:", reorderedDays.map(day => day._id));
    console.log("Days data:", days);
    console.log("=== END DEBUG ===");
    // Update order on server
    try {
      await api.put(`/itineraries/${itineraryId}/days/reorder`, {
        dayIds: reorderedDays.map(day => day._id)
      });
      onUpdate();
    } catch (error) {
      console.error('Error reordering days:', error);
      console.error('Error details:', error.response?.data);
      toast.error("Failed to reorder days");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Days</h3>
        <Button onClick={() => setIsAdding(!isAdding)}>
          <Plus className="h-4 w-4 mr-2" /> Add Day
        </Button>
      </div>

      {isAdding && (
        <Card>
          <CardContent className="pt-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date</Label>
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
                  placeholder="e.g., Exploring Rome"
                  value={newDay.title}
                  onChange={(e) => setNewDay({ ...newDay, title: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Notes</Label>
              <Textarea
                placeholder="Notes for this day..."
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

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="days">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
              {days.map((day, index) => (
                <Draggable key={day._id} draggableId={day._id} index={index}>
                  {(provided) => (
                    <Card
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      className="relative"
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div {...provided.dragHandleProps} className="cursor-move p-2">
                            <GripVertical className="h-5 w-5 text-muted-foreground" />
                          </div>

                          <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold">
                                Day {index + 1}: {day.title || format(new Date(day.date), 'MMMM do')}
                              </h4>
                              <span className="text-sm text-muted-foreground">
                                {format(new Date(day.date), 'MMM dd, yyyy')}
                              </span>
                            </div>

                            {day.notes && (
                              <p className="text-sm text-muted-foreground">{day.notes}</p>
                            )}

                            <ActivityManagement
                              activities={day.activities || []}
                              dayId={day._id}
                              itineraryId={itineraryId}
                              onUpdate={onUpdate}
                            />
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => deleteDay(day._id)}
                            className="ml-2"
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