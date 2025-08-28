import { useState } from "react";
import ItineraryCard from "../ItineraryCard";
import NewItineraryModal from "../NewItineraryModal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

export default function ItinerariesPage({ itinerariesData }) {
  const [openModal, setOpenModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter itineraries based on search query
  const filteredItineraries = itinerariesData?.filter((i) =>
    i.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen w-full p-6 bg-background text-foreground">
      {/* Header */}
      <header className="mb-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">My Itineraries</h1>
          <p className="text-muted-foreground">
            Manage, create, and explore your personalized travel plans.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Input
            placeholder="Search itineraries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-64"
          />
          <Button onClick={() => setOpenModal(true)}>New Itinerary</Button>
        </div>
      </header>

      {/* Itineraries Grid */}
      {filteredItineraries?.length ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredItineraries.map((itinerary) => (
            <ItineraryCard key={itinerary.id} itinerary={itinerary} />
          ))}
        </div>
      ) : (
        <div className="text-muted-foreground text-center py-20">
          No itineraries found. Create one now!
        </div>
      )}

      {/* New Itinerary Modal */}
      {openModal && <NewItineraryModal closeModal={() => setOpenModal(false)} />}
    </main>
  );
}
