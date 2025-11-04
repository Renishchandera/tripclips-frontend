// components/pages/ItineraryDetailPage.jsx
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Calendar, MapPin, Users, Eye, ArrowLeft, Edit, Share, Trash2, Luggage, DollarSign } from "lucide-react";
import { toast, Toaster } from "sonner";
import api from "../utils/axiosInstance";
import DayManagement from "../DayManagement";
import PackingList from "../PackingList";
import ExpenseManagement from "../ExpenseManagement";

export default function ItineraryDetailPage() {
  const { id } = useParams();
  const [itinerary, setItinerary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("itinerary");
  const navigate = useNavigate();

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
      // If itinerary is not public, make it public first
      if (itinerary.visibility !== 'public') {
        const response = await api.put(`/itineraries/${id}`, {
          visibility: 'public'
        });
        setItinerary(response.data);
      }

      const shareUrl = `${window.location.origin}/itineraries/public/${itinerary.shareableLinkToken}`;
      
      if (navigator.share) {
        await navigator.share({
          title: itinerary.title,
          text: itinerary.description,
          url: shareUrl,
        });
      } else {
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

  if (isLoading) {
    return (
      <div className="container mx-auto py-6 px-4">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/3"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-muted rounded"></div>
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
      planning: { label: 'Planning', variant: 'secondary' },
      upcoming: { label: 'Upcoming', variant: 'default' },
      'in-progress': { label: 'In Progress', variant: 'default' },
      completed: { label: 'Completed', variant: 'outline' },
      cancelled: { label: 'Cancelled', variant: 'destructive' }
    };
    
    const config = statusConfig[status] || { label: status, variant: 'secondary' };
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const getDestinationsText = () => {
    if (!itinerary.destinations || itinerary.destinations.length === 0) {
      return "No destinations set";
    }
    return itinerary.destinations.map(dest => 
      dest.customDestination || dest.place?.name
    ).filter(Boolean).join(', ');
  };

  return (
    <div className="container mx-auto py-6 px-4">
      <Toaster />
      
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
        <div className="flex items-start gap-4 flex-1">
          <Button variant="outline" size="icon" asChild>
            <Link to="/itineraries">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold">{itinerary.title}</h1>
              {getStatusBadge(itinerary.status)}
            </div>
            <p className="text-muted-foreground text-lg">{itinerary.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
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

      {/* Metadata Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" /> Dates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{formatDate(itinerary.startDate)} - {formatDate(itinerary.endDate)}</p>
            <p className="text-sm text-muted-foreground">
              {itinerary.duration || itinerary.days?.length || 0} days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4" /> Destinations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium line-clamp-2">{getDestinationsText()}</p>
            <p className="text-sm text-muted-foreground">
              {itinerary.destinations?.length || 0} locations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4" /> Travel Group
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{itinerary.travelGroup || 'Solo'}</p>
            <p className="text-sm text-muted-foreground">
              {itinerary.travelerCount?.adults || 1} adult(s)
              {itinerary.travelerCount?.children ? `, ${itinerary.travelerCount.children} child(ren)` : ''}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4" /> Budget
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">${itinerary.budget?.totalEstimated?.toLocaleString() || 0}</p>
            <p className="text-sm text-muted-foreground">
              {itinerary.visibility} • {itinerary.views || 0} views
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different sections */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
          <TabsTrigger value="packing">Packing List</TabsTrigger>
          <TabsTrigger value="expenses">Expenses</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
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
                          <p className="text-lg">${amount.toLocaleString()}</p>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}