// components/pages/EditItineraryPage.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  CalendarIcon, 
  Save, 
  X, 
  Plus, 
  Trash2, 
  ArrowLeft,
  MapPin,
  Users,
  Eye,
  EyeOff,
  DollarSign,
  Building,
  Mountain,
  Utensils,
  ShoppingBag,
  Bed,
  Car,
  Search,
  Loader2
} from "lucide-react";
import { format } from "date-fns";
import { cn } from "../../lib/utils";
import { toast } from "sonner";
import api from "../utils/axiosInstance";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";
import { usePlaceSearch } from "../hooks/usePlaceSearch";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

export default function EditItineraryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [itinerary, setItinerary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("basic");
  const [newDestination, setNewDestination] = useState("");
  const [destinationSearchOpen, setDestinationSearchOpen] = useState(false);
  
  const { searchResults, loading: placeLoading, searchPlaces, clearResults } = usePlaceSearch();

  useEffect(() => {
    fetchItinerary();
  }, [id]);

  const fetchItinerary = async () => {
    try {
      setIsLoading(true);
      const response = await api.get(`/itineraries/${id}`);
      setItinerary(response.data);
    } catch (error) {
      console.error('Error fetching itinerary:', error);
      toast.error("Error loading itinerary");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    if (!itinerary.title?.trim()) {
      toast.error("Please enter a title");
      return;
    }

    if (!itinerary.startDate || !itinerary.endDate) {
      toast.error("Please select start and end dates");
      return;
    }

    if (new Date(itinerary.startDate) > new Date(itinerary.endDate)) {
      toast.error("End date cannot be before start date");
      return;
    }

    try {
      setIsSaving(true);
      
      // Prepare data for API
      const updateData = {
        title: itinerary.title,
        description: itinerary.description,
        startDate: itinerary.startDate,
        endDate: itinerary.endDate,
        destinations: itinerary.destinations,
        travelGroup: itinerary.travelGroup,
        travelerCount: itinerary.travelerCount,
        visibility: itinerary.visibility,
        budget: itinerary.budget,
        settings: itinerary.settings
      };

      await api.put(`/itineraries/${id}`, updateData);
      toast.success("Itinerary updated successfully");
      navigate(`/itineraries/${id}`);
    } catch (error) {
      console.error('Error updating itinerary:', error);
      toast.error(error.response?.data?.message || "Error updating itinerary");
    } finally {
      setIsSaving(false);
    }
  };

  // Destination management
  const addDestination = (place = null) => {
    if (place) {
      setItinerary(prev => ({
        ...prev,
        destinations: [...prev.destinations, { 
          place: place,
          customDestination: null,
          order: prev.destinations.length
        }]
      }));
    } else if (newDestination.trim()) {
      setItinerary(prev => ({
        ...prev,
        destinations: [...prev.destinations, { 
          place: null, 
          customDestination: newDestination.trim(),
          order: prev.destinations.length
        }]
      }));
    }
    setNewDestination("");
    setDestinationSearchOpen(false);
    clearResults();
  };

  const removeDestination = (index) => {
    setItinerary(prev => ({
      ...prev,
      destinations: prev.destinations.filter((_, i) => i !== index)
    }));
  };

  const handleDestinationSearch = (query) => {
    setNewDestination(query);
    if (query.length >= 2) {
      searchPlaces(query);
    }
  };

  // Budget management
  const updateBudget = (category, value) => {
    const newBreakdown = {
      ...itinerary.budget.breakdown,
      [category]: parseFloat(value) || 0
    };
    
    const totalEstimated = Object.values(newBreakdown).reduce((sum, amount) => sum + amount, 0);
    
    setItinerary(prev => ({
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

  if (isLoading) {
    return (
      <div className="container mx-auto py-6 px-4">
        <div className="animate-pulse space-y-6">
          <div className="flex items-center gap-4">
            <div className="h-10 w-10 bg-muted rounded"></div>
            <div className="space-y-2">
              <div className="h-8 bg-muted rounded w-64"></div>
              <div className="h-4 bg-muted rounded w-96"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-96 bg-muted rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!itinerary) {
    return (
      <div className="container mx-auto py-6 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Itinerary not found</h2>
        <Button asChild>
          <Link to="/itineraries">Back to Itineraries</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 px-4">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link to={`/itineraries/${id}`}>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Edit Itinerary</h1>
            <p className="text-muted-foreground">Update your travel plans and details</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link to={`/itineraries/${id}`}>
              <X className="h-4 w-4 mr-2" /> Cancel
            </Link>
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            {isSaving ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="destinations">Destinations</TabsTrigger>
          <TabsTrigger value="travelers">Travelers</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
        </TabsList>

        {/* Basic Information Tab */}
        <TabsContent value="basic" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>
                  Essential details about your trip
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Trip Title *</Label>
                  <Input
                    id="title"
                    placeholder="Summer Europe Adventure, Japan Cultural Tour"
                    value={itinerary.title}
                    onChange={(e) => setItinerary({...itinerary, title: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your trip goals and theme..."
                    value={itinerary.description}
                    onChange={(e) => setItinerary({...itinerary, description: e.target.value})}
                    rows={4}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date *</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !itinerary.startDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {itinerary.startDate ? format(new Date(itinerary.startDate), "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={itinerary.startDate ? new Date(itinerary.startDate) : undefined}
                          onSelect={(date) => setItinerary({...itinerary, startDate: date})}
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
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !itinerary.endDate && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {itinerary.endDate ? format(new Date(itinerary.endDate), "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={itinerary.endDate ? new Date(itinerary.endDate) : undefined}
                          onSelect={(date) => setItinerary({...itinerary, endDate: date})}
                          disabled={itinerary.startDate ? { before: new Date(itinerary.startDate) } : undefined}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                {itinerary.startDate && itinerary.endDate && (
                  <div className="text-sm text-muted-foreground">
                    Trip duration: {Math.ceil((new Date(itinerary.endDate) - new Date(itinerary.startDate)) / (1000 * 60 * 60 * 24)) + 1} days
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Privacy & Settings</CardTitle>
                <CardDescription>
                  Control who can see your itinerary
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <Label>Visibility</Label>
                  <RadioGroup
                    value={itinerary.visibility}
                    onValueChange={(value) => setItinerary({...itinerary, visibility: value})}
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

                <div className="space-y-2">
                  <Label>Travel Group</Label>
                  <Input
                    placeholder="e.g., Family, Friends, Solo, Business"
                    value={itinerary.travelGroup || ""}
                    onChange={(e) => setItinerary({...itinerary, travelGroup: e.target.value})}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Destinations Tab */}
        <TabsContent value="destinations" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Destinations</CardTitle>
              <CardDescription>
                Add places you'll be visiting on your trip
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label>Add Destinations</Label>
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

                {itinerary.destinations.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {itinerary.destinations.map((dest, index) => (
                      <Badge key={index} variant="secondary" className="flex items-center gap-2 py-1.5">
                        <MapPin className="h-3 w-3" />
                        {dest.place ? dest.place.name : dest.customDestination}
                        <button 
                          type="button" 
                          onClick={() => removeDestination(index)} 
                          className="ml-1 rounded-full hover:bg-muted p-0.5"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Travelers Tab */}
        <TabsContent value="travelers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Travel Group Details</CardTitle>
              <CardDescription>
                Specify who you're traveling with
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Travel Group Type</Label>
                <Input
                  placeholder="e.g., Family, Friends, Solo, Business"
                  value={itinerary.travelGroup || ""}
                  onChange={(e) => setItinerary({...itinerary, travelGroup: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="adults">Adults</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      id="adults"
                      type="number"
                      placeholder="1"
                      value={itinerary.travelerCount?.adults || 1}
                      onChange={(e) => setItinerary({
                        ...itinerary,
                        travelerCount: {
                          ...itinerary.travelerCount,
                          adults: parseInt(e.target.value) || 1
                        }
                      })}
                      className="pl-9"
                      min="1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="children">Children</Label>
                  <Input
                    id="children"
                    type="number"
                    placeholder="0"
                    value={itinerary.travelerCount?.children || 0}
                    onChange={(e) => setItinerary({
                      ...itinerary,
                      travelerCount: {
                        ...itinerary.travelerCount,
                        children: parseInt(e.target.value) || 0
                      }
                    })}
                    min="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="infants">Infants</Label>
                  <Input
                    id="infants"
                    type="number"
                    placeholder="0"
                    value={itinerary.travelerCount?.infants || 0}
                    onChange={(e) => setItinerary({
                      ...itinerary,
                      travelerCount: {
                        ...itinerary.travelerCount,
                        infants: parseInt(e.target.value) || 0
                      }
                    })}
                    min="0"
                  />
                </div>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <Users className="h-4 w-4" />
                  <span>
                    Total travelers: {(itinerary.travelerCount?.adults || 1) + (itinerary.travelerCount?.children || 0) + (itinerary.travelerCount?.infants || 0)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Budget Tab */}
        <TabsContent value="budget" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Budget Planning</CardTitle>
              <CardDescription>
                Estimate your trip expenses by category
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {Object.entries(itinerary.budget.breakdown).map(([category, amount]) => (
                  <div key={category} className="space-y-2">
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
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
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

              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold">Total Estimated Budget</span>
                  <span className="text-2xl font-bold text-primary">
                    ${itinerary.budget.totalEstimated.toLocaleString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}