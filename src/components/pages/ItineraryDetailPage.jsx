// components/pages/ItineraryDetailPage.jsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Calendar, 
  MapPin, 
  Users, 
  Eye, 
  ArrowLeft, 
  Edit, 
  Share, 
  Trash2, 
  Luggage, 
  DollarSign,
  Video,
  Plus,
  User,
  Clock,
  Activity,
  Building,
  Mountain,
  Utensils,
  ShoppingBag,
  Bed,
  Car
} from "lucide-react";
import { toast, Toaster } from "sonner";
import api from "../utils/axiosInstance";
import DayManagement from "../DayManagement";
import PackingList from "../PackingList";
import ExpenseManagement from "../ExpenseManagement";
import VideoItem from "../VideoItem";

export default function ItineraryDetailPage() {
  const { id } = useParams();
  const [itinerary, setItinerary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("itinerary");
  const [suggestedVideos, setSuggestedVideos] = useState([]);
  const [isLoadingVideos, setIsLoadingVideos] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchItinerary();
  }, [id]);

  useEffect(() => {
    if (itinerary?.destinations?.length > 0) {
      fetchSuggestedVideos();
    }
  }, [itinerary]);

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

  const fetchSuggestedVideos = async () => {
    try {
      setIsLoadingVideos(true);
      // Get destination names for search
      const destinationNames = itinerary.destinations
        .map(dest => dest.place?.name || dest.customDestination)
        .filter(Boolean);
      
      if (destinationNames.length === 0) return;

      // Search for videos related to destinations
      const response = await api.get('/videos/search', {
        params: {
          query: destinationNames.join(' '),
          limit: 6
        }
      });
      setSuggestedVideos(response.data.videos || []);
    } catch (error) {
      console.error('Error fetching suggested videos:', error);
    } finally {
      setIsLoadingVideos(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this itinerary? This action cannot be undone.")) return;
    
    try {
      await api.delete(`/itineraries/${id}`);
      toast.success("Itinerary deleted successfully");
      navigate("/itineraries");
    } catch (error) {
      console.error('Error deleting itinerary:', error);
      toast.error("Failed to delete itinerary");
    }
  };

  const handleShareClick = async () => {
    try {
      let shareUrl;
      
      if (itinerary.visibility === 'public' && itinerary.shareableLinkToken) {
        shareUrl = `${window.location.origin}/itineraries/public/${itinerary.shareableLinkToken}`;
      } else {
        // Make itinerary public first
        const response = await api.put(`/itineraries/${id}`, {
          visibility: 'public'
        });
        setItinerary(response.data);
        shareUrl = `${window.location.origin}/itineraries/public/${response.data.shareableLinkToken}`;
      }

      // Use Web Share API if available
      if (navigator.share) {
        await navigator.share({
          title: itinerary.title,
          text: itinerary.description,
          url: shareUrl,
        });
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(shareUrl);
        toast.success("Itinerary link copied to clipboard!");
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        console.error('Failed to share:', error);
        toast.error("Failed to share itinerary");
      }
    }
  };

  const addVideoToItinerary = async (videoId) => {
    try {
      await api.post(`/itineraries/${id}/videos`, { videoId });
      toast.success("Video added to itinerary");
      fetchItinerary();
    } catch (error) {
      console.error('Error adding video:', error);
      toast.error("Failed to add video");
    }
  };

  const removeVideoFromItinerary = async (videoId) => {
    try {
      await api.delete(`/itineraries/${id}/videos`, { data: { videoId } });
      toast.success("Video removed from itinerary");
      fetchItinerary();
    } catch (error) {
      console.error('Error removing video:', error);
      toast.error("Failed to remove video");
    }
  };

  const getPlaceIcon = (place) => {
    if (!place) return MapPin;
    
    const type = place.type?.toLowerCase();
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded-lg"></div>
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

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      planning: { label: 'Planning', variant: 'secondary', color: 'bg-blue-100 text-blue-800 border-blue-200' },
      upcoming: { label: 'Upcoming', variant: 'default', color: 'bg-green-100 text-green-800 border-green-200' },
      'in-progress': { label: 'In Progress', variant: 'default', color: 'bg-orange-100 text-orange-800 border-orange-200' },
      completed: { label: 'Completed', variant: 'outline', color: 'bg-gray-100 text-gray-800 border-gray-200' },
      cancelled: { label: 'Cancelled', variant: 'destructive', color: 'bg-red-100 text-red-800 border-red-200' }
    };
    
    const config = statusConfig[status] || { label: status, variant: 'secondary', color: 'bg-gray-100 text-gray-800 border-gray-200' };
    return <Badge variant={config.variant} className={config.color}>{config.label}</Badge>;
  };

  const getTotalActivities = () => {
    if (!itinerary.days) return 0;
    return itinerary.days.reduce((total, day) => total + (day.activities?.length || 0), 0);
  };

  const getTotalDays = () => {
    return itinerary.duration || itinerary.days?.length || 0;
  };

  return (
    <div className="container mx-auto py-6 px-4">
      <Toaster />
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8">
        <div className="flex items-start gap-4 flex-1">
          <Button variant="outline" size="icon" asChild>
            <Link to="/itineraries">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex-1 space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl font-bold tracking-tight">{itinerary.title}</h1>
              {getStatusBadge(itinerary.status)}
              <Badge variant="outline" className="flex items-center gap-1 bg-background">
                <Eye className="h-3 w-3" />
                {itinerary.views || 0}
              </Badge>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed">{itinerary.description}</p>
            
            {/* Collaborators */}
            {itinerary.collaborators && itinerary.collaborators.length > 0 && (
              <div className="flex items-center gap-3 pt-2">
                <Users className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-muted-foreground">Collaborators:</span>
                  <div className="flex items-center gap-1">
                    {itinerary.collaborators.map((collab, index) => (
                      <div key={collab.user._id} className="flex items-center gap-1">
                        <Avatar className="h-6 w-6 border">
                          <AvatarImage src={collab.user.avatarUrl} />
                          <AvatarFallback className="text-xs">
                            {collab.user.username?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">{collab.user.username}</span>
                        <Badge variant="outline" className="text-xs capitalize">
                          {collab.role}
                        </Badge>
                        {index < itinerary.collaborators.length - 1 && (
                          <span className="text-muted-foreground mx-1">•</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2 flex-wrap justify-end">
          <Button variant="outline" asChild>
            <Link to={`/itineraries/${id}/edit`}>
              <Edit className="h-4 w-4 mr-2" /> Edit
            </Link>
          </Button>
          <Button variant="outline" onClick={handleShareClick}>
            <Share className="h-4 w-4 mr-2" /> Share
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" /> Delete
          </Button>
        </div>
      </div>

      {/* Enhanced Metadata Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Dates Card */}
        <Card className="group hover:shadow-lg transition-all duration-200 border-2 hover:border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Trip Dates</p>
                <p className="text-lg font-semibold">{getTotalDays()} Days</p>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <p className="font-medium">{formatDate(itinerary.startDate)}</p>
              <p className="text-muted-foreground">to {formatDate(itinerary.endDate)}</p>
            </div>
          </CardContent>
        </Card>

        {/* Destinations Card */}
        <Card className="group hover:shadow-lg transition-all duration-200 border-2 hover:border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-100 rounded-lg group-hover:bg-green-200 transition-colors">
                <MapPin className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Destinations</p>
                <p className="text-lg font-semibold">{itinerary.destinations?.length || 0}</p>
              </div>
            </div>
            <div className="space-y-2">
              {itinerary.destinations?.slice(0, 2).map((dest, index) => {
                const IconComponent = dest.place ? getPlaceIcon(dest.place) : MapPin;
                return (
                  <div key={index} className="flex items-center gap-2">
                    <IconComponent className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                    <Link 
                      to={dest.place ? `/places/${dest.place._id}` : '#'}
                      className="text-sm font-medium hover:text-primary transition-colors line-clamp-1"
                    >
                      {dest.place ? dest.place.name : dest.customDestination}
                    </Link>
                  </div>
                );
              })}
              {itinerary.destinations?.length > 2 && (
                <p className="text-xs text-muted-foreground">
                  +{itinerary.destinations.length - 2} more destinations
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Activities Card */}
        <Card className="group hover:shadow-lg transition-all duration-200 border-2 hover:border-orange-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-orange-100 rounded-lg group-hover:bg-orange-200 transition-colors">
                <Activity className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Activities</p>
                <p className="text-lg font-semibold">{getTotalActivities()}</p>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <p className="font-medium">{itinerary.days?.length || 0} Days Planned</p>
              <p className="text-muted-foreground">Across your itinerary</p>
            </div>
          </CardContent>
        </Card>

        {/* Budget Card */}
        <Card className="group hover:shadow-lg transition-all duration-200 border-2 hover:border-purple-200">
          <CardContent className="p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                <DollarSign className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Budget</p>
                <p className="text-lg font-semibold">
                  ${itinerary.budget?.totalEstimated?.toLocaleString() || 0}
                </p>
              </div>
            </div>
            <div className="space-y-1 text-sm">
              <p className="font-medium capitalize">{itinerary.visibility}</p>
              <p className="text-muted-foreground">{itinerary.travelGroup || 'Solo Travel'}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different sections */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-5 w-full bg-muted/50 p-1 rounded-lg">
          <TabsTrigger value="itinerary" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Itinerary
          </TabsTrigger>
          <TabsTrigger value="packing" className="flex items-center gap-2">
            <Luggage className="h-4 w-4" />
            Packing
          </TabsTrigger>
          <TabsTrigger value="expenses" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Expenses
          </TabsTrigger>
          <TabsTrigger value="budget" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Budget
          </TabsTrigger>
          <TabsTrigger value="videos" className="flex items-center gap-2">
            <Video className="h-4 w-4" />
            Videos {itinerary.linkedVideos?.length > 0 && `(${itinerary.linkedVideos.length})`}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="itinerary" className="space-y-6">
          <DayManagement 
            days={itinerary.days || []} 
            itineraryId={itinerary._id}
            onUpdate={fetchItinerary}
          />
        </TabsContent>

        <TabsContent value="packing" className="space-y-6">
          <PackingList 
            packingList={itinerary.packingList || []} 
            itineraryId={itinerary._id}
            onUpdate={fetchItinerary}
          />
        </TabsContent>

        <TabsContent value="expenses" className="space-y-6">
          <ExpenseManagement 
            expenses={itinerary.expenses || []}
            itineraryId={itinerary._id}
            onUpdate={fetchItinerary}
          />
        </TabsContent>

        <TabsContent value="budget" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Budget Overview</CardTitle>
              <CardDescription>
                Track your estimated and actual expenses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold">Estimated Budget</h4>
                  <p className="text-3xl font-bold text-primary">
                    ${itinerary.budget?.totalEstimated?.toLocaleString() || 0}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Actual Spent</h4>
                  <p className="text-3xl font-bold">
                    ${itinerary.budget?.totalActual?.toLocaleString() || 0}
                  </p>
                  {itinerary.budget?.totalEstimated && itinerary.budget?.totalActual && (
                    <p className={`text-sm font-medium ${
                      itinerary.budget.totalActual > itinerary.budget.totalEstimated 
                        ? 'text-destructive' 
                        : 'text-green-600'
                    }`}>
                      {itinerary.budget.totalActual > itinerary.budget.totalEstimated 
                        ? `Over budget by $${(itinerary.budget.totalActual - itinerary.budget.totalEstimated).toLocaleString()}`
                        : `Under budget by $${(itinerary.budget.totalEstimated - itinerary.budget.totalActual).toLocaleString()}`
                      }
                    </p>
                  )}
                </div>
              </div>
              
              {/* Budget breakdown */}
              {itinerary.budget?.breakdown && (
                <div className="space-y-4">
                  <h4 className="font-semibold">Budget Breakdown</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {Object.entries(itinerary.budget.breakdown).map(([category, amount]) => (
                      amount > 0 && (
                        <div key={category} className="space-y-1">
                          <p className="text-sm font-medium capitalize">{category}</p>
                          <p className="text-lg font-semibold">${amount.toLocaleString()}</p>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="videos" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Linked Videos */}
            <div className="lg:col-span-1">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Video className="h-5 w-5" />
                    Linked Videos
                  </CardTitle>
                  <CardDescription>
                    Videos you've added to this itinerary
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {itinerary.linkedVideos && itinerary.linkedVideos.length > 0 ? (
                    <div className="space-y-4">
                      {itinerary.linkedVideos.map((linkedVideo) => (
                        <div key={linkedVideo.video._id} className="relative group">
                          <VideoItem video={linkedVideo.video} />
                          <Button
                            variant="destructive"
                            size="sm"
                            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeVideoFromItinerary(linkedVideo.video._id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Video className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                      <h4 className="font-semibold mb-2">No videos linked yet</h4>
                      <p className="text-muted-foreground text-sm mb-4">
                        Add videos from suggestions to enhance your itinerary
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Suggested Videos */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Suggested Videos
                  </CardTitle>
                  <CardDescription>
                    Videos featuring your destinations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoadingVideos ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className="animate-pulse space-y-3">
                          <div className="aspect-video bg-muted rounded-lg"></div>
                          <div className="space-y-2">
                            <div className="h-4 bg-muted rounded"></div>
                            <div className="h-3 bg-muted rounded w-3/4"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : suggestedVideos.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {suggestedVideos.map((video) => (
                        <div key={video._id} className="group relative">
                          <VideoItem video={video} />
                          {!itinerary.linkedVideos?.some(v => v.video._id === video._id) && (
                            <Button
                              size="sm"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => addVideoToItinerary(video._id)}
                            >
                              <Plus className="h-3 w-3 mr-1" />
                              Add
                            </Button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                      <h4 className="font-semibold mb-2">No suggested videos found</h4>
                      <p className="text-muted-foreground text-sm">
                        We couldn't find videos related to your destinations
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}