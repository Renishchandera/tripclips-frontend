// components/pages/ItineraryDetailPage.jsx - Updated with all components
import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Calendar, MapPin, Users, Eye, ArrowLeft, Edit, Share, Trash2, Luggage } from "lucide-react";
import { toast, Toaster } from "sonner";
import api from "../utils/axiosInstance";
import DayManagement from "../DayManagement";
import PackingList from "../PackingList";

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
      const response = await api.get(`/itineraries/${id}?populate=days`);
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

  if (isLoading) {
    return <div className="container mx-auto py-6 px-4">Loading...</div>;
  }

  if (!itinerary) {
    return <div className="container mx-auto py-6 px-4">Itinerary not found</div>;
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const handleShareClick = () => {
    const shareUrl = `${window.location.origin}/itineraries/${id}`;
    //also try to open default share option navigator share
    navigator.share ? navigator.share({
      title: itinerary.title,
      text: itinerary.description,
      url: shareUrl,
    }) :

      // Fallback: Copy to clipboard
      

    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        toast.success("Itinerary link copied to clipboard!");
      }
      )
      .catch((err) => {
        console.error('Failed to copy link:', err);
        toast.error("Failed to copy link");
      });
  };

  return (
    <div className="container mx-auto py-6 px-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <Link to="/itineraries">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{itinerary.title}</h1>
            <p className="text-muted-foreground">{itinerary.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          {/* <Button variant="outline" asChild>
            <Link to={`/itineraries/${id}/edit`}>
              <Edit className="h-4 w-4 mr-2" /> Edit
            </Link>
          </Button> */}
          <Button variant="outline" onClick={handleShareClick}>
            <Share className="h-4 w-4 mr-2" /> Share
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-2" /> Delete
          </Button>
        </div>
      </div>

      {/* Metadata Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" /> Dates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>{formatDate(itinerary.startDate)} - {formatDate(itinerary.endDate)}</p>
            <p className="text-sm text-muted-foreground">
              {itinerary.days?.length || 0} days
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
            <div className="flex flex-wrap gap-1">
              {itinerary.destinations?.map((dest, index) => (
                <Badge key={index} variant="secondary">{dest}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4" /> Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>Group: {itinerary.travelGroup || 'Solo'}</p>
            <p className="text-sm text-muted-foreground">
              Visibility: {itinerary.visibility}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for different sections */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
        <TabsList className="grid grid-cols-3 mb-6">
          <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
          <TabsTrigger value="packing">Packing List</TabsTrigger>
          <TabsTrigger value="budget">Budget</TabsTrigger>
        </TabsList>

        <TabsContent value="itinerary">
          <DayManagement 
            days={itinerary.days || []} 
            itineraryId={itinerary._id}
            onUpdate={fetchItinerary}
          />
        </TabsContent>

        <TabsContent value="packing">
          <PackingList 
            packingList={itinerary.packingList || []} 
            itineraryId={itinerary._id}
            onUpdate={fetchItinerary}
          />
        </TabsContent>

        <TabsContent value="budget">
          <Card>
            <CardHeader>
              <CardTitle>Budget Overview</CardTitle>
              <CardDescription>
                Track your estimated and actual expenses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h4 className="font-semibold">Estimated Budget</h4>
                  <p className="text-2xl font-bold">
                    ${itinerary.totalEstimatedBudget || 0}
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold">Actual Spent</h4>
                  <p className="text-2xl font-bold">
                    ${itinerary.totalActualSpent || 0}
                  </p>
                  {itinerary.totalEstimatedBudget && itinerary.totalActualSpent && (
                    <p className={`text-sm ${
                      itinerary.totalActualSpent > itinerary.totalEstimatedBudget 
                        ? 'text-destructive' 
                        : 'text-green-600'
                    }`}>
                      {itinerary.totalActualSpent > itinerary.totalEstimatedBudget 
                        ? `Over budget by $${itinerary.totalActualSpent - itinerary.totalEstimatedBudget}`
                        : `Under budget by $${itinerary.totalEstimatedBudget - itinerary.totalActualSpent}`
                      }
                    </p>
                  )}
                </div>
              </div>
              
              {/* Budget breakdown by day would go here */}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}