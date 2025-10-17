import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, MapPin, Users, Eye, MoreHorizontal } from "lucide-react";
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

export default function ItineraryCard({ itinerary, totalDays, totalActivities, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const isUpcoming = new Date(itinerary.startDate) > new Date();
  const isCurrent = new Date(itinerary.startDate) <= new Date() && new Date(itinerary.endDate) >= new Date();

  const formatDate = (date) => new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const getStatusBadge = () => {
    if (isCurrent) return <Badge className="bg-green-100 text-green-800 text-xs">Ongoing</Badge>;
    if (isUpcoming) return <Badge className="bg-blue-100 text-blue-800 text-xs">Upcoming</Badge>;
    return <Badge variant="outline" className="text-xs">Completed</Badge>;
  };

  const getVisibilityBadge = () => {
    if (itinerary.visibility === 'public') 
      return <Badge variant="secondary" className="gap-1 text-xs"><Eye className="h-3 w-3" /> Public</Badge>;
    if (itinerary.visibility === 'shared') 
      return <Badge variant="secondary" className="gap-1 text-xs"><Users className="h-3 w-3" /> Shared</Badge>;
    return <Badge variant="secondary" className="text-xs">Private</Badge>;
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

  return (
    <Card className="overflow-hidden hover:shadow-md transition-all duration-200 h-full flex flex-col">
      <div className="h-40 relative overflow-hidden">
        <img
          src={itinerary.coverImage || `/api/placeholder/400/200?text=${encodeURIComponent(itinerary.title)}`}
          alt={itinerary.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 flex gap-1">
          {getStatusBadge()}
          {getVisibilityBadge()}
        </div>
        {itinerary.destinations?.length > 0 && (
          <div className="absolute bottom-2 left-2">
            <Badge variant="default" className="bg-black/70 text-xs">
              {itinerary.destinations[0]}
              {itinerary.destinations.length > 1 && ` +${itinerary.destinations.length - 1}`}
            </Badge>
          </div>
        )}
      </div>

      <CardHeader className="pb-2 px-4 pt-3">
        <CardTitle className="text-lg line-clamp-1">{itinerary.title}</CardTitle>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {itinerary.description || "No description provided."}
        </p>
      </CardHeader>

      <CardContent className="flex-grow px-4 pb-3">
        <div className="space-y-2 text-sm text-muted-foreground mb-3">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <span>{formatDate(itinerary.startDate)} - {formatDate(itinerary.endDate)}</span>
          </div>

          {itinerary.destinations?.length > 0 && (
            <div className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              <span className="line-clamp-1">{itinerary.destinations.join(', ')}</span>
            </div>
          )}

          {itinerary.travelGroup && (
            <div className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              <span>{itinerary.travelGroup}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-1.5 mb-3">
          <div className="flex flex-col items-center p-1.5 bg-muted rounded text-center">
            <span className="text-sm font-semibold">{totalDays}</span>
            <span className="text-xs text-muted-foreground">Days</span>
          </div>
          <div className="flex flex-col items-center p-1.5 bg-muted rounded text-center">
            <span className="text-sm font-semibold">{totalActivities}</span>
            <span className="text-xs text-muted-foreground">Activities</span>
          </div>
          <div className="flex flex-col items-center p-1.5 bg-muted rounded text-center">
            <span className="text-sm font-semibold">
              {itinerary.packingList?.length ? `${packingProgress}%` : '0'}
            </span>
            <span className="text-xs text-muted-foreground">Packed</span>
          </div>
        </div>

        {itinerary.totalEstimatedBudget && (
          <div className="mb-3 p-2 bg-amber-50 rounded border border-amber-200">
            <p className="text-xs font-medium text-amber-800">
              Budget: ${itinerary.totalEstimatedBudget}
            </p>
            {itinerary.totalActualSpent && (
              <p className="text-xs text-amber-600">
                Actual: ${itinerary.totalActualSpent}
                {itinerary.totalActualSpent > itinerary.totalEstimatedBudget && ' (Over)'}
              </p>
            )}
          </div>
        )}

        <div className="flex justify-between items-center">
          <Button variant="outline" size="sm" asChild className="h-8 text-xs">
            <Link to={`/itineraries/${itinerary._id}`}>View Details</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="text-xs">
              <DropdownMenuItem><Link to={`/itineraries/${itinerary._id}/edit`}>Edit</Link></DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem>Share</DropdownMenuItem>
              <DropdownMenuItem 
                className="text-destructive" 
                onClick={handleDelete}
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}