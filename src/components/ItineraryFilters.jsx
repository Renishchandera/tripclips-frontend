import { Button } from "./ui/button";
import { Calendar, Filter, X, MapPin } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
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

  const statusOptions = [
    { value: "all", label: "All Itineraries" },
    { value: "upcoming", label: "Upcoming Trips", badge: <Badge className="bg-blue-100 text-blue-800 text-xs mr-2">Upcoming</Badge> },
    { value: "current", label: "Current Trips", badge: <Badge className="bg-green-100 text-green-800 text-xs mr-2">Ongoing</Badge> },
    { value: "completed", label: "Past Trips", badge: <Badge variant="outline" className="text-xs mr-2">Completed</Badge> }
  ];

  const dateOptions = [
    { value: "all", label: "All Dates" },
    { value: "thisMonth", label: "This Month" },
    { value: "nextMonth", label: "Next Month" },
    { value: "thisYear", label: "This Year" }
  ];

  const FilterDropdown = ({ icon: Icon, label, options, value, onChange }) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1 h-9">
          <Icon className="h-3.5 w-3.5" /> {label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel className="text-xs py-1.5">{label}</DropdownMenuLabel>
        <DropdownMenuGroup>
          {options.map((option) => (
            <DropdownMenuItem 
              key={option.value}
              className={`text-xs py-1.5 ${value === option.value ? "bg-accent" : ""}`}
              onClick={() => onChange(option.value)}
            >
              {option.badge}{option.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
      <div className="space-y-1">
        <h2 className="text-base font-semibold">Filter Itineraries</h2>
        <p className="text-xs text-muted-foreground">Narrow down your travel plans</p>
      </div>
      
      <div className="flex flex-wrap gap-2">
        {hasActiveFilters && (
          <Button variant="outline" size="sm" onClick={clearFilters} className="gap-1 h-9">
            <X className="h-3.5 w-3.5" /> Clear
          </Button>
        )}
        
        <FilterDropdown 
          icon={Filter}
          label="Status"
          options={statusOptions}
          value={filterStatus}
          onChange={setFilterStatus}
        />

        <FilterDropdown 
          icon={Calendar}
          label="Date"
          options={dateOptions}
          value={filterDate}
          onChange={setFilterDate}
        />

        {destinations.length > 0 && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1 h-9">
                <MapPin className="h-3.5 w-3.5" /> Destination
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44 max-h-48 overflow-y-auto">
              <DropdownMenuLabel className="text-xs py-1.5">Destinations</DropdownMenuLabel>
              <DropdownMenuGroup>
                <DropdownMenuItem 
                  className={`text-xs py-1.5 ${filterDestination === "all" ? "bg-accent" : ""}`}
                  onClick={() => setFilterDestination("all")}
                >
                  All Destinations
                </DropdownMenuItem>
                {destinations.map((destination) => (
                  <DropdownMenuItem 
                    key={destination}
                    className={`text-xs py-1.5 ${filterDestination === destination ? "bg-accent" : ""}`}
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