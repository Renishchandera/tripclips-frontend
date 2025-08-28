// src/components/VideoPlayer.jsx
import React from "react";

/*
  - Responsive - uses a reserved aspect ratio (16:9) to avoid layout shift.
  - Keeps controls native; you can layer custom controls later if needed.
  - Accepts `url`, `poster`, and other props; doesn't change logic.
*/

export default function VideoPlayer({ url, poster, ...props }) {
  return (
    <div className="w-full bg-black">
      {/* Reserve 16:9 area so the page doesn't jump when the video loads */}
      <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
        <video
          controls
          src={url}
          poster={poster}
          {...props}
          className="absolute inset-0 w-full h-full object-cover bg-black"
          aria-label="Video player"
        />
      </div>
    </div>
  );
}
