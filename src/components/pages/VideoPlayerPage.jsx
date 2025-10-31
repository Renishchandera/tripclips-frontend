import SuggestedVideos from "../SuggestedVideos";
import VideoComments from "../VideoComments";
import VideoInfo from "../VideoInfo";
import VideoPlayer from "../VideoPlayer";
import { useLoaderData, useParams } from "react-router";

export default function VideoPlayerPage() {
  const video = useLoaderData();
  console.log(video);
  
  if (!video) {
    return (
      <main className="w-full h-full flex items-center justify-center">
        <p className="text-muted-foreground">Video not found.</p>
      </main>
    );
  }

  return (
    <main className="w-full h-full overflow-y-auto px-4 py-6">
      {/* Top Heading */}
      {/* <header className="mb-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
          Watch & Explore
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Travel vlogs, bite-sized clips and trails curated for explorers.
        </p>
      </header> */}

      {/* Video Player - Now with videoId prop for view tracking */}
      <div className="w-full rounded-xl overflow-hidden shadow-lg bg-black mb-6">
        <VideoPlayer 
          url={video.videoUrl} 
          poster={video.thumbnailUrl}
          title={video.title}
          videoId={video._id} // Pass video ID for view tracking
        />
      </div>

      {/* Video Info + Description */}
      <div className="mb-6 space-y-4">
        <VideoInfo video={video} />
      </div>

      {/* Comments + Suggested Videos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Comments */}
        <div className="lg:col-span-2 space-y-4">
          <VideoComments videoId={video._id} commentsCount={video.commentsCount}/>
        </div>

        {/* Suggested Videos */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="bg-card rounded-xl p-4 shadow">
              <h2 className="text-lg font-semibold mb-3">Up next</h2>
              <SuggestedVideos currentVideoId={video._id} />
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}