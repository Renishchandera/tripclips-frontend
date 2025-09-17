// NewItineraryModal.jsx
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import { Textarea } from "./ui/textarea";

export default function NewItineraryModal({ closeModal, onItineraryCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: null,
    endDate: null,
    destinations: [],
    travelGroup: "",
    visibility: "private"
  });
  const [newDestination, setNewDestination] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/itineraries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        const newItinerary = await response.json();
        onItineraryCreated(newItinerary);
      } else {
        console.error('Failed to create itinerary');
      }
    } catch (error) {
      console.error('Error creating itinerary:', error);
    }
  };

  const addDestination = () => {
    if (newDestination.trim()) {
      setFormData(prev => ({
        ...prev,
        destinations: [...prev.destinations, newDestination.trim()]
      }));
      setNewDestination("");
    }
  };

  const removeDestination = (index) => {
    setFormData(prev => ({
      ...prev,
      destinations: prev.destinations.filter((_, i) => i !== index)
    }));
  };

  return (
    <Dialog open={true} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Create New Itinerary</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Trip Title *</Label>
            <Input
              id="title"
              placeholder="e.g., Summer Europe Adventure"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your trip..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Start Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.startDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.startDate ? (
                      format(formData.startDate, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.startDate}
                    onSelect={(date) => setFormData({...formData, startDate: date})}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-2">
              <Label>End Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.endDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.endDate ? (
                      format(formData.endDate, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.endDate}
                    onSelect={(date) => setFormData({...formData, endDate: date})}
                    initialFocus
                    disabled={{ before: formData.startDate }}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="destinations">Destinations</Label>
            <div className="flex gap-2">
              <Input
                id="destinations"
                placeholder="Add a destination"
                value={newDestination}
                onChange={(e) => setNewDestination(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addDestination();
                  }
                }}
              />
              <Button type="button" onClick={addDestination}>Add</Button>
            </div>
            
            {formData.destinations.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.destinations.map((dest, index) => (
                  <div key={index} className="flex items-center bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-sm">
                    {dest}
                    <button
                      type="button"
                      onClick={() => removeDestination(index)}
                      className="ml-1 rounded-full hover:bg-muted"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="travelGroup">Traveling With</Label>
            <Input
              id="travelGroup"
              placeholder="e.g., Family, Friends, Solo"
              value={formData.travelGroup}
              onChange={(e) => setFormData({...formData, travelGroup: e.target.value})}
            />
          </div>
          
          <div className="space-y-2">
            <Label>Visibility</Label>
            <div className="flex gap-4">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="private"
                  checked={formData.visibility === "private"}
                  onChange={() => setFormData({...formData, visibility: "private"})}
                />
                <span>Private</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="shared"
                  checked={formData.visibility === "shared"}
                  onChange={() => setFormData({...formData, visibility: "shared"})}
                />
                <span>Shared</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="public"
                  checked={formData.visibility === "public"}
                  onChange={() => setFormData({...formData, visibility: "public"})}
                />
                <span>Public</span>
              </label>
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit">Create Itinerary</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}