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
  CardHeader,
  CardTitle,
} from "../ui/card";
import api from "../../components/utils/axiosInstance";
import { Badge } from "../ui/badge";
import { Calendar, MapPin, Users, Search, Plus, Filter, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export default function ItinerariesPage() {
  const [openModal, setOpenModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("all");
  const [filterDestination, setFilterDestination] = useState("all");
  const [itinerariesData, setItinerariesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Get unique destinations for filtering
  const allDestinations = [...new Set(
    itinerariesData.flatMap(itinerary => itinerary.destinations || [])
  )].filter(Boolean).sort();

  // Fetch itineraries from API
  const fetchItineraries = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/itineraries?populate=days');
      console.log(response.data);

      // Axios responses are in response.data, not response.ok
      const data = response.data;
      setItinerariesData(data.itineraries);
           console.log(itinerariesData);
    } catch (error) {
      console.error('Error fetching itineraries:', error);
      toast.error("Error loading itineraries. Please try again later.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchItineraries();
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchItineraries();
  };

  // Helper function to calculate total days in an itinerary
  const calculateTotalDays = (itinerary) => {
    if (!itinerary.days || itinerary.days.length === 0) {
      // Calculate from date range if days array is empty
      if (itinerary.startDate && itinerary.endDate) {
        const start = new Date(itinerary.startDate);
        const end = new Date(itinerary.endDate);
        const timeDiff = end.getTime() - start.getTime();
        return Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // Inclusive of both dates
      }
      return 0;
    }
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
    // Search filter
    const matchesSearch = searchQuery === "" ||
      itinerary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (itinerary.description && itinerary.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (itinerary.destinations && itinerary.destinations.some(dest =>
        dest.toLowerCase().includes(searchQuery.toLowerCase())
      ));

    // Status filter
    const now = new Date();
    const startDate = new Date(itinerary.startDate);
    const endDate = new Date(itinerary.endDate);

    const matchesStatus = filterStatus === "all" ||
      (filterStatus === "upcoming" && startDate > now) ||
      (filterStatus === "current" && startDate <= now && endDate >= now) ||
      (filterStatus === "completed" && endDate < now);

    // Destination filter
    const matchesDestination = filterDestination === "all" ||
      (itinerary.destinations && itinerary.destinations.includes(filterDestination));


    // Add date filtering logic to the filter function
    // Date filter implementation
    const matchesDate = filterDate === "all" ||
      (filterDate === "thisMonth" && isThisMonth(itinerary.startDate)) ||
      (filterDate === "nextMonth" && isNextMonth(itinerary.startDate)) ||
      (filterDate === "thisYear" && isThisYear(itinerary.startDate));

    return matchesSearch && matchesStatus && matchesDestination && matchesDate;

  });

  // Helper functions for date filtering
  const isThisMonth = (date) => {
    const targetDate = new Date(date);
    const now = new Date();
    return targetDate.getMonth() === now.getMonth() &&
      targetDate.getFullYear() === now.getFullYear();
  };

  const isNextMonth = (date) => {
    const targetDate = new Date(date);
    const now = new Date();
    const nextMonth = now.getMonth() + 1;
    return targetDate.getMonth() === nextMonth % 12 &&
      targetDate.getFullYear() === now.getFullYear() + Math.floor(nextMonth / 12);
  };

  const isThisYear = (date) => {
    const targetDate = new Date(date);
    const now = new Date();
    return targetDate.getFullYear() === now.getFullYear();
  };
  // Categorize itineraries
  const now = new Date();
  const upcomingItineraries = filteredItineraries.filter(
    (itinerary) => new Date(itinerary.startDate) > now
  );

  const currentItineraries = filteredItineraries.filter(
    (itinerary) => {
      const startDate = new Date(itinerary.startDate);
      const endDate = new Date(itinerary.endDate);
      return startDate <= now && endDate >= now;
    }
  );

  const pastItineraries = filteredItineraries.filter(
    (itinerary) => new Date(itinerary.endDate) < now
  );

  const handleItineraryCreated = (newItinerary) => {
    setItinerariesData(prev => [newItinerary, ...prev]);
    setOpenModal(false);
    toast({
      title: "Itinerary created successfully!",
      description: "Your new travel plan has been added."
    });
  };

  const handleItineraryDeleted = (deletedId) => {
    setItinerariesData(prev => prev.filter(item => item._id !== deletedId));
    toast({
      title: "Itinerary deleted",
      description: "Your travel plan has been removed."
    });
  };

  return (
    <main className="min-h-screen w-full p-4 md:p-6 bg-background text-foreground z-1000">
      {/* Header */}
      <header className="mb-6 md:mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">My Itineraries</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Plan, manage, and relive your travel adventures
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="relative flex-1 md:flex-none">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search itineraries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-64 pl-8"
            />
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex-shrink-0"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
          <Button onClick={() => setOpenModal(true)} className="gap-1 flex-shrink-0">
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
        filterDestination={filterDestination}
        setFilterDestination={setFilterDestination}
        destinations={allDestinations}
      />
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
        <Card className="col-span-2 md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Filter className="h-3 w-3" /> Total Trips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredItineraries.length}</div>
            <p className="text-xs text-muted-foreground">
              {itinerariesData.length} total, {filteredItineraries.length} filtered
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Calendar className="h-3 w-3" /> Upcoming
            </CardTitle>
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
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <MapPin className="h-3 w-3" /> Current
            </CardTitle>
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
            <CardTitle className="text-sm font-medium flex items-center gap-1">
              <Users className="h-3 w-3" /> Memories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pastItineraries.length}</div>
            <p className="text-xs text-muted-foreground">
              Completed trips
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Itineraries Grid with Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="w-full grid grid-cols-4">
          <TabsTrigger value="all" className="truncate">
            All ({filteredItineraries.length})
          </TabsTrigger>
          <TabsTrigger value="upcoming" className="truncate">
            Upcoming ({upcomingItineraries.length})
          </TabsTrigger>
          <TabsTrigger value="current" className="truncate">
            Current ({currentItineraries.length})
          </TabsTrigger>
          <TabsTrigger value="past" className="truncate">
            Past ({pastItineraries.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          {isLoading ? (
            <ItineraryGridSkeleton />
          ) : filteredItineraries.length ? (
            <div className="grid gap-4 md:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {filteredItineraries.map((itinerary) => (
                <ItineraryCard
                  key={itinerary._id}
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                  onDelete={handleItineraryDeleted}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              onAddNew={() => setOpenModal(true)}
              hasFilters={filterStatus !== "all" || filterDate !== "all" || filterDestination !== "all" || searchQuery !== ""}
              onClearFilters={() => {
                setFilterStatus("all");
                setFilterDate("all");
                setFilterDestination("all");
                setSearchQuery("");
              }}
            />
          )}
        </TabsContent>

        <TabsContent value="upcoming" className="mt-6">
          {upcomingItineraries.length ? (
            <div className="grid gap-4 md:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {upcomingItineraries.map((itinerary) => (
                <ItineraryCard
                  key={itinerary._id}
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                  onDelete={handleItineraryDeleted}
                />
              ))}
            </div>
          ) : (
            <EmptyTabState
              icon={<Calendar className="h-12 w-12 opacity-50" />}
              title="No upcoming trips"
              description={isLoading ? "Loading..." : "Start planning your next adventure!"}
              action={
                !isLoading && (
                  <Button onClick={() => setOpenModal(true)}>Create Itinerary</Button>
                )
              }
            />
          )}
        </TabsContent>

        <TabsContent value="current" className="mt-6">
          {currentItineraries.length ? (
            <div className="grid gap-4 md:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {currentItineraries.map((itinerary) => (
                <ItineraryCard
                  key={itinerary._id}
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                  onDelete={handleItineraryDeleted}
                />
              ))}
            </div>
          ) : (
            <EmptyTabState
              icon={<MapPin className="h-12 w-12 opacity-50" />}
              title="No current trips"
              description={isLoading ? "Loading..." : "You're not traveling right now"}
            />
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          {pastItineraries.length ? (
            <div className="grid gap-4 md:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {pastItineraries.map((itinerary) => (
                <ItineraryCard
                  key={itinerary._id}
                  itinerary={itinerary}
                  totalDays={calculateTotalDays(itinerary)}
                  totalActivities={calculateTotalActivities(itinerary)}
                  onDelete={handleItineraryDeleted}
                />
              ))}
            </div>
          ) : (
            <EmptyTabState
              icon={<Users className="h-12 w-12 opacity-50" />}
              title="No past trips yet"
              description={isLoading ? "Loading..." : "Your travel memories will appear here"}
            />
          )}
        </TabsContent>
      </Tabs>

      {/* New Itinerary Modal */}
      {openModal && (
        <NewItineraryModal
          closeModal={() => setOpenModal(false)}
          onItineraryCreated={handleItineraryCreated}
        />
      )}
    </main>
  );
}

