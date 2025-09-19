// components/pages/EditItineraryPage.jsx
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { CalendarIcon, Save, X, Plus, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { cn } from "../../lib/utils";
import { toast } from "sonner";
import api from "../utils/axiosInstance";

export default function EditItineraryPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [itinerary, setItinerary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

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

  const handleSave = async () => {
    try {
      setIsSaving(true);
      await api.put(`/itineraries/${id}`, itinerary);
      toast.success("Itinerary updated successfully");
      navigate(`/itineraries/${id}`);
    } catch (error) {
      console.error('Error updating itinerary:', error);
      toast.error("Error updating itinerary");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!itinerary) {
    return <div>Itinerary not found</div>;
  }

  return (
    <div className="container mx-auto py-6 px-4">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Edit Itinerary</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate(`/itineraries/${id}`)}>
            <X className="h-4 w-4 mr-2" /> Cancel
          </Button>
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="h-4 w-4 mr-2" /> {isSaving ? "Saving..." : "Save"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={itinerary.title}
                onChange={(e) => setItinerary({...itinerary, title: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={itinerary.description}
                onChange={(e) => setItinerary({...itinerary, description: e.target.value})}
                rows={3}
              />
            </div>
            {/* Add more fields as needed */}
          </CardContent>
        </Card>

        {/* Days Management */}
        <Card>
          <CardHeader>
            <CardTitle>Days</CardTitle>
          </CardHeader>
          <CardContent>
            {/* Days management interface would go here */}
            <Button>
              <Plus className="h-4 w-4 mr-2" /> Add Day
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}