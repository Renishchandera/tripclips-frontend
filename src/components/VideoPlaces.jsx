import { Landmark, ExternalLink, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { NavLink } from "react-router";
import { useState } from "react";

// Compact Places Component
export default function VideoPlaces({ places }) {
  const [isExpanded, setIsExpanded] = useState(true);
  
  if (!places || places.length === 0) {
    return null;
  }

  const getPlaceTypeIcon = (type) => {
    const typeIcons = {
      attraction: '🏛️',
      landmark: '🗽',
      museum: '🏛️',
      park: '🌳',
      beach: '🏖️',
      temple: '🛕',
      church: '⛪',
      mosque: '🕌',
      shopping: '🛍️',
      restaurant: '🍽️',
      cafe: '☕',
      bar: '🍸',
      hotel: '🏨',
      viewpoint: '🏞️',
      hiking_trail: '🥾',
      adventure: '🎯',
      cultural: '🎭',
      historical: '📜',
      natural: '🌄'
    };
    return typeIcons[type] || '📍';
  };

  const getPlaceTypeColor = (type) => {
    const typeColors = {
      attraction: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40',
      landmark: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40',
      museum: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40',
      park: 'bg-green-100 text-green-700 dark:bg-green-900/40',
      beach: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40',
      restaurant: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40',
      cafe: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40',
      hotel: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40'
    };
    return typeColors[type] || 'bg-gray-100 text-gray-700 dark:bg-gray-900/40';
  };

  // Show first 4 places, with expandable view if more
  const visiblePlaces = places.slice(0, 4);
  const hasMorePlaces = places.length > 4;

  return (
    <div className="space-y-2">
      {/* Collapsible Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full p-2 rounded-lg hover:bg-muted/30 transition-colors group"
      >
        <div className="flex items-center gap-2">
          <Landmark size={14} className="text-muted-foreground" />
          <span className="text-xs font-medium text-muted-foreground">
            Featured Places
          </span>
          <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
            {places.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {isExpanded ? (
            <ChevronUp size={14} className="text-muted-foreground opacity-60 group-hover:opacity-100 transition-opacity" />
          ) : (
            <ChevronDown size={14} className="text-muted-foreground opacity-60 group-hover:opacity-100 transition-opacity" />
          )}
        </div>
      </button>

      {/* Expandable Content */}
      {isExpanded && (
        <>
          {/* Compact Places Grid - Single Row */}
          <div className="flex flex-nowrap gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {visiblePlaces.map((place, index) => (
              <NavLink
                key={place._id || index}
                to={`/places/${place._id}`}
                className="group flex-shrink-0 w-48 min-w-0"
              >
                <div className="flex items-center gap-3 p-2 rounded-lg border border-border hover:border-primary/40 hover:bg-accent/30 transition-all duration-200 group-hover:shadow-sm">
                  {/* Place Icon */}
                  <div className={`flex-shrink-0 w-8 h-8 rounded-md flex items-center justify-center text-sm ${getPlaceTypeColor(place.type)}`}>
                    {getPlaceTypeIcon(place.type)}
                  </div>

                  {/* Place Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium leading-tight truncate group-hover:text-primary transition-colors">
                          {place.name}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                          {place.type?.replace('_', ' ')}
                        </p>
                      </div>
                      <ExternalLink 
                        size={12} 
                        className="flex-shrink-0 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" 
                      />
                    </div>
                    
                    {/* Address - Only show if short enough */}
                    {place.address && (
                      <p className="text-xs text-muted-foreground mt-1 truncate flex items-center gap-1">
                        <MapPin size={10} />
                        <span className="truncate">
                          {typeof place.address === 'string' 
                            ? place.address 
                            : place.address.formatted
                          }
                        </span>
                      </p>
                    )}
                  </div>
                </div>
              </NavLink>
            ))}
            
            {/* "+X more" indicator */}
            {hasMorePlaces && (
              <div className="flex-shrink-0 w-32">
                <div className="flex items-center justify-center h-full p-2 rounded-lg border border-dashed border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-all">
                  <span className="text-xs font-medium">
                    +{places.length - 4} more
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Ultra Compact View for very small screens */}
          <div className="sm:hidden flex flex-wrap gap-1.5">
            {places.slice(0, 3).map((place, index) => (
              <NavLink
                key={place._id || index}
                to={`/places/${place._id}`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-border hover:border-primary/40 hover:bg-accent/30 transition-all duration-200 text-xs flex-shrink-0"
              >
                <span className="text-xs">
                  {getPlaceTypeIcon(place.type)}
                </span>
                <span className="font-medium max-w-[80px] truncate">
                  {place.name}
                </span>
              </NavLink>
            ))}
            {places.length > 3 && (
              <span className="inline-flex items-center px-2.5 py-1.5 rounded-full bg-muted/50 text-xs text-muted-foreground">
                +{places.length - 3}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
}