// Skeleton loader for itineraries
function ItineraryGridSkeleton() {
  return (
    <div className="grid gap-4 md:gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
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
function EmptyState({ onAddNew, hasFilters, onClearFilters }) {
  return (
    <div className="text-center py-12 md:py-20 border-2 border-dashed rounded-lg">
      <div className="flex justify-center">
        <div className="rounded-full bg-muted p-4">
          <MapPin className="h-8 w-8 text-muted-foreground" />
        </div>
      </div>
      <h3 className="mt-4 text-lg font-semibold">
        {hasFilters ? "No matching itineraries" : "No itineraries yet"}
      </h3>
      <p className="mb-4 text-muted-foreground">
        {hasFilters
          ? "Try adjusting your filters or search query"
          : "Get started by creating your first travel itinerary."
        }
      </p>
      <div className="flex gap-2 justify-center">
        {hasFilters ? (
          <Button onClick={onClearFilters}>Clear Filters</Button>
        ) : (
          <Button onClick={onAddNew}>Create Your First Itinerary</Button>
        )}
      </div>
    </div>
  );
}

// Empty tab state component
function EmptyTabState({ icon, title, description, action }) {
  return (
    <div className="text-center py-12 text-muted-foreground">
      {icon}
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mb-4">{description}</p>
      {action}
    </div>
  );
}