// ItineraryFilters.jsx
import { Button } from "./ui/button";
import { Calendar, Filter, X, MapPin } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";

export default function ItineraryFilters({
  filterStatus,
  setFilterStatus,
  filterDate,
  setFilterDate,
  filterDestination,
  setFilterDestination,
  destinations = []
}) {
  const hasActiveFilters = filterStatus !== "all" || filterDate !== "all" || filterDestination !== "all";
  
  const clearFilters = () => {
    setFilterStatus("all");
    setFilterDate("all");
    setFilterDestination("all");
  };

  return (
    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
      <div>
        <h2 className="text-lg font-semibold">Filter Itineraries</h2>
        <p className="text-sm text-muted-foreground">
          Narrow down your travel plans
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {hasActiveFilters && (
          <Button variant="outline" onClick={clearFilters} className="gap-1">
            <X className="h-4 w-4" /> Clear Filters
          </Button>
        )}
        
        {/* Status Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-1">
              <Filter className="h-4 w-4" /> Status
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Trip Status</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem 
                className={filterStatus === "all" ? "bg-accent" : ""}
                onClick={() => setFilterStatus("all")}
              >
                All Itineraries
              </DropdownMenuItem>
              <DropdownMenuItem 
                className={filterStatus === "upcoming" ? "bg-accent" : ""}
                onClick={() => setFilterStatus("upcoming")}
              >
                <Badge className="bg-blue-100 text-blue-800 mr-2">Upcoming</Badge>
                Upcoming Trips
              </DropdownMenuItem>
              <DropdownMenuItem 
                className={filterStatus === "current" ? "bg-accent" : ""}
                onClick={() => setFilterStatus("current")}
              >
                <Badge className="bg-green-100 text-green-800 mr-2">Ongoing</Badge>
                Current Trips
              </DropdownMenuItem>
              <DropdownMenuItem 
                className={filterStatus === "completed" ? "bg-accent" : ""}
                onClick={() => setFilterStatus("completed")}
              >
                <Badge variant="outline" className="mr-2">Completed</Badge>
                Past Trips
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Date Filter */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-1">
              <Calendar className="h-4 w-4" /> Date
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Date Range</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem 
                className={filterDate === "all" ? "bg-accent" : ""}
                onClick={() => setFilterDate("all")}
              >
                All Dates
              </DropdownMenuItem>
              <DropdownMenuItem 
                className={filterDate === "thisMonth" ? "bg-accent" : ""}
                onClick={() => setFilterDate("thisMonth")}
              >
                This Month
              </DropdownMenuItem>
              <DropdownMenuItem 
                className={filterDate === "nextMonth" ? "bg-accent" : ""}
                onClick={() => setFilterDate("nextMonth")}
              >
                Next Month
              </DropdownMenuItem>
              <DropdownMenuItem 
                className={filterDate === "thisYear" ? "bg-accent" : ""}
                onClick={() => setFilterDate("thisYear")}
              >
                This Year
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Destination Filter - Only show if destinations exist */}
        {destinations && destinations.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-1">
                <MapPin className="h-4 w-4" /> Destination
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 max-h-60 overflow-y-auto">
              <DropdownMenuLabel>Destinations</DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem 
                  className={filterDestination === "all" ? "bg-accent" : ""}
                  onClick={() => setFilterDestination("all")}
                >
                  All Destinations
                </DropdownMenuItem>
                {destinations.map((destination) => (
                  <DropdownMenuItem 
                    key={destination}
                    className={filterDestination === destination ? "bg-accent" : ""}
                    onClick={() => setFilterDestination(destination)}
                  >
                    {destination}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
}