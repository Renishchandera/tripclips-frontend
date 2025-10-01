// ItineraryCard.jsx
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, MapPin, Users, Eye, MoreHorizontal, Clock, Luggage } from "lucide-react";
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

export default function ItineraryCard({ itinerary, totalDays, totalActivities }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const isUpcoming = new Date(itinerary.startDate) > new Date();
  const isCurrent = new Date(itinerary.startDate) <= new Date() && new Date(itinerary.endDate) >= new Date();
  const isPast = new Date(itinerary.endDate) < new Date();

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusBadge = () => {
    if (isCurrent) {
      return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Ongoing</Badge>;
    } else if (isUpcoming) {
      return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Upcoming</Badge>;
    } else {
      return <Badge variant="outline">Completed</Badge>;
    }
  };

  const getVisibilityBadge = () => {
    if (itinerary.visibility === 'public') {
      return <Badge variant="secondary" className="gap-1"><Eye className="h-3 w-3" /> Public</Badge>;
    } else if (itinerary.visibility === 'shared') {
      return <Badge variant="secondary" className="gap-1"><Users className="h-3 w-3" /> Shared</Badge>;
    } else {
      return <Badge variant="secondary">Private</Badge>;
    }
  };

  // Calculate packed items percentage
  const calculatePackingProgress = () => {
    if (!itinerary.packingList || itinerary.packingList.length === 0) return 0;

    const packedItems = itinerary.packingList.filter(item => item.isPacked).length;
    return Math.round((packedItems / itinerary.packingList.length) * 100);
  };

  const packingProgress = calculatePackingProgress();

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this itinerary?")) return;
    
    try {
      setIsDeleting(true);
      await api.delete(`/itineraries/${itinerary._id}`);
      onDelete(itinerary._id);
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
      {/* Cover Image */}
      <div className="h-48 relative overflow-hidden">
        <img
          src={itinerary.coverImage || `/api/placeholder/400/200?text=${encodeURIComponent(itinerary.title)}`}
          alt={itinerary.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          {getStatusBadge()}
          {getVisibilityBadge()}
        </div>
        {itinerary.destinations && itinerary.destinations.length > 0 && (
          <div className="absolute bottom-3 left-3">
            <Badge variant="default" className="bg-black/70 hover:bg-black/60">
              {itinerary.destinations[0]}
              {itinerary.destinations.length > 1 && ` +${itinerary.destinations.length - 1}`}
            </Badge>
          </div>
        )}
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-xl line-clamp-1">{itinerary.title}</CardTitle>
        <CardDescription className="line-clamp-2">
          {itinerary.description || "No description provided."}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-grow">
        {/* Metadata */}
        <div className="flex flex-col gap-2 text-sm text-muted-foreground mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>
              {formatDate(itinerary.startDate)} - {formatDate(itinerary.endDate)}
            </span>
          </div>

          {itinerary.destinations && itinerary.destinations.length > 0 && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span className="line-clamp-1">
                {itinerary.destinations.join(', ')}
              </span>
            </div>
          )}

          {itinerary.travelGroup && (
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>{itinerary.travelGroup}</span>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="flex flex-col items-center p-2 bg-muted rounded-md">
            <span className="text-lg font-semibold">{totalDays}</span>
            <span className="text-xs">Days</span>
          </div>
          <div className="flex flex-col items-center p-2 bg-muted rounded-md">
            <span className="text-lg font-semibold">{totalActivities}</span>
            <span className="text-xs">Activities</span>
          </div>
          <div className="flex flex-col items-center p-2 bg-muted rounded-md">
            <span className="text-lg font-semibold">
              {itinerary.packingList && itinerary.packingList.length > 0 ? `${packingProgress}%` : '0'}
            </span>
            <span className="text-xs">Packed</span>
          </div>
        </div>

        {/* Budget Info */}
        {itinerary.totalEstimatedBudget && (
          <div className="mb-4 p-2 bg-amber-50 rounded-md border border-amber-200">
            <p className="text-sm font-medium text-amber-800">Estimated Budget: ${itinerary.totalEstimatedBudget}</p>
            {itinerary.totalActualSpent && (
              <p className="text-xs text-amber-600">
                Actual: ${itinerary.totalActualSpent}
                {itinerary.totalActualSpent > itinerary.totalEstimatedBudget ? ' (Over budget)' : ' (On budget)'}
              </p>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between items-center mt-auto">
          <Button variant="outline" size="sm" asChild>
            <Link to={`/itineraries/${itinerary._id}`}>View Details</Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem> <a href={`/itineraries/${itinerary._id}/edit`}>Edit</a></DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem>Share</DropdownMenuItem>
              <DropdownMenuItem className="text-destructive" onClick={handleDelete}
                disabled={isDeleting}> {isDeleting ? "Deleting..." : "Delete"}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}