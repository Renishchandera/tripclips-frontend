// src/components/places/PlaceFilters.jsx
import { X, Star } from 'lucide-react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Slider } from '../ui/slider';

const placeTypes = [
  { value: 'attraction', label: 'Attractions' },
  { value: 'landmark', label: 'Landmarks' },
  { value: 'museum', label: 'Museums' },
  { value: 'park', label: 'Parks' },
  { value: 'beach', label: 'Beaches' },
  { value: 'temple', label: 'Temples' },
  { value: 'restaurant', label: 'Restaurants' },
  { value: 'cafe', label: 'Cafes' },
  { value: 'hotel', label: 'Hotels' },
  { value: 'hiking_trail', label: 'Hiking Trails' },
  { value: 'cultural', label: 'Cultural Sites' },
  { value: 'historical', label: 'Historical Sites' },
  { value: 'natural', label: 'Natural Wonders' }
];

const sortOptions = [
  { value: 'popularityScore', label: 'Most Popular' },
  { value: 'averageRating', label: 'Highest Rated' },
  { value: 'trendingScore', label: 'Trending' },
  { value: 'name', label: 'Alphabetical' },
  { value: 'createdAt', label: 'Newest' }
];

export default function PlaceFilters({ filters, onFiltersChange, onClose }) {
  const handleRatingChange = (value) => {
    onFiltersChange({ minRating: value[0].toString() });
  };

  const clearFilters = () => {
    onFiltersChange({
      type: 'all',
      minRating: '0',
      sortBy: 'popularityScore',
      sortOrder: 'desc'
    });
  };

  const hasActiveFilters = filters.type !== 'all' || filters.minRating !== '0' || filters.sortBy !== 'popularityScore';

  return (
    <div className="bg-background border border-border rounded-lg p-6 sticky top-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Filters</h3>
        <div className="flex gap-2">
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear
            </Button>
          )}
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose} className="lg:hidden">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {/* Place Type */}
        <div>
          <Label htmlFor="place-type" className="mb-2 block">Place Type</Label>
          <Select
            value={filters.type || 'all'}
            onValueChange={(value) => onFiltersChange({ type: value === 'all' ? '' : value })}
          >
            <SelectTrigger id="place-type">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              {placeTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Minimum Rating */}
        <div>
          <Label className="mb-2 block">Minimum Rating</Label>
          <div className="space-y-4">
            <Slider
              value={[parseFloat(filters.minRating) || 0]}
              onValueChange={handleRatingChange}
              max={5}
              step={0.5}
              className="my-4"
            />
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span>{(filters.minRating || 0)}+ stars</span>
            </div>
          </div>
        </div>

        {/* Sort By */}
        <div>
          <Label htmlFor="sort-by" className="mb-2 block">Sort By</Label>
          <Select
            value={filters.sortBy}
            onValueChange={(value) => onFiltersChange({ sortBy: value })}
          >
            <SelectTrigger id="sort-by">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort Order */}
        <div>
          <Label htmlFor="sort-order" className="mb-2 block">Order</Label>
          <Select
            value={filters.sortOrder}
            onValueChange={(value) => onFiltersChange({ sortOrder: value })}
          >
            <SelectTrigger id="sort-order">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Descending</SelectItem>
              <SelectItem value="asc">Ascending</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}