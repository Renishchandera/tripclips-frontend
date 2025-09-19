// components/DayAccordion.jsx
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Plus, Clock, MapPin, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function DayAccordion({ days, itineraryId, onUpdate }) {
  const [expandedDay, setExpandedDay] = useState("day-0");

  const formatDayTitle = (day, index) => {
    return `Day ${index + 1}: ${day.title || format(day.date, 'MMMM do')}`;
  };

  return (
    <Accordion type="single" collapsible value={expandedDay} onValueChange={setExpandedDay}>
      {days.map((day, index) => (
        <AccordionItem key={day._id || index} value={`day-${index}`}>
          <AccordionTrigger>
            <div className="flex items-center gap-4">
              <span className="font-semibold">{formatDayTitle(day, index)}</span>
              <Badge variant="outline">
                {day.activities?.length || 0} activities
              </Badge>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              {/* Day Notes */}
              {day.notes && (
                <Card>
                  <CardContent className="py-3">
                    <p className="text-sm">{day.notes}</p>
                  </CardContent>
                </Card>
              )}

              {/* Activities List */}
              {day.activities && day.activities.length > 0 ? (
                <div className="space-y-3">
                  {day.activities.map((activity, activityIndex) => (
                    <ActivityCard 
                      key={activityIndex} 
                      activity={activity} 
                      index={activityIndex}
                    />
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="py-8 text-center">
                    <p className="text-muted-foreground mb-4">No activities planned for this day</p>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" /> Add Activity
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Add Activity Button */}
              <Button>
                <Plus className="h-4 w-4 mr-2" /> Add Activity
              </Button>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

function ActivityCard({ activity, index }) {
  return (
    <Card>
      <CardContent className="py-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h4 className="font-medium">
              {activity.customPlaceName || activity.placeId?.name || `Activity ${index + 1}`}
            </h4>
            {(activity.startTime || activity.endTime) && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <Clock className="h-3 w-3" />
                {activity.startTime} {activity.endTime && `- ${activity.endTime}`}
              </div>
            )}
            {activity.notes && (
              <p className="text-sm mt-2">{activity.notes}</p>
            )}
          </div>
          <Badge variant="outline">{activity.status}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}