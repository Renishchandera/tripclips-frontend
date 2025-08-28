import { Edit, Trash2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ItineraryCard({ itinerary }) {
  return (
    <div className="bg-muted-foreground rounded-lg shadow p-4 flex flex-col justify-between hover:shadow-lg transition-shadow">
      <div>
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">{itinerary.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {itinerary.description || "No description provided."}
        </p>
      </div>

      {/* Actions */}
      <div className="mt-4 flex gap-2 justify-end">
        <Button variant="ghost" size="sm" title="Edit">
          <Edit size={16} />
        </Button>
        <Button variant="ghost" size="sm" title="Delete">
          <Trash2 size={16} />
        </Button>
        <Button variant="ghost" size="sm" title="Share">
          <Share2 size={16} />
        </Button>
      </div>
    </div>
  );
}
