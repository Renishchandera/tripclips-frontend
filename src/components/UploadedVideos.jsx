import VideoItem from "./VideoItem";

export default function UploadedVideos({ videos }) {
  // Sample videos
  const sampleVideos = [
    {
      items: {
        id: "vid1",
        snippet: {
          title: "Exploring Bali Beaches",
          channelId: "user123",
          channelTitle: "My Trail",
          thumbnails: {
            maxres: { url: "https://i.ytimg.com/vi/dTsAQuIiuV0/hq720.jpg" },
            default: { url: "https://randomuser.me/api/portraits/men/32.jpg" },
          },
        },
        statistics: { viewCount: 1200 },
      },
    },
    {
      items: {
        id: "vid2",
        snippet: {
          title: "Solo Travel in Japan",
          channelId: "user123",
          channelTitle: "My Trail",
          thumbnails: {
            maxres: { url: "https://i.ytimg.com/vi/E6EgT2x8xHc/hq720.jpg" },
            default: { url: "https://randomuser.me/api/portraits/women/44.jpg" },
          },
        },
        statistics: { viewCount: 3000 },
      },
    },
  ];

  return (
    <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {(videos || sampleVideos).map((video, i) => (
        <VideoItem key={i} videoItemData={video} />
      ))}
    </section>
  );
}
