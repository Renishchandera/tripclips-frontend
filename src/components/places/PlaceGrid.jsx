// src/components/places/PlaceGrid.jsx
import PlaceCard from './PlaceCard';

export default function PlaceGrid({ places }) {
  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {places.map((place) => (
        <PlaceCard key={place._id} place={place} />
      ))}
    </div>
  );
}