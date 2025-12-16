import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { 
  Edit,
  ArrowLeft,
  Loader2,
  Save,
  Trash2,
  AlertCircle,
  CheckCircle,
  MapPin,
  Calendar,
  Search,
  ExternalLink,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '../ui/separator';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import EditPlaceForm from '../places/EditPlaceForm';
import { placeService } from '../services/placeService';
import { usePlaceSearch } from '../hooks/usePlaceSearch';
import { toast } from 'sonner';

export default function EditPlacePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);
  const [showSearchDialog, setShowSearchDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Use the place search hook with proper destructuring
  const { 
    searchResults, 
    loading: searchLoading, 
    error: searchError, 
    searchPlaces, 
    clearResults 
  } = usePlaceSearch();

  useEffect(() => {
    if (id && id !== 'undefined') {
      fetchPlace();
    } else {
      setLoading(false);
      // Show search dialog immediately when no ID
      setShowSearchDialog(true);
    }
  }, [id]);

  // Handle search query changes
  useEffect(() => {
    if (searchQuery && searchQuery.length >= 2) {
      searchPlaces(searchQuery);
    } else {
      clearResults();
    }
  }, [searchQuery]);

  const fetchPlace = async (placeId = id) => {
    try {
      setLoading(true);
      setError(null);
      const data = await placeService.getPlaceById(placeId);
      setPlace(data);
    } catch (error) {
      console.error('Error fetching place:', error);
      setError('Failed to load place data. Please try again.');
      toast.error('Failed to load place');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleSelectPlace = async (selectedPlace) => {
    setShowSearchDialog(false);
    navigate(`/places/edit/${selectedPlace._id}`);
  };

  const handleSave = async (updatedData) => {
    try {
      setSaving(true);
      
      const updatePayload = {
        ...updatedData,
        coordinates: {
          latitude: parseFloat(updatedData.latitude),
          longitude: parseFloat(updatedData.longitude),
          accuracy: updatedData.coordinates?.accuracy || 'approximate'
        }
      };

      const updatedPlace = await placeService.updatePlace(id, updatePayload);
      
      setPlace(updatedPlace);
      toast.success('Place updated successfully!');
      
      setTimeout(() => {
        navigate(`/places/${id}`);
      }, 1000);
      
    } catch (error) {
      console.error('Error updating place:', error);
      toast.error(error.response?.data?.message || 'Failed to update place');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this place? This action cannot be undone.')) {
      return;
    }

    try {
      setDeleting(true);
      await placeService.deletePlace(id);
      toast.success('Place deleted successfully!');
      navigate('/places');
    } catch (error) {
      console.error('Error deleting place:', error);
      toast.error('Failed to delete place');
    } finally {
      setDeleting(false);
    }
  };

  const handleCancel = () => {
    navigate(`/places/${id}`);
  };

  const handleStartNewSearch = () => {
    setPlace(null);
    setSearchQuery('');
    clearResults();
    setShowSearchDialog(true);
    navigate('/places/edit'); // Navigate to the search page
  };

  // Format location for display
  const formatLocationDisplay = (result) => {
    if (!result.address) return result.name;
    
    if (typeof result.address === 'string') {
      return result.address;
    }
    
    if (result.address.formatted) {
      return result.address.formatted;
    }
    
    const { city, state, country } = result.address;
    const locationParts = [];
    
    if (city) locationParts.push(city);
    if (state && state !== city) locationParts.push(state);
    if (country) locationParts.push(country);
    
    return locationParts.length > 0 
      ? `${result.name} (${locationParts.join(', ')})`
      : result.name;
  };

  // Render search dialog when no ID is provided
  if (!id || id === 'undefined') {
    return (
      <div className="min-h-screen bg-secondary py-12">
        <div className="max-w-4xl mx-auto px-4">
          <Dialog open={showSearchDialog} onOpenChange={setShowSearchDialog}>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Search className="h-5 w-5" />
                  Find Place to Edit
                </DialogTitle>
                <DialogDescription>
                  Search for a place by name, address, or category to edit its details
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search places by name, city, or country..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        clearResults();
                      }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {searchError && (
                  <Alert variant="destructive" className="py-2">
                    <AlertDescription className="text-sm">
                      Error searching places: {searchError}
                    </AlertDescription>
                  </Alert>
                )}

                {/* Search Results */}
                {searchQuery.length >= 2 && (
                  <div className="border rounded-lg bg-background max-h-80 overflow-y-auto">
                    {searchLoading ? (
                      <div className="p-6 text-center">
                        <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                        <p className="text-sm text-muted-foreground">Searching places...</p>
                      </div>
                    ) : searchResults.length > 0 ? (
                      <div className="divide-y">
                        {searchResults.map((result) => (
                          <div
                            key={result._id}
                            className="p-3 hover:bg-muted cursor-pointer transition-colors group"
                            onClick={() => handleSelectPlace(result)}
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex-shrink-0 w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                                <MapPin className="h-5 w-5 text-primary" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-medium text-sm truncate">{result.name}</h4>
                                  <Badge variant="outline" className="text-xs capitalize flex-shrink-0">
                                    {result.type?.split('_').map(word => 
                                      word.charAt(0).toUpperCase() + word.slice(1)
                                    ).join(' ')}
                                  </Badge>
                                </div>
                                <p className="text-xs text-muted-foreground truncate">
                                  {formatLocationDisplay(result)}
                                </p>
                              </div>
                              <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 text-center">
                        <div className="w-12 h-12 rounded-full bg-muted mx-auto mb-3 flex items-center justify-center">
                          <Search className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">No places found for "{searchQuery}"</p>
                        <p className="text-xs text-muted-foreground">Try a different search term</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Search Instructions */}
                {searchQuery.length < 2 && (
                  <div className="border rounded-lg bg-muted/30 p-6">
                    <div className="text-center space-y-3">
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                        <Search className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">How to search</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          <li>• Type at least 2 characters to start searching</li>
                          <li>• Search by place name, city, or country</li>
                          <li>• Click on a result to edit that place</li>
                          <li>• Places are verified and linked to videos</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-4 border-t">
                  <Button
                    variant="outline"
                    onClick={() => navigate('/places')}
                    size="sm"
                  >
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Places
                  </Button>
                  
                  <div className="text-sm text-gray-500">
                    Can't find what you're looking for?{' '}
                    <Button
                      variant="link"
                      className="px-0 h-auto text-sm"
                      onClick={() => navigate('/places/create')}
                    >
                      Create a new place
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* Welcome content when dialog is closed */}
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
              <Edit className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Edit a Place
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              Search for an existing place to edit its details, or create a new one.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
              <Card className="text-center p-6">
                <Search className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Search & Select</h3>
                <p className="text-sm text-gray-600">
                  Find the place you want to edit using our search
                </p>
              </Card>
              
              <Card className="text-center p-6">
                <Edit className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Make Changes</h3>
                <p className="text-sm text-gray-600">
                  Edit all the details including images, pricing, and amenities
                </p>
              </Card>
              
              <Card className="text-center p-6">
                <Save className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Save & Publish</h3>
                <p className="text-sm text-gray-600">
                  Save your changes and they'll be updated immediately
                </p>
              </Card>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => setShowSearchDialog(true)}
                className="gap-2"
              >
                <Search className="h-4 w-4" />
                Search for Place
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/places/create')}
                className="gap-2"
              >
                <Edit className="h-4 w-4" />
                Create New Place
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading place data...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-secondary py-8">
        <div className="max-w-7xl mx-auto px-4">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
          <div className="flex gap-4 mt-4">
            <Button onClick={() => navigate('/places')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Places
            </Button>
            <Button variant="outline" onClick={handleStartNewSearch}>
              <Search className="h-4 w-4 mr-2" />
              Search Another Place
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!place) {
    return (
      <div className="min-h-screen bg-secondary py-8">
        <div className="max-w-7xl mx-auto px-4">
          <Alert>
            <AlertDescription>Place not found</AlertDescription>
          </Alert>
          <div className="flex gap-4 mt-4">
            <Button onClick={() => navigate('/places')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Places
            </Button>
            <Button variant="outline" onClick={handleStartNewSearch}>
              <Search className="h-4 w-4 mr-2" />
              Search Another Place
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-secondary py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/places')}
                className="h-8 px-2"
              >
                <ArrowLeft className="h-3 w-3 mr-1" />
                Places
              </Button>
              <span className="text-gray-400">/</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate(`/places/${id}`)}
                className="h-8 px-2"
              >
                {place.name}
              </Button>
              <span className="text-gray-400">/</span>
              <span className="text-sm font-medium text-gray-600">Edit</span>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  Edit: <span className="text-primary">{place.name}</span>
                </h1>
                <p className="text-gray-600 mt-2">
                  Make changes to this place's information
                </p>
              </div>
              
              <Button
                variant="outline"
                onClick={handleStartNewSearch}
                className="gap-2"
              >
                <Search className="h-4 w-4" />
                Edit Another
              </Button>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={deleting}
            >
              {deleting ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4 mr-2" />
              )}
              Delete Place
            </Button>
          </div>
        </div>

        {/* Current Place Info */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>Location</span>
                </div>
                <p className="font-medium text-sm">
                  {place.address?.formatted || place.address || 'No address provided'}
                </p>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>Type</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary">
                    {place.type?.split('_').map(word => 
                      word.charAt(0).toUpperCase() + word.slice(1)
                    ).join(' ')}
                  </Badge>
                  {place.categories?.slice(0, 2).map((cat, index) => (
                    <Badge key={index} variant="outline">
                      {cat}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="h-4 w-4" />
                  <span>Status</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  <Badge variant={place.status === 'active' ? 'default' : 'secondary'}>
                    {place.status}
                  </Badge>
                  {place.verified && (
                    <Badge variant="outline" className="border-green-500 text-green-700">
                      Verified
                    </Badge>
                  )}
                  {place.featured && (
                    <Badge variant="outline" className="border-yellow-500 text-yellow-700">
                      Featured
                    </Badge>
                  )}
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <AlertCircle className="h-4 w-4" />
                  <span>Last Updated</span>
                </div>
                <p className="font-medium text-sm">
                  {new Date(place.updatedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            
            {place.mainImage && (
              <div className="mt-4 pt-4 border-t">
                <div className="text-sm text-gray-600 mb-2">Current Main Image:</div>
                <div className="relative w-full h-48 rounded-lg overflow-hidden">
                  <img
                    src={place.mainImage}
                    alt={place.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Separator className="my-6" />

        {/* Edit Form */}
        <div className="relative">
          {saving && (
            <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10 rounded-lg">
              <div className="text-center bg-white p-8 rounded-lg shadow-lg">
                <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Saving Changes</h3>
                <p className="text-gray-600">Please wait while we update the place...</p>
              </div>
            </div>
          )}

          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Editing Mode</AlertTitle>
            <AlertDescription>
              You are now editing "{place.name}". All changes will be saved when you click "Save Changes".
            </AlertDescription>
          </Alert>

          <EditPlaceForm
            placeData={place}
            onSubmit={handleSave}
            onCancel={handleCancel}
            loading={loading}
          />
        </div>

        {/* Footer Info */}
        <div className="mt-8 pt-6 border-t">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              <p className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                All fields marked with * are required. Changes are saved immediately when you click "Save Changes".
              </p>
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleStartNewSearch}
                className="gap-2"
              >
                <Search className="h-4 w-4" />
                Edit Another Place
              </Button>
              
              <Button
                onClick={() => navigate(`/places/${id}`)}
                className="gap-2"
              >
                <CheckCircle className="h-4 w-4" />
                View Updated Place
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}