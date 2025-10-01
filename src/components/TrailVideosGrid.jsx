import VideoItem from "./VideoItem";

export default function TrailVideosGrid({ videos }) {
  // fallback videos for demo
  console.log("TrailVideosGrid received videos:", videos);
  videos = videos || Array.from({ length: 8 }).map((_, i) => ({
    items: {
      id: `sample${i}`,
      snippet: {
        title: `Travel Vlog #${i + 1}: Exploring Amazing Places`,
        channelId: "trail123",
        channelTitle: "TravelWithAlex",
        thumbnails: {
          maxres: { url: "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg" },
          default: { url: "https://randomuser.me/api/portraits/men/32.jpg" },
        },
      },
      statistics: {
        viewCount: Math.floor(Math.random() * 50000),
      },
    },
  }));

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-4 md:px-8">
      {videos.map((video, i) => (
        <VideoItem key={video?._id || i} video={video} />
      ))}
    </div>
  );
}
