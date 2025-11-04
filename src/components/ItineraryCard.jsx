// components/ItineraryCard.jsx
import { Card, CardContent, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, MapPin, Users, Eye, MoreHorizontal, Plane, Luggage } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { useState } from "react";
import { toast } from "sonner";
import api from "../components/utils/axiosInstance";
import { Link } from "react-router";

export default function ItineraryCard({ itinerary, totalDays, totalActivities, totalBudget, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const isUpcoming = new Date(itinerary.startDate) > new Date();
  const isCurrent = new Date(itinerary.startDate) <= new Date() && new Date(itinerary.endDate) >= new Date();

  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  // FIX: Properly extract destination names from the new schema
  const getDestinationNames = () => {
    if (!itinerary.destinations || itinerary.destinations.length === 0) {
      return [];
    }
    return itinerary.destinations.map(dest => 
      dest.customDestination || dest.place?.name
    ).filter(Boolean);
  };

  const getPrimaryDestination = () => {
    const destinations = getDestinationNames();
    return destinations.length > 0 ? destinations[0] : null;
  };

  const getStatusBadge = () => {
    if (isCurrent) return <Badge className="bg-green-500 text-white text-xs px-2 py-1">Live</Badge>;
    if (isUpcoming) return <Badge className="bg-blue-500 text-white text-xs px-2 py-1">Upcoming</Badge>;
    return <Badge variant="outline" className="text-xs px-2 py-1">Completed</Badge>;
  };

  const getStatusBadgeFromStatus = () => {
    const statusConfig = {
      planning: { label: 'Planning', className: 'bg-gray-500 text-white' },
      upcoming: { label: 'Upcoming', className: 'bg-blue-500 text-white' },
      'in-progress': { label: 'Live', className: 'bg-green-500 text-white' },
      completed: { label: 'Completed', className: 'bg-gray-200 text-gray-800' },
      cancelled: { label: 'Cancelled', className: 'bg-red-500 text-white' }
    };
    
    const config = statusConfig[itinerary.status] || statusConfig.planning;
    return <Badge className={`text-xs px-2 py-1 ${config.className}`}>{config.label}</Badge>;
  };

  const getVisibilityBadge = () => {
    if (itinerary.visibility === 'public') 
      return <Badge variant="secondary" className="gap-1 text-xs px-2 py-1"><Eye className="h-3 w-3" /></Badge>;
    if (itinerary.visibility === 'shared') 
      return <Badge variant="secondary" className="gap-1 text-xs px-2 py-1"><Users className="h-3 w-3" /></Badge>;
    return <Badge variant="secondary" className="text-xs px-2 py-1">🔒</Badge>;
  };

  const calculatePackingProgress = () => {
    if (!itinerary.packingList?.length) return 0;
    const packedItems = itinerary.packingList.filter(item => item.isPacked).length;
    return Math.round((packedItems / itinerary.packingList.length) * 100);
  };

  const packingProgress = calculatePackingProgress();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this itinerary?")) return;
    
    try {
      setIsDeleting(true);
      await api.delete(`/itineraries/${itinerary._id}`);
      onDelete?.(itinerary._id);
      toast.success("Itinerary deleted successfully");
    } catch (error) {
      console.error('Error deleting itinerary:', error);
      toast.error("Failed to delete itinerary");
    } finally {
      setIsDeleting(false);
    }
  };

  const getBudgetAmount = () => {
    return totalBudget || itinerary.budget?.totalEstimated || itinerary.totalEstimatedBudget || 0;
  };

  const getActualSpent = () => {
    return itinerary.budget?.totalActual || itinerary.totalActualSpent || 0;
  };

  return (
    <Link to={`/itineraries/${itinerary._id}`} className="block h-full">
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col group border-border/50 hover:border-border/80">
        {/* Header with status badges */}
        <CardHeader className="pb-2 px-4 pt-3 relative">
          <div className="flex justify-between items-start mb-2">
            <div className="flex gap-1">
              {getStatusBadgeFromStatus()}
              {getVisibilityBadge()}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.preventDefault()}
                >
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="text-xs w-32">
                <DropdownMenuItem asChild>
                  <Link to={`/itineraries/${itinerary._id}/edit`}>Edit</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>Share</DropdownMenuItem>
                <DropdownMenuItem 
                  className="text-destructive" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleDelete();
                  }}
                  disabled={isDeleting}
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          
          <h3 className="font-semibold text-base leading-tight line-clamp-2 group-hover:text-primary transition-colors">
            {itinerary.title}
          </h3>
          
          {/* FIX: Proper destination display */}
          {getPrimaryDestination() && (
            <p className="text-xs text-muted-foreground line-clamp-1 flex items-center gap-1 mt-1">
              <MapPin className="h-3 w-3 flex-shrink-0" />
              {getPrimaryDestination()}
              {getDestinationNames().length > 1 && ` +${getDestinationNames().length - 1}`}
            </p>
          )}
        </CardHeader>

        <CardContent className="flex-grow px-4 pb-3 space-y-3">
          {/* Date and Group Info */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{formatDate(itinerary.startDate)} - {formatDate(itinerary.endDate)}</span>
            </div>
            {itinerary.travelGroup && (
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                <span>{itinerary.travelGroup}</span>
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-1">
            <div className="flex flex-col items-center p-2 bg-muted/50 rounded-lg text-center">
              <span className="text-sm font-bold text-foreground">{totalDays}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Days</span>
            </div>
            <div className="flex flex-col items-center p-2 bg-muted/50 rounded-lg text-center">
              <span className="text-sm font-bold text-foreground">{totalActivities}</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Activities</span>
            </div>
            <div className="flex flex-col items-center p-2 bg-muted/50 rounded-lg text-center">
              <span className="text-sm font-bold text-foreground">
                {itinerary.packingList?.length ? `${packingProgress}%` : '0%'}
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Packed</span>
            </div>
          </div>

          {/* Budget (if exists) */}
          {getBudgetAmount() > 0 && (
            <div className="px-2 py-1.5 bg-amber-50 dark:bg-amber-950/30 rounded border border-amber-200 dark:border-amber-800">
              <div className="flex justify-between items-center text-xs">
                <span className="font-medium text-amber-700 dark:text-amber-300">Budget</span>
                <span className="font-semibold text-amber-800 dark:text-amber-200">
                  ${getBudgetAmount().toLocaleString()}
                </span>
              </div>
              {getActualSpent() > 0 && (
                <div className="flex justify-between items-center text-[10px] mt-0.5">
                  <span className="text-amber-600 dark:text-amber-400">Spent</span>
                  <span className={`font-medium ${
                    getActualSpent() > getBudgetAmount() 
                      ? 'text-red-600 dark:text-red-400' 
                      : 'text-amber-600 dark:text-amber-400'
                  }`}>
                    ${getActualSpent().toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Description (compact) */}
          {itinerary.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {itinerary.description}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}