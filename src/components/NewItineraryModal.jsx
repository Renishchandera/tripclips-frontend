// NewItineraryModal.jsx
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { CalendarIcon, X, MapPin, Users, Eye, EyeOff, Link, Plus } from "lucide-react";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";

export default function NewItineraryModal({ closeModal, onItineraryCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: null,
    endDate: null,
    destinations: [],
    travelGroup: "",
    visibility: "private",
    days: [], // Initialize empty days array
    packingList: [], // Initialize empty packing list
    totalEstimatedBudget: 0
  });
  const [newDestination, setNewDestination] = useState("");
  const [step, setStep] = useState(1); // For multi-step form
  const [addInitialDays, setAddInitialDays] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // If user wants to add initial days, create placeholder days
      let finalData = { ...formData };
      
      if (addInitialDays && formData.startDate && formData.endDate) {
        const daysDiff = Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24));
        finalData.days = Array.from({ length: daysDiff }, (_, i) => ({
          date: new Date(new Date(formData.startDate).setDate(new Date(formData.startDate).getDate() + i)),
          title: `Day ${i + 1}`,
          notes: "",
          activities: [],
          estimatedBudget: 0
        }));
      }
      
      const response = await fetch('/api/itineraries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(finalData),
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

  const nextStep = () => {
    // Validate required fields for current step
    if (step === 1 && (!formData.title || !formData.startDate || !formData.endDate)) {
      return;
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  return (
    <Dialog open={true} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === 1 ? "Create New Itinerary" : "Additional Details"}
          </DialogTitle>
          <DialogDescription>
            {step === 1 ? "Start with the basic information about your trip" : "Add more details to personalize your itinerary"}
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4 py-4">
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <>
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
            </>
          )}

          {/* Step 2: Additional Details */}
          {step === 2 && (
            <>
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
                  <Button type="button" onClick={addDestination} size="icon">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                
                {formData.destinations.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.destinations.map((dest, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {dest}
                        <button
                          type="button"
                          onClick={() => removeDestination(index)}
                          className="ml-1 rounded-full hover:bg-muted"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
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
                <Label htmlFor="totalEstimatedBudget">Estimated Budget ($)</Label>
                <Input
                  id="totalEstimatedBudget"
                  type="number"
                  placeholder="0.00"
                  value={formData.totalEstimatedBudget}
                  onChange={(e) => setFormData({...formData, totalEstimatedBudget: parseFloat(e.target.value) || 0})}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Visibility</Label>
                <RadioGroup 
                  value={formData.visibility} 
                  onValueChange={(value) => setFormData({...formData, visibility: value})}
                  className="flex flex-col space-y-2"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="private" id="private" />
                    <Label htmlFor="private" className="flex items-center gap-2 cursor-pointer">
                      <EyeOff className="h-4 w-4" /> Private (Only you)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="shared" id="shared" />
                    <Label htmlFor="shared" className="flex items-center gap-2 cursor-pointer">
                      <Users className="h-4 w-4" /> Shared (With specific people)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="public" id="public" />
                    <Label htmlFor="public" className="flex items-center gap-2 cursor-pointer">
                      <Eye className="h-4 w-4" /> Public (Anyone with link)
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              
              <div className="flex items-center justify-between space-x-2 py-2">
                <Label htmlFor="addInitialDays" className="flex flex-col space-y-1">
                  <span>Create empty days for my trip</span>
                  <span className="text-sm text-muted-foreground">
                    Automatically creates day entries from start to end date
                  </span>
                </Label>
                <Switch
                  id="addInitialDays"
                  checked={addInitialDays}
                  onCheckedChange={setAddInitialDays}
                />
              </div>
            </>
          )}
          
          <div className="flex justify-between gap-3 pt-4">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={prevStep}>
                Back
              </Button>
            ) : (
              <Button type="button" variant="outline" onClick={closeModal}>
                Cancel
              </Button>
            )}
            
            {step < 2 ? (
              <Button type="button" onClick={nextStep}>
                Continue
              </Button>
            ) : (
              <Button type="submit">Create Itinerary</Button>
            )}
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}