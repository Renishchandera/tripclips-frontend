// src/components/SuggestedVideos.jsx
import SuggestedVideoInfo from "./SuggestedVideoInfo";

export default function SuggestedVideos() {
  // For placeholder: render a repeated list; in production you will map real suggestions.
  const items = new Array(8).fill(0);

  return (
    <div className="space-y-3">
      {items.map((_, i) => (
        <SuggestedVideoInfo key={i} />
      ))}
    </div>
  );
}
