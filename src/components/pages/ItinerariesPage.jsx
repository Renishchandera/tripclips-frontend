// ItinerariesPage.jsx
import { useState, useEffect } from "react";
import ItineraryCard from "../ItineraryCard";
import NewItineraryModal from "../NewItineraryModal";
import ItineraryFilters from "../ItineraryFilters";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Skeleton } from "../ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Calendar, MapPin, Users, Search, Plus, Clock, Luggage } from "lucide-react";
import api from "../utils/axiosInstance";

export default function ItinerariesPage() {
  const [openModal, setOpenModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("all");
  const [itinerariesData, setItinerariesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch itineraries from API
  useEffect(() => {
    const fetchItineraries = async () => {
      try {
        setIsLoading(true);
        const response = await api.get("/itineraries");
        const data = await response.json();
        setItinerariesData(data);
      } catch (error) {
        console.error('Error fetching itineraries:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchItineraries();
  }, []);

  // Helper function to calculate total days in an itinerary
  const calculateTotalDays = (itinerary) => {
    if (!itinerary.days || itinerary.days.length === 0) return 0;
    
    // If we have explicit days array, use its length
    return itinerary.days.length;
  };

  // Helper function to calculate total activities in an itinerary
  const calculateTotalActivities = (itinerary) => {
    if (!itinerary.days || itinerary.days.length === 0) return 0;
    
    return itinerary.days.reduce((total, day) => {
      return total + (day.activities ? day.activities.length : 0);
    }, 0);
  };

  // Filter itineraries based on search query and filters
  const filteredItineraries = itinerariesData.filter((itinerary) => {
    const matchesSearch = itinerary.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
      (itinerary.destinations && itinerary.destinations.some(dest => 
        dest.toLowerCase().includes(searchQuery.toLowerCase())
      ));
    
    const matchesStatus = filterStatus === "all" || 
      (filterStatus === "upcoming" && new Date(itinerary.startDate) > new Date()) ||
      (filterStatus === "current" && new Date(itinerary.startDate) <= new Date() && new Date(itinerary.endDate) >= new Date()) ||
      (filterStatus === "completed" && new Date(itinerary.endDate) < new Date());
    
    return matchesSearch && matchesStatus;
  });

  const upcomingItineraries = filteredItineraries.filter(
    (itinerary) => new Date(itinerary.startDate) > new Date()
  );
  
  const currentItineraries = filteredItineraries.filter(
    (itinerary) => new Date(itinerary.startDate) <= new Date() && new Date(itinerary.endDate) >= new Date()
  );
  
  const pastItineraries = filteredItineraries.filter(
    (itinerary) => new Date(itinerary.endDate) < new Date()
  );

  return (
    <main className="min-h-screen w-full p-6 bg-background text-foreground">
      {/* Header */}
      <header className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My Itineraries</h1>
          <p className="text-muted-foreground mt-1">
            Plan, manage, and relive your travel adventures
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search itineraries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-8"
            />
          </div>
          <Button onClick={() => setOpenModal(true)} className="gap-1">
            <Plus className="h-4 w-4" /> New Itinerary
          </Button>
        </div>
      </header>

      {/* Filters */}
      <ItineraryFilters 
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        filterDate={filterDate}
        setFilterDate={setFilterDate}
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredItineraries.length}</div>
            <p className="text-xs text-muted-foreground">
              All itineraries
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Trips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingItineraries.length}</div>
            <p className="text-xs text-muted-foreground">
              Planned adventures
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Current Trips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentItineraries.length}</div>
            <p className="text-xs text-muted-foreground">
              Ongoing journeys
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Memories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pastItineraries.length}</div>
            <p className="text-xs text-muted-foreground">
              Completed itineraries
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Itineraries Grid with Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Itineraries</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="current">Current</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="mt-6">
          {isLoading ? (
            <ItineraryGridSkeleton />
          ) : filteredItineraries.length ? (
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredItineraries.map((itinerary) => (
                <ItineraryCard 
                  key={itinerary._id} 
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                />
              ))}
            </div>
          ) : (
            <EmptyState onAddNew={() => setOpenModal(true)} />
          )}
        </TabsContent>
        
        <TabsContent value="upcoming" className="mt-6">
          {upcomingItineraries.length ? (
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {upcomingItineraries.map((itinerary) => (
                <ItineraryCard 
                  key={itinerary._id} 
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="mx-auto h-12 w-12 opacity-50" />
              <h3 className="mt-4 text-lg font-semibold">No upcoming trips</h3>
              <p className="mb-4">Start planning your next adventure!</p>
              <Button onClick={() => setOpenModal(true)}>Create Itinerary</Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="current" className="mt-6">
          {currentItineraries.length ? (
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {currentItineraries.map((itinerary) => (
                <ItineraryCard 
                  key={itinerary._id} 
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <MapPin className="mx-auto h-12 w-12 opacity-50" />
              <h3 className="mt-4 text-lg font-semibold">No current trips</h3>
              <p>You're not traveling right now</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="past" className="mt-6">
          {pastItineraries.length ? (
            <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {pastItineraries.map((itinerary) => (
                <ItineraryCard 
                  key={itinerary._id} 
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Users className="mx-auto h-12 w-12 opacity-50" />
              <h3 className="mt-4 text-lg font-semibold">No past trips yet</h3>
              <p>Your travel memories will appear here</p>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* New Itinerary Modal */}
      {openModal && (
        <NewItineraryModal 
          closeModal={() => setOpenModal(false)} 
          onItineraryCreated={(newItinerary) => {
            setItinerariesData(prev => [newItinerary, ...prev]);
            setOpenModal(false);
          }}
        />
      )}
    </main>
  );
}

// Skeleton loader for itineraries
function ItineraryGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(6)].map((_, i) => (
        <Card key={i} className="overflow-hidden">
          <Skeleton className="h-48 w-full" />
          <CardHeader>
            <Skeleton className="h-6 w-3/4 mb-2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 mb-4">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-16" />
            </div>
            <div className="flex justify-between items-center mt-4">
              <Skeleton className="h-9 w-24" />
              <Skeleton className="h-9 w-24" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Empty state component
function EmptyState({ onAddNew }) {
  return (
    <div className="text-center py-20 border-2 border-dashed rounded-lg">
      <div className="flex justify-center">
        <div className="rounded-full bg-muted p-4">
          <MapPin className="h-8 w-8 text-muted-foreground" />
        </div>
      </div>
      <h3 className="mt-4 text-lg font-semibold">No itineraries yet</h3>
      <p className="mb-4 text-muted-foreground">
        Get started by creating your first travel itinerary.
      </p>
      <Button onClick={onAddNew}>Create Your First Itinerary</Button>
    </div>
  );
}