// components/NewItineraryModal.jsx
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
  Loader2,
  UserPlus
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "../lib/utils";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Switch } from "./ui/switch";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./ui/command";
import { usePlaceSearch } from "./hooks/usePlaceSearch";
import { useUserSearch } from "./hooks/useUserSearch";
import api from "./utils/axiosInstance";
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
    collaborators: [],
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
    }
  });

  const [newDestination, setNewDestination] = useState("");
  const [newCollaborator, setNewCollaborator] = useState("");
  const [destinationSearchOpen, setDestinationSearchOpen] = useState(false);
  const [collaboratorSearchOpen, setCollaboratorSearchOpen] = useState(false);
  const [step, setStep] = useState(1);
  
  const { searchResults: placeResults, loading: placeLoading, searchPlaces, clearResults: clearPlaceResults } = usePlaceSearch();
  const { searchResults: userResults, loading: userLoading, searchUsers, clearResults: clearUserResults } = useUserSearch();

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
      // Prepare data for API
      const itineraryData = {
        title: formData.title,
        description: formData.description,
        startDate: formData.startDate,
        endDate: formData.endDate,
        destinations: formData.destinations.map((dest, index) => ({
          place: dest.place?._id || null,
          customDestination: dest.customDestination || null,
          order: index
        })),
        travelGroup: formData.travelGroup,
        travelerCount: formData.travelerCount,
        visibility: formData.visibility,
        budget: formData.budget,
        collaborators: formData.collaborators.map(collab => ({
          user: collab._id,
          role: collab.role || 'viewer'
        })),
        // Auto-create days based on duration
        days: Array.from({ length: tripDuration }, (_, i) => {
          const dayDate = new Date(formData.startDate);
          dayDate.setDate(dayDate.getDate() + i);
          
          return {
            date: dayDate,
            title: `Day ${i + 1}`,
            notes: "",
            activities: [],
            transportation: []
          };
        })
      };

      const response = await api.post('/itineraries', itineraryData);
      const newItinerary = response.data;
      
      onItineraryCreated(newItinerary);
      toast.success("Itinerary created successfully!");
      closeModal();
    } catch (error) {
      console.error('Error creating itinerary:', error);
      toast.error(error.response?.data?.message || "Error creating itinerary");
    }
  };

  // Destination management
  const addDestination = (place = null) => {
    if (place) {
      setFormData(prev => ({
        ...prev,
        destinations: [...prev.destinations, { 
          place: place,
          customDestination: null 
        }]
      }));
    } else if (newDestination.trim()) {
      setFormData(prev => ({
        ...prev,
        destinations: [...prev.destinations, { 
          place: null, 
          customDestination: newDestination.trim() 
        }]
      }));
    }
    setNewDestination("");
    setDestinationSearchOpen(false);
    clearPlaceResults();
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
      clearPlaceResults();
    }
  };

  // Collaborator management
  const addCollaborator = (user) => {
    if (!formData.collaborators.find(c => c._id === user._id)) {
      setFormData(prev => ({
        ...prev,
        collaborators: [...prev.collaborators, { ...user, role: 'viewer' }]
      }));
    }
    setNewCollaborator("");
    setCollaboratorSearchOpen(false);
    clearUserResults();
  };

  const removeCollaborator = (userId) => {
    setFormData(prev => ({
      ...prev,
      collaborators: prev.collaborators.filter(c => c._id !== userId)
    }));
  };

  const updateCollaboratorRole = (userId, role) => {
    setFormData(prev => ({
      ...prev,
      collaborators: prev.collaborators.map(c => 
        c._id === userId ? { ...c, role } : c
      )
    }));
  };

  const handleUserSearch = (query) => {
    setNewCollaborator(query);
    if (query.length >= 2) {
      searchUsers(query);
    } else {
      clearUserResults();
    }
  };

  // Budget management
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
      default: MapPin
    };
    return icons[type] || icons.default;
  };

  const nextStep = () => {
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

  const prevStep = () => setStep(step - 1);

  return (
    <Dialog open={true} onOpenChange={closeModal}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Itinerary</DialogTitle>
          <DialogDescription>
            {step === 1 ? "Basic trip information" : 
             step === 2 ? "Add destinations and collaborators" : 
             "Set your budget"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Trip Title *</Label>
                <Input
                  id="title"
                  placeholder="Summer Europe Adventure, Japan Cultural Tour"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your trip goals and theme..."
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Start Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.startDate ? format(formData.startDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.startDate}
                        onSelect={(date) => setFormData(prev => ({ ...prev, startDate: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>End Date *</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {formData.endDate ? format(formData.endDate, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={formData.endDate}
                        onSelect={(date) => setFormData(prev => ({ ...prev, endDate: date }))}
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

          {/* Step 2: Destinations & Sharing */}
          {step === 2 && (
            <div className="space-y-6">
              {/* Destinations */}
              <div className="space-y-3">
                <Label>Destinations</Label>
                <Popover open={destinationSearchOpen} onOpenChange={setDestinationSearchOpen}>
                  <PopoverTrigger asChild>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          placeholder="Search places or enter custom destination"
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
                          {placeLoading ? (
                            <div className="flex items-center justify-center py-6">
                              <Loader2 className="h-4 w-4 animate-spin mr-2" />
                              Searching...
                            </div>
                          ) : newDestination.length < 2 ? (
                            "Type at least 2 characters to search"
                          ) : (
                            "No places found. Enter custom name above."
                          )}
                        </CommandEmpty>
                        <CommandGroup>
                          {placeResults.map((place) => {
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

                {formData.destinations.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.destinations.map((dest, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-2 py-1.5">
                        <MapPin className="h-3 w-3" />
                        {dest.place ? dest.place.name : dest.customDestination}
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

              {/* Travel Details */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Traveling With</Label>
                  <Input
                    placeholder="Family, Friends, Solo"
                    value={formData.travelGroup}
                    onChange={(e) => setFormData(prev => ({ ...prev, travelGroup: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Travelers</Label>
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

              {/* Collaborators - FIXED SECTION */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Collaborators</Label>
                  <span className="text-sm text-muted-foreground">
                    {formData.collaborators.length} added
                  </span>
                </div>
                
                <Popover open={collaboratorSearchOpen} onOpenChange={setCollaboratorSearchOpen}>
                  <PopoverTrigger asChild>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <UserPlus className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          placeholder="Search users by username or email"
                          value={newCollaborator}
                          onChange={(e) => handleUserSearch(e.target.value)}
                          className="pl-10"
                          onFocus={() => newCollaborator.length >= 2 && searchUsers(newCollaborator)}
                        />
                      </div>
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-[400px] p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="Search users..." 
                        value={newCollaborator}
                        onValueChange={handleUserSearch}
                      />
                      <CommandList>
                        <CommandEmpty>
                          {userLoading ? (
                            <div className="flex items-center justify-center py-6">
                              <Loader2 className="h-4 w-4 animate-spin mr-2" />
                              Searching users...
                            </div>
                          ) : newCollaborator.length < 2 ? (
                            "Type at least 2 characters to search"
                          ) : (
                            "No users found. Try a different search term."
                          )}
                        </CommandEmpty>
                        <CommandGroup>
                          {userResults.map((user) => (
                            <CommandItem
                              key={user._id}
                              value={user.username}
                              onSelect={() => addCollaborator(user)}
                              className="cursor-pointer"
                            >
                              <Users className="mr-2 h-4 w-4" />
                              <div className="flex flex-col">
                                <span className="font-medium">{user.username}</span>
                                <span className="text-xs text-muted-foreground">{user.email}</span>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>

                {formData.collaborators.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-sm">Added Collaborators:</Label>
                    {formData.collaborators.map((collab) => (
                      <div 
                        key={collab._id} 
                        className="flex items-center justify-between p-3 border rounded-lg bg-muted/50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                            {collab.username?.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-medium">{collab.username}</div>
                            <div className="text-sm text-muted-foreground">{collab.email}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            value={collab.role}
                            onChange={(e) => updateCollaboratorRole(collab._id, e.target.value)}
                            className="text-sm border rounded px-2 py-1 bg-background"
                          >
                            <option value="viewer">Viewer</option>
                            <option value="editor">Editor</option>
                          </select>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeCollaborator(collab._id)}
                            className="h-8 w-8"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Visibility */}
              <div className="space-y-3">
                <Label>Visibility</Label>
                <RadioGroup
                  value={formData.visibility}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, visibility: value }))}
                  className="space-y-3"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="private" id="private" />
                    <Label htmlFor="private" className="flex items-center gap-2 cursor-pointer flex-1">
                      <EyeOff className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Private</div>
                        <div className="text-sm text-muted-foreground">Only you and collaborators can view</div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg">
                    <RadioGroupItem value="public" id="public" />
                    <Label htmlFor="public" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Eye className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Public</div>
                        <div className="text-sm text-muted-foreground">Anyone with the link can view</div>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 3: Budget */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-3">
                <Label className="text-base">Budget Breakdown</Label>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(formData.budget.breakdown).map(([category, amount]) => (
                    <div key={category} className="space-y-1">
                      <Label className="text-sm capitalize flex items-center gap-2">
                        {category === 'accommodation' && <Bed className="h-3 w-3" />}
                        {category === 'transportation' && <Car className="h-3 w-3" />}
                        {category === 'food' && <Utensils className="h-3 w-3" />}
                        {category === 'activities' && <Mountain className="h-3 w-3" />}
                        {category === 'shopping' && <ShoppingBag className="h-3 w-3" />}
                        {category === 'other' && <DollarSign className="h-3 w-3" />}
                        {category}
                      </Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          type="number"
                          placeholder="0"
                          value={amount}
                          onChange={(e) => updateBudget(category, e.target.value)}
                          className="pl-9"
                          min="0"
                        />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="pt-3 border-t">
                  <div className="flex justify-between items-center font-semibold">
                    <span>Total Estimated Budget</span>
                    <span>${formData.budget.totalEstimated.toLocaleString()}</span>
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