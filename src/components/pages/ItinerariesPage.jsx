// ItinerariesPage.jsx
import { useState, useEffect } from "react";
import ItineraryCard from "../ItineraryCard";
import NewItineraryModal from "../NewItineraryModal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Skeleton } from "../ui/skeleton";
import { Badge } from "../ui/badge";
import { Search, Plus, RefreshCw, Filter, Calendar, MapPin, Users, X } from "lucide-react";
import { toast } from "sonner";
import api from "../../components/utils/axiosInstance";

export default function ItinerariesPage() {
  const [openModal, setOpenModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all"); // "all", "planning", "upcoming", "in-progress", "completed"
  const [filterDate, setFilterDate] = useState("all");
  const [filterDestination, setFilterDestination] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [itinerariesData, setItinerariesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Get unique destinations for filtering
  const allDestinations = [...new Set(
    itinerariesData.flatMap(itinerary =>
      itinerary.destinations?.map(dest =>
        dest.customDestination || dest.place?.name
      ).filter(Boolean) || []
    )
  )].sort();

  // Fetch itineraries from API
  const fetchItineraries = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('/itineraries');
      setItinerariesData(response.data.itineraries || []);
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

  // Helper functions
  const calculateTotalDays = (itinerary) => {
    if (itinerary.days && itinerary.days.length > 0) {
      return itinerary.days.length;
    }
    return itinerary.duration || 0;
  };

  const calculateTotalActivities = (itinerary) => {
    if (!itinerary.days || itinerary.days.length === 0) return 0;
    return itinerary.days.reduce((total, day) => {
      return total + (day.activities ? day.activities.length : 0);
    }, 0);
  };

  const getTotalBudget = (itinerary) => {
    return itinerary.budget?.totalEstimated || itinerary.totalEstimatedBudget || 0;
  };

  // Date filter helpers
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

  // Main filtering logic
  const filteredItineraries = itinerariesData.filter((itinerary) => {
    const now = new Date();
    const startDate = new Date(itinerary.startDate);
    const endDate = new Date(itinerary.endDate);

    // Tab-based filtering (status)
    const matchesTab = activeTab === "all" || itinerary.status === activeTab;

    // Search filter
    const matchesSearch = searchQuery === "" ||
      itinerary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (itinerary.description && itinerary.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (itinerary.destinations && itinerary.destinations.some(dest =>
        (dest.customDestination || dest.place?.name || '').toLowerCase().includes(searchQuery.toLowerCase())
      ));

    // Destination filter
    const matchesDestination = filterDestination === "all" ||
      (itinerary.destinations && itinerary.destinations.some(dest =>
        (dest.customDestination || dest.place?.name) === filterDestination
      ));

    // Date filter
    const matchesDate = filterDate === "all" ||
      (filterDate === "thisMonth" && isThisMonth(itinerary.startDate)) ||
      (filterDate === "nextMonth" && isNextMonth(itinerary.startDate)) ||
      (filterDate === "thisYear" && isThisYear(itinerary.startDate));

    return matchesTab && matchesSearch && matchesDestination && matchesDate;
  });

  // Stats for quick overview
  const now = new Date();
  const stats = {
    all: itinerariesData.length,
    planning: itinerariesData.filter(it => it.status === 'planning').length,
    upcoming: itinerariesData.filter(it => it.status === 'upcoming').length,
    'in-progress': itinerariesData.filter(it => it.status === 'in-progress').length,
    completed: itinerariesData.filter(it => it.status === 'completed').length
  };

  const handleItineraryCreated = (newItinerary) => {
    setItinerariesData(prev => [newItinerary, ...prev]);
    setOpenModal(false);
    toast.success("Itinerary created successfully! 🎉");
  };

  const handleItineraryDeleted = (deletedId) => {
    setItinerariesData(prev => prev.filter(item => item._id !== deletedId));
    toast.success("Itinerary deleted successfully!");
  };

  const clearAllFilters = () => {
    setFilterDate("all");
    setFilterDestination("all");
    setSearchQuery("");
    setShowFilters(false);
  };

  const hasActiveFilters = filterDate !== "all" || filterDestination !== "all" || searchQuery !== "";

  return (
    <main className="min-h-screen w-full p-4 md:p-6 bg-background">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">My Itineraries</h1>
            <p className="text-muted-foreground mt-1">
              Plan, manage, and relive your travel adventures
            </p>
          </div>

          <div className="flex gap-2">
            <div className="relative flex-1 min-w-[280px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search itineraries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <Badge variant="secondary" className="h-5 w-5 p-0 text-xs">
                  !
                </Badge>
              )}
            </Button>
            <Button onClick={() => setOpenModal(true)} className="gap-2">
              <Plus className="h-4 w-4" />
              New
            </Button>
          </div>
        </div>

        {/* Enhanced Tabs */}
        <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
          {[
            { id: "all", label: "All", count: stats.all },
            { id: "planning", label: "Planning", count: stats.planning },
            { id: "upcoming", label: "Upcoming", count: stats.upcoming },
            { id: "in-progress", label: "Current", count: stats['in-progress'] },
            { id: "completed", label: "Completed", count: stats.completed }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === tab.id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
                }`}
            >
              {tab.label}
              <Badge variant="secondary" className="h-5 min-w-5 text-xs">
                {tab.count}
              </Badge>
            </button>
          ))}
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="mb-6 p-4 bg-muted/50 rounded-lg border animate-in fade-in">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Filters</h3>
            <div className="flex gap-2">
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={clearAllFilters} className="gap-2">
                  <X className="h-3 w-3" />
                  Clear All
                </Button>
              )}
              <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                Close
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Time Period</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "all", label: "All Time" },
                  { id: "thisMonth", label: "This Month" },
                  { id: "nextMonth", label: "Next Month" },
                  { id: "thisYear", label: "This Year" }
                ].map((period) => (
                  <button
                    key={period.id}
                    onClick={() => setFilterDate(period.id)}
                    className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${filterDate === period.id
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background border-border hover:bg-muted"
                      }`}
                  >
                    {period.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Destination Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Destination</label>
              <select
                value={filterDestination}
                onChange={(e) => setFilterDestination(e.target.value)}
                className="w-full p-2 rounded-md border bg-background"
              >
                <option value="all">All Destinations</option>
                {allDestinations.map((dest) => (
                  <option key={dest} value={dest}>{dest}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Active Filters Bar */}
      {hasActiveFilters && (
        <div className="mb-6 flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {filterDate !== "all" && (
            <Badge variant="secondary" className="gap-1">
              <Calendar className="h-3 w-3" />
              {filterDate === "thisMonth" ? "This Month" :
                filterDate === "nextMonth" ? "Next Month" : "This Year"}
              <button onClick={() => setFilterDate("all")} className="ml-1 hover:text-destructive">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filterDestination !== "all" && (
            <Badge variant="secondary" className="gap-1">
              <MapPin className="h-3 w-3" />
              {filterDestination}
              <button onClick={() => setFilterDestination("all")} className="ml-1 hover:text-destructive">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {searchQuery && (
            <Badge variant="secondary" className="gap-1">
              <Search className="h-3 w-3" />
              "{searchQuery}"
              <button onClick={() => setSearchQuery("")} className="ml-1 hover:text-destructive">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}

      {/* Results Count */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredItineraries.length} of {itinerariesData.length} itineraries
        </p>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearAllFilters} className="gap-2">
            <X className="h-3 w-3" />
            Clear Filters
          </Button>
        )}
      </div>

      {/* Itineraries Grid */}
      {isLoading ? (
        <ItineraryGridSkeleton />
      ) : filteredItineraries.length ? (
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItineraries.map((itinerary) => (
            // In your ItinerariesPage.jsx - update the ItineraryCard usage:
            <ItineraryCard
              key={itinerary._id}
              itinerary={itinerary}
              totalDays={calculateTotalDays(itinerary)}
              totalActivities={calculateTotalActivities(itinerary)}
              totalBudget={getTotalBudget(itinerary)} // Make sure this function exists
              onDelete={handleItineraryDeleted}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          activeTab={activeTab}
          hasFilters={hasActiveFilters}
          onClearFilters={clearAllFilters}
          onCreateNew={() => setOpenModal(true)}
        />
      )}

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

// Skeleton loader
function ItineraryGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="bg-card rounded-lg border overflow-hidden animate-pulse">
          <div className="h-48 bg-muted" />
          <div className="p-4 space-y-3">
            <div className="h-4 bg-muted rounded w-3/4" />
            <div className="h-3 bg-muted rounded w-full" />
            <div className="h-3 bg-muted rounded w-2/3" />
            <div className="flex gap-2">
              <div className="h-6 bg-muted rounded w-16" />
              <div className="h-6 bg-muted rounded w-16" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Empty state
function EmptyState({ activeTab, hasFilters, onClearFilters, onCreateNew }) {
  const getEmptyStateConfig = () => {
    if (hasFilters) {
      return {
        icon: <Filter className="h-12 w-12 opacity-50" />,
        title: "No matching itineraries",
        description: "Try adjusting your filters or search query",
        action: <Button onClick={onClearFilters}>Clear Filters</Button>
      };
    }

    const configs = {
      all: {
        icon: <MapPin className="h-12 w-12 opacity-50" />,
        title: "No itineraries yet",
        description: "Start planning your first travel adventure",
        action: <Button onClick={onCreateNew}>Create First Itinerary</Button>
      },
      planning: {
        icon: <Calendar className="h-12 w-12 opacity-50" />,
        title: "No trips in planning",
        description: "Start planning your next adventure",
        action: <Button onClick={onCreateNew}>Start Planning</Button>
      },
      upcoming: {
        icon: <Calendar className="h-12 w-12 opacity-50" />,
        title: "No upcoming trips",
        description: "Plan your next adventure to see it here",
        action: <Button onClick={onCreateNew}>Plan a Trip</Button>
      },
      'in-progress': {
        icon: <MapPin className="h-12 w-12 opacity-50" />,
        title: "No current trips",
        description: "You're not traveling right now",
        action: null
      },
      completed: {
        icon: <Users className="h-12 w-12 opacity-50" />,
        title: "No past trips",
        description: "Your travel memories will appear here",
        action: null
      }
    };

    return configs[activeTab] || configs.all;
  };

  const { icon, title, description, action } = getEmptyStateConfig();

  return (
    <div className="text-center py-16">
      <div className="flex justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6">{description}</p>
      {action}
    </div>
  );
}