import VideoItem from "./VideoItem";

export default function LikedVideos({ videos }) {
  const sampleLiked = [
    {
      items: {
        id: "like1",
        snippet: {
          title: "Food Adventures in Thailand",
          channelId: "trail456",
          channelTitle: "Foodie Trail",
          thumbnails: {
            maxres: { url: "https://i.ytimg.com/vi/abc123/hq720.jpg" },
            default: { url: "https://randomuser.me/api/portraits/men/65.jpg" },
          },
        },
        statistics: { viewCount: 5000 },
      },
    },
  ];

  return (
    <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {(videos || sampleLiked).map((video, i) => (
        <VideoItem key={i} videoItemData={video} />
      ))}
    </section>
  );
}
