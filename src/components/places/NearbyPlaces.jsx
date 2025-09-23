// components/places/NearbyPlaces.jsx
import { MapPin, Star, Clock } from 'lucide-react';
import { NavLink } from 'react-router';

export default function NearbyPlaces({ places, currentPlaceId }) {
  const filteredPlaces = places.filter(place => place._id !== currentPlaceId);

  if (filteredPlaces.length === 0) return null;

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Nearby Places</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlaces.slice(0, 6).map((place) => (
          <NavLink
            key={place._id}
            to={`/place/${place._id}`}
            className="group block bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border"
          >
            <div className="relative">
              <img
                src={place.mainImage}
                alt={place.name}
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-black/70 text-white px-2 py-1 rounded-full text-xs font-medium">
                  {place.type?.replace('_', ' ')}
                </span>
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                {place.name}
              </h3>
              
              <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                <MapPin size={14} />
                <span className="truncate">{place.address?.formatted}</span>
              </div>
              
              <div className="flex justify-between items-center text-sm">
                {place.averageRating > 0 ? (
                  <div className="flex items-center gap-1 text-amber-600">
                    <Star size={14} className="fill-current" />
                    <span>{place.averageRating}</span>
                  </div>
                ) : (
                  <span className="text-gray-400">No ratings</span>
                )}
                
                {place.duration?.suggested && (
                  <div className="flex items-center gap-1 text-gray-500">
                    <Clock size={14} />
                    <span>{place.duration.suggested}</span>
                  </div>
                )}
              </div>
            </div>
          </NavLink>
        ))}
      </div>
    </section>
  );
}