// NewItineraryModal.jsx
import { useState, useMemo } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { 
  CalendarIcon, 
  X, 
  MapPin, 
  Users, 
  Eye, 
  EyeOff, 
  Plus, 
  Search,
  DollarSign,
  Building,
  Mountain,
  Utensils,
  ShoppingBag,
  Bed,
  Car,
  Loader2
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { usePlaceSearch } from "./hooks/usePlaceSearch";
import api from "../components/utils/axiosInstance";
import { toast } from "sonner";

export default function NewItineraryModal({ closeModal, onItineraryCreated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: null,
    endDate: null,
    destinations: [],
    travelGroup: "",
    travelerCount: { adults: 1, children: 0, infants: 0 },
    visibility: "private",
    budget: {
      totalEstimated: 0,
      currency: "USD",
      breakdown: {
        accommodation: 0,
        transportation: 0,
        food: 0,
        activities: 0,
        shopping: 0,
        other: 0
      }
    },
    status: "planning",
    settings: {
      autoCalculateDuration: true,
      showWeather: true,
      showBudget: true,
      timeFormat: "12h"
    }
  });

  const [newDestination, setNewDestination] = useState("");
  const [destinationSearchOpen, setDestinationSearchOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [addInitialDays, setAddInitialDays] = useState(true);
  
  const { searchResults, loading, error, searchPlaces, clearResults } = usePlaceSearch();

  // Calculate trip duration
  const tripDuration = useMemo(() => {
    if (formData.startDate && formData.endDate) {
      const diffTime = Math.abs(formData.endDate - formData.startDate);
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }
    return 0;
  }, [formData.startDate, formData.endDate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Prepare destinations for API
      const destinations = formData.destinations.map((dest, index) => ({
        place: dest.place?._id || null,
        customDestination: dest.customDestination || null,
        order: index
      }));

      // Prepare referenced places from destinations
      const referencedPlaces = formData.destinations
        .filter(dest => dest.place?._id)
        .map(dest => dest.place._id);

      let finalData = { 
        ...formData,
        destinations,
        referencedPlaces,
        duration: tripDuration
      };

      // If user wants to add initial days, create placeholder days
      if (addInitialDays && formData.startDate && formData.endDate) {
        finalData.days = Array.from({ length: tripDuration }, (_, i) => {
          const dayDate = new Date(formData.startDate);
          dayDate.setDate(dayDate.getDate() + i);
          
          return {
            date: dayDate,
            title: `Day ${i + 1}`,
            notes: "",
            activities: [],
            estimatedBudget: 0,
            transportation: []
          };
        });
      }

      console.log("Creating itinerary:", finalData);
      const response = await api.post('/itineraries', finalData);
      const newItinerary = response.data;
      
      onItineraryCreated(newItinerary);
      toast.success("Itinerary created successfully!");
      closeModal();
    } catch (error) {
      console.error('Error creating itinerary:', error);
      toast.error(error.response?.data?.message || "Error creating itinerary");
    }
  };

  const addDestination = (place = null) => {
    if (place) {
      // Add place from search
      setFormData(prev => ({
        ...prev,
        destinations: [...prev.destinations, { 
          place: place,
          customDestination: null 
        }]
      }));
      setNewDestination("");
      setDestinationSearchOpen(false);
      clearResults();
    } else if (newDestination.trim()) {
      // Add custom destination
      setFormData(prev => ({
        ...prev,
        destinations: [...prev.destinations, { 
          place: null, 
          customDestination: newDestination.trim() 
        }]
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

  const handleDestinationSearch = (query) => {
    setNewDestination(query);
    if (query.length >= 2) {
      searchPlaces(query);
    } else {
      clearResults();
    }
  };

  const getPlaceTypeIcon = (type) => {
    const icons = {
      attraction: Building,
      landmark: Mountain,
      museum: Building,
      park: Mountain,
      beach: Mountain,
      restaurant: Utensils,
      cafe: Utensils,
      hotel: Bed,
      shopping: ShoppingBag,
      hiking_trail: Mountain,
      historical: Building,
      natural: Mountain
    };
    return icons[type] || MapPin;
  };

  const nextStep = (e) => {
    if (e) e.preventDefault();
    
    // Validate required fields for current step
    if (step === 1 && (!formData.title || !formData.startDate || !formData.endDate)) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    if (step === 1 && formData.startDate > formData.endDate) {
      toast.error("End date cannot be before start date");
      return;
    }
    
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const updateBudget = (category, value) => {
    const newBreakdown = {
      ...formData.budget.breakdown,
      [category]: parseFloat(value) || 0
    };
    
    const totalEstimated = Object.values(newBreakdown).reduce((sum, amount) => sum + amount, 0);
    
    setFormData(prev => ({
      ...prev,
      budget: {
        ...prev.budget,
        breakdown: newBreakdown,
        totalEstimated
      }
    }));
  };

  return (
    <Dialog open={true} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === 1 ? "Create New Itinerary" : 
             step === 2 ? "Add Destinations & Details" : "Budget & Settings"}
          </DialogTitle>
          <DialogDescription>
            {step === 1 ? "Start with the basic information about your trip" : 
             step === 2 ? "Add destinations and travel details" : "Set your budget and preferences"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Trip Title *</Label>
                <Input
                  id="title"
                  placeholder="e.g., Summer Europe Adventure, Japan Cultural Tour"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your trip goals, theme, or special considerations..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                        {formData.startDate ? format(formData.startDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.startDate}
                        onSelect={(date) => setFormData({ ...formData, startDate: date })}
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
                        {formData.endDate ? format(formData.endDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.endDate}
                        onSelect={(date) => setFormData({ ...formData, endDate: date })}
                        initialFocus
                        disabled={formData.startDate ? { before: formData.startDate } : undefined}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              {tripDuration > 0 && (
                <div className="text-sm text-muted-foreground">
                  Trip duration: {tripDuration} {tripDuration === 1 ? 'day' : 'days'}
                </div>
              )}
            </div>
          )}

          {/* Step 2: Destinations & Details */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="destinations">Destinations</Label>
                <Popover open={destinationSearchOpen} onOpenChange={setDestinationSearchOpen}>
                  <PopoverTrigger asChild>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          placeholder="Search for places or add custom destinations..."
                          value={newDestination}
                          onChange={(e) => handleDestinationSearch(e.target.value)}
                          className="pl-10"
                          onFocus={() => newDestination.length >= 2 && searchPlaces(newDestination)}
                        />
                      </div>
                      <Button 
                        type="button" 
                        onClick={() => addDestination()} 
                        disabled={!newDestination.trim()}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-[400px] p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="Search places..." 
                        value={newDestination}
                        onValueChange={handleDestinationSearch}
                      />
                      <CommandList>
                        <CommandEmpty>
                          {loading ? (
                            <div className="flex items-center justify-center py-6">
                              <Loader2 className="h-4 w-4 animate-spin mr-2" />
                              Searching...
                            </div>
                          ) : error ? (
                            "Error searching places"
                          ) : newDestination.length < 2 ? (
                            "Type at least 2 characters to search"
                          ) : (
                            "No places found. Type to add custom destination."
                          )}
                        </CommandEmpty>
                        <CommandGroup>
                          {searchResults.map((place) => {
                            const IconComponent = getPlaceTypeIcon(place.type);
                            return (
                              <CommandItem
                                key={place._id}
                                value={place.name}
                                onSelect={() => addDestination(place)}
                                className="cursor-pointer"
                              >
                                <IconComponent className="mr-2 h-4 w-4" />
                                <div className="flex flex-col">
                                  <span className="font-medium">{place.name}</span>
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

                {formData.destinations.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {formData.destinations.map((dest, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-2 py-1.5">
                        <MapPin className="h-3 w-3" />
                        <span className="max-w-[200px] truncate">
                          {dest.place ? dest.place.name : dest.customDestination}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeDestination(index)}
                          className="ml-1 rounded-full hover:bg-muted p-0.5"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="travelGroup">Traveling With</Label>
                  <Input
                    id="travelGroup"
                    placeholder="e.g., Family, Friends, Solo, Business"
                    value={formData.travelGroup}
                    onChange={(e) => setFormData({ ...formData, travelGroup: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="travelerCount">Travelers</Label>
                  <div className="flex gap-2">
                    <Input
                      type="number"
                      placeholder="Adults"
                      value={formData.travelerCount.adults}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        travelerCount: { ...prev.travelerCount, adults: parseInt(e.target.value) || 1 }
                      }))}
                      min="1"
                    />
                    <Input
                      type="number"
                      placeholder="Children"
                      value={formData.travelerCount.children}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        travelerCount: { ...prev.travelerCount, children: parseInt(e.target.value) || 0 }
                      }))}
                      min="0"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Visibility</Label>
                <RadioGroup
                  value={formData.visibility}
                  onValueChange={(value) => setFormData({ ...formData, visibility: value })}
                  className="flex flex-col space-y-3"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="private" id="private" />
                    <Label htmlFor="private" className="flex items-center gap-2 cursor-pointer flex-1">
                      <EyeOff className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Private</div>
                        <div className="text-sm text-muted-foreground">Only you can see this itinerary</div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="shared" id="shared" />
                    <Label htmlFor="shared" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Users className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Shared</div>
                        <div className="text-sm text-muted-foreground">Share with specific people</div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="public" id="public" />
                    <Label htmlFor="public" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Eye className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Public</div>
                        <div className="text-sm text-muted-foreground">Anyone can view with link</div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 3: Budget & Settings */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-3">
                <Label className="text-base">Budget Breakdown</Label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(formData.budget.breakdown).map(([category, amount]) => (
                    <div key={category} className="space-y-1">
                      <Label htmlFor={category} className="text-sm capitalize flex items-center gap-2">
                        {category === 'accommodation' && <Bed className="h-3 w-3" />}
                        {category === 'transportation' && <Car className="h-3 w-3" />}
                        {category === 'food' && <Utensils className="h-3 w-3" />}
                        {category === 'activities' && <Mountain className="h-3 w-3" />}
                        {category === 'shopping' && <ShoppingBag className="h-3 w-3" />}
                        {category === 'other' && <DollarSign className="h-3 w-3" />}
                        {category}
                      </Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id={category}
                          type="number"
                          placeholder="0.00"
                          value={amount}
                          onChange={(e) => updateBudget(category, e.target.value)}
                          className="pl-9"
                          min="0"
                          step="0.01"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="pt-2 border-t">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Total Estimated Budget</span>
                    <span className="font-bold text-lg">
                      ${formData.budget.totalEstimated.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-base">Settings</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoCalculateDuration" className="flex flex-col space-y-1">
                      <span>Auto-create days</span>
                      <span className="text-sm text-muted-foreground">
                        Automatically create day entries from start to end date
                      </span>
                    </Label>
                    <Switch
                      id="autoCalculateDuration"
                      checked={addInitialDays}
                      onCheckedChange={setAddInitialDays}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="showBudget" className="flex flex-col space-y-1">
                      <span>Show budget in itinerary</span>
                      <span className="text-sm text-muted-foreground">
                        Display budget information throughout the itinerary
                      </span>
                    </Label>
                    <Switch
                      id="showBudget"
                      checked={formData.settings.showBudget}
                      onCheckedChange={(checked) => setFormData(prev => ({
                        ...prev,
                        settings: { ...prev.settings, showBudget: checked }
                      }))}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between gap-3 pt-6 border-t">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={prevStep}>
                Back
              </Button>
            ) : (
              <Button type="button" variant="outline" onClick={closeModal}>
                Cancel
              </Button>
            )}

            {step < 3 ? (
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