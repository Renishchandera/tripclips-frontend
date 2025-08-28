import VideoItem from "./VideoItem";

export default function WatchHistory({ videos }) {
  const sampleHistory = [
    {
      items: {
        id: "hist1",
        snippet: {
          title: "Hiking the Alps",
          channelId: "trail456",
          channelTitle: "Mountain Explorer",
          thumbnails: {
            maxres: { url: "https://i.ytimg.com/vi/E6EgT2x8xHc/hq720.jpg" },
            default: { url: "https://randomuser.me/api/portraits/women/44.jpg" },
          },
        },
        statistics: { viewCount: 58210 },
      },
    },
  ];

  return (
    <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {(videos || sampleHistory).map((video, i) => (
        <VideoItem key={i} videoItemData={video} />
      ))}
    </section>
  );
}